// Target path: src/lib/readingHistory.ts
// Uses the `reading_history` table (user_id, title, category, path, is_premium, read_at)
// plus localStorage fallback for robust offline and guest tracking.

import { supabase } from "./supabase";

export type ContentType = "article" | "magazine" | "report" | "newsletter";
export type ReadStatus = "in_progress" | "completed";

export type ArticleRef = {
  title: string;
  category: string;
  path: string;
  content_type?: ContentType;
  issue_label?: string;
  image_url?: string;
  read_time?: string;
  progress?: number;
  read_status?: ReadStatus;
};

export type ReadItem = ArticleRef & {
  read_at: string;
  content_type: ContentType;
  progress: number;
  read_status: ReadStatus;
};

export type DailyReadPoint = {
  dayLabel: string;
  count: number;
};

export type ReadingStats = {
  recent: ReadItem[];
  readsThisMonth: number;
  readsLastMonth: number;
  readsThisYear: number;
  totalReads: number;
  topCategories: { category: string; count: number }[];
  dailyActivity: DailyReadPoint[];
  lastMonthActivity: DailyReadPoint[];
  yearlyActivity: DailyReadPoint[];
  streak: number;
};

const RECENT_LIMIT = 15;

export function inferContentType(path: string, category = ""): ContentType {
  const p = path.toLowerCase();
  const c = category.toLowerCase();
  if (p.includes("/magazine") || c.includes("magazine") || c.includes("edition")) return "magazine";
  if (p.includes("report") || c.includes("report") || c.includes("briefing")) return "report";
  if (p.includes("newsletter") || c.includes("newsletter")) return "newsletter";
  return "article";
}

function normalizeReadItem(row: Partial<ReadItem> & { title: string; category: string; path: string; read_at: string }): ReadItem {
  const progress =
    typeof row.progress === "number" ? Math.max(0, Math.min(100, Math.round(row.progress))) : 15;
  const read_status: ReadStatus =
    row.read_status || (progress >= 85 ? "completed" : "in_progress");
  const content_type: ContentType =
    row.content_type || inferContentType(row.path, row.category);
  return {
    title: row.title,
    category: row.category || "General",
    path: row.path,
    read_at: row.read_at,
    content_type,
    issue_label: row.issue_label,
    image_url: row.image_url,
    read_time: row.read_time,
    progress,
    read_status,
  };
}

function getLocalReadsKey(userId?: string): string {
  return `pridetime_reads_${userId || "guest"}`;
}

function getPauseKey(userId?: string): string {
  return `pridetime_history_paused_${userId || "guest"}`;
}

export function isHistoryPaused(userId?: string): boolean {
  try {
    return localStorage.getItem(getPauseKey(userId)) === "1";
  } catch {
    return false;
  }
}

export function setHistoryPaused(userId: string | undefined, paused: boolean): void {
  try {
    localStorage.setItem(getPauseKey(userId), paused ? "1" : "0");
    window.dispatchEvent(new CustomEvent("pridetime_reads_updated"));
  } catch {
    // ignore storage errors
  }
}

export function getLocalReads(userId?: string): ReadItem[] {
  try {
    const raw = localStorage.getItem(getLocalReadsKey(userId));
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    // Deduplicate by path, keeping newest entry
    const seen = new Set<string>();
    const out: ReadItem[] = [];
    for (const item of parsed) {
      if (!item?.path || seen.has(item.path)) continue;
      seen.add(item.path);
      out.push(normalizeReadItem(item));
    }
    return out;
  } catch {
    return [];
  }
}

export function setLocalReads(userId: string | undefined, list: ReadItem[]) {
  try {
    localStorage.setItem(getLocalReadsKey(userId), JSON.stringify(list));
    window.dispatchEvent(new CustomEvent("pridetime_reads_updated"));
  } catch (err) {
    console.warn("Could not save reading history locally:", err);
  }
}

function monthStartISO(): string {
  const d = new Date();
  d.setDate(1);
  d.setHours(0, 0, 0, 0);
  return d.toISOString();
}

function dayKey(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

/** Pure helper: consecutive reading days, ending today or yesterday. */
export function computeStreak(readDates: string[], now: Date = new Date()): number {
  const days = new Set(readDates.map((iso) => dayKey(new Date(iso))));
  const cursor = new Date(now);
  if (!days.has(dayKey(cursor))) cursor.setDate(cursor.getDate() - 1);
  let streak = 0;
  while (days.has(dayKey(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

/** Records or updates a read (upsert by path). Respects Pause Reading History toggle. */
export async function recordRead(article: ArticleRef, isPremium = false): Promise<boolean> {
  let userId: string | undefined;
  try {
    const { data: { session } } = await supabase.auth.getSession();
    userId = session?.user?.id;
  } catch {
    // Supabase session check failed; proceed with local tracking
  }

  if (isHistoryPaused(userId)) {
    return false;
  }

  const nowISO = new Date().toISOString();
  const localList = getLocalReads(userId);
  const existing = localList.find((item) => item.path === article.path);
  const nextProgress = Math.max(existing?.progress ?? 15, article.progress ?? 15);
  const nextStatus: ReadStatus =
    article.read_status || (nextProgress >= 85 ? "completed" : "in_progress");

  const upsertedItem = normalizeReadItem({
    title: article.title,
    category: article.category,
    path: article.path,
    content_type: article.content_type || existing?.content_type,
    issue_label: article.issue_label || existing?.issue_label,
    image_url: article.image_url || existing?.image_url,
    read_time: article.read_time || existing?.read_time,
    progress: nextProgress,
    read_status: nextStatus,
    read_at: nowISO,
  });

  const filtered = localList.filter((item) => item.path !== article.path);
  setLocalReads(userId, [upsertedItem, ...filtered.slice(0, 499)]);

  // If user is authenticated, upsert in Supabase by (user_id, path)
  if (userId) {
    try {
      const { data: existingRow } = await supabase
        .from("reading_history")
        .select("id")
        .eq("user_id", userId)
        .eq("path", article.path)
        .limit(1)
        .maybeSingle();

      if (existingRow?.id) {
        await supabase
          .from("reading_history")
          .update({
            title: article.title,
            category: article.category,
            read_at: nowISO,
            is_premium: isPremium,
          })
          .eq("id", existingRow.id);
      } else {
        await supabase.from("reading_history").insert({
          user_id: userId,
          title: article.title,
          category: article.category,
          path: article.path,
          is_premium: isPremium,
          read_at: nowISO,
        });
      }
    } catch (err) {
      console.warn("Supabase recordRead notice:", err);
    }
  }

  return true;
}

/** Updates reading scroll progress (0-100) for an existing history item. */
export async function updateReadProgress(path: string, progress: number): Promise<void> {
  let userId: string | undefined;
  try {
    const { data: { session } } = await supabase.auth.getSession();
    userId = session?.user?.id;
  } catch {
    // ignore
  }

  if (isHistoryPaused(userId)) return;

  const clamped = Math.max(0, Math.min(100, Math.round(progress)));
  const localList = getLocalReads(userId);
  const idx = localList.findIndex((item) => item.path === path);
  if (idx === -1) return;

  const current = localList[idx];
  const mergedProgress = Math.max(current.progress, clamped);
  if (mergedProgress === current.progress) return;

  const updated: ReadItem = {
    ...current,
    progress: mergedProgress,
    read_status: mergedProgress >= 85 ? "completed" : "in_progress",
  };
  const nextList = [...localList];
  nextList[idx] = updated;
  setLocalReads(userId, nextList);
}

/** Merge remote Supabase rows with local metadata (progress, content_type, issue_label) deduplicated by path. */
async function fetchMergedReads(userId?: string): Promise<ReadItem[]> {
  const local = getLocalReads(userId);
  const localMap = new Map(local.map((item) => [item.path, item]));

  if (!userId || userId === "guest") {
    return local;
  }

  try {
    const { data, error } = await supabase
      .from("reading_history")
      .select("title, category, path, read_at")
      .eq("user_id", userId)
      .order("read_at", { ascending: false })
      .limit(500);

    if (error || !data || data.length === 0) {
      return local;
    }

    const seen = new Set<string>();
    const merged: ReadItem[] = [];
    for (const row of data as { title: string; category: string; path: string; read_at: string }[]) {
      if (!row?.path || seen.has(row.path)) continue;
      seen.add(row.path);
      const localMeta = localMap.get(row.path);
      merged.push(
        normalizeReadItem({
          ...row,
          content_type: localMeta?.content_type,
          issue_label: localMeta?.issue_label,
          progress: localMeta?.progress,
          read_status: localMeta?.read_status,
        })
      );
    }
    for (const loc of local) {
      if (!seen.has(loc.path)) {
        seen.add(loc.path);
        merged.push(loc);
      }
    }
    return merged.sort(
      (a, b) => new Date(b.read_at).getTime() - new Date(a.read_at).getTime()
    );
  } catch {
    return local;
  }
}

/** Latest distinct articles (same article counted once, newest first). */
export async function getRecentReads(userId?: string, limit = RECENT_LIMIT): Promise<ReadItem[]> {
  const all = await fetchMergedReads(userId);
  return all.slice(0, limit);
}

/** Cursor/offset paginated history loader. */
export async function getReadingHistoryPage(
  userId?: string,
  opts: { limit?: number; offset?: number } = {}
): Promise<{ items: ReadItem[]; hasMore: boolean; total: number }> {
  const limit = opts.limit ?? RECENT_LIMIT;
  const offset = opts.offset ?? 0;
  const all = await fetchMergedReads(userId);
  return {
    items: all.slice(offset, offset + limit),
    hasMore: offset + limit < all.length,
    total: all.length,
  };
}

/** Deletes a single history item by path. */
export async function removeReadItem(userId: string | undefined, path: string): Promise<boolean> {
  const local = getLocalReads(userId);
  setLocalReads(
    userId,
    local.filter((item) => item.path !== path)
  );

  if (userId && userId !== "guest") {
    try {
      await supabase
        .from("reading_history")
        .delete()
        .eq("user_id", userId)
        .eq("path", path);
    } catch (err) {
      console.warn("Remove reading history item notice:", err);
    }
  }
  return true;
}

/** Full stats for the dashboard (derived from deduplicated entries so counts always match). */
export async function getReadingStats(userId?: string): Promise<ReadingStats> {
  const all = await fetchMergedReads(userId);
  const now = new Date();
  const monthStart = new Date(monthStartISO());
  const prevMonthStart = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const yearStart = new Date(now.getFullYear(), 0, 1);

  const dates = all.map((r) => r.read_at);
  const catCounts = new Map<string, number>();
  for (const r of all) {
    const cat = (r.category || "General").trim() || "General";
    catCounts.set(cat, (catCounts.get(cat) || 0) + 1);
  }
  const topCategories = Array.from(catCounts.entries())
    .map(([category, count]) => ({ category, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 4);

  const dayCounts = new Map<string, number>();
  for (const d of dates) {
    const k = dayKey(new Date(d));
    dayCounts.set(k, (dayCounts.get(k) || 0) + 1);
  }
  const dailyActivity: DailyReadPoint[] = [];
  for (let i = 6; i >= 0; i--) {
    const dt = new Date(now);
    dt.setDate(dt.getDate() - i);
    const k = dayKey(dt);
    dailyActivity.push({
      dayLabel: dt.toLocaleDateString("en-US", { weekday: "short" }),
      count: dayCounts.get(k) || 0,
    });
  }

  // Last Month broken into 4 weekly buckets (W1-W4)
  const lastMonthBuckets = [0, 0, 0, 0];
  for (const d of dates) {
    const dt = new Date(d);
    if (dt >= prevMonthStart && dt < monthStart) {
      const weekIdx = Math.min(3, Math.floor((dt.getDate() - 1) / 7));
      lastMonthBuckets[weekIdx] += 1;
    }
  }
  const lastMonthActivity: DailyReadPoint[] = lastMonthBuckets.map((count, idx) => ({
    dayLabel: `W${idx + 1}`,
    count,
  }));

  // This Year broken into 12 monthly buckets (Jan-Dec)
  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const yearBuckets = new Array(12).fill(0);
  for (const d of dates) {
    const dt = new Date(d);
    if (dt >= yearStart && dt.getFullYear() === now.getFullYear()) {
      yearBuckets[dt.getMonth()] += 1;
    }
  }
  const yearlyActivity: DailyReadPoint[] = monthNames.map((label, idx) => ({
    dayLabel: label,
    count: yearBuckets[idx],
  }));

  return {
    recent: all.slice(0, RECENT_LIMIT),
    readsThisMonth: dates.filter((d) => new Date(d) >= monthStart).length,
    readsLastMonth: dates.filter((d) => {
      const dt = new Date(d);
      return dt >= prevMonthStart && dt < monthStart;
    }).length,
    readsThisYear: dates.filter((d) => new Date(d) >= yearStart).length,
    totalReads: all.length,
    topCategories,
    dailyActivity,
    lastMonthActivity,
    yearlyActivity,
    streak: computeStreak(dates),
  };
}

/** Deletes the user's whole reading history */
export async function clearReadingHistory(userId?: string): Promise<boolean> {
  setLocalReads(userId, []);

  if (userId && userId !== "guest") {
    try {
      await supabase.from("reading_history").delete().eq("user_id", userId);
    } catch (err) {
      console.warn("Clear reading history notice:", err);
    }
  }
  return true;
}
