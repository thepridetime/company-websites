export type GenreConfig = {
  id: string;
  label: string;
  tagline: string;
  route: string;
  matchTerms: string[];
};

export const NEWS_GENRES: GenreConfig[] = [
  {
    id: "technology",
    label: "Technology & AI",
    tagline: "AI, chips & cloud",
    route: "/technology",
    matchTerms: ["technology", "ai", "cloud", "big tech", "capex", "chip", "semiconductor", "robot"],
  },
  {
    id: "markets",
    label: "Markets & Finance",
    tagline: "Rates, equities & macro",
    route: "/markets",
    matchTerms: ["market", "finance", "economy", "central bank", "rate", "pce", "fed", "rbi", "ipo"],
  },
  {
    id: "business",
    label: "Business & M&A",
    tagline: "Deals & earnings",
    route: "/business-news",
    matchTerms: ["business", "deals", "m&a", "corporate", "merger", "acquisition"],
  },
  {
    id: "world",
    label: "World & Policy",
    tagline: "Geopolitics & trade",
    route: "/international-news",
    matchTerms: ["world", "geopolitics", "trade", "diplomacy", "tariff", "politics", "white house"],
  },
  {
    id: "startups",
    label: "Startups & VC",
    tagline: "Funding & founders",
    route: "/startup-success",
    matchTerms: ["startup", "venture", "unicorn", "funding", "founder", "ipo"],
  },
  {
    id: "energy",
    label: "Energy & Climate",
    tagline: "Oil, renewables & grid",
    route: "/energy",
    matchTerms: ["energy", "oil", "brent", "lng", "solar", "hydrogen", "power"],
  },
  {
    id: "healthcare",
    label: "Healthcare & Pharma",
    tagline: "Biotech & health tech",
    route: "/healthcare",
    matchTerms: ["health", "pharma", "biotech", "medical", "clinical"],
  },
  {
    id: "cybersecurity",
    label: "Cybersecurity",
    tagline: "Threats & digital risk",
    route: "/cybersecurity",
    matchTerms: ["cyber", "security", "crypto", "breach", "defense"],
  },
];

const DEFAULT_GENRE_IDS = ["technology", "markets", "world"];

export class ReaderInterestManager {
  private storageKey: string;
  private selectedIds: string[];

  constructor(userId?: string) {
    this.storageKey = `pridetime_interests_${userId || "guest"}`;
    this.selectedIds = this.load();
  }

  private load(): string[] {
    try {
      const raw = localStorage.getItem(this.storageKey);
      if (!raw) return [...DEFAULT_GENRE_IDS];
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed.filter((id) => NEWS_GENRES.some((g) => g.id === id));
      }
    } catch {
      // ignore storage errors
    }
    return [...DEFAULT_GENRE_IDS];
  }

  private save() {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.selectedIds));
    } catch {
      // ignore storage errors
    }
  }

  getSelectedIds(): string[] {
    return [...this.selectedIds];
  }

  getSelectedGenres(): GenreConfig[] {
    return NEWS_GENRES.filter((g) => this.selectedIds.includes(g.id));
  }

  toggleGenre(genreId: string): string[] {
    if (this.selectedIds.includes(genreId)) {
      // Keep at least 1 selected genre so the feed is never empty
      if (this.selectedIds.length > 1) {
        this.selectedIds = this.selectedIds.filter((id) => id !== genreId);
      }
    } else {
      this.selectedIds = [...this.selectedIds, genreId];
    }
    this.save();
    return this.getSelectedIds();
  }

  matchesGenre(genreId: string, categoryText: string, titleText = ""): boolean {
    const genre = NEWS_GENRES.find((g) => g.id === genreId);
    if (!genre) return false;
    const haystack = `${categoryText} ${titleText}`.toLowerCase();
    return genre.matchTerms.some((term) => haystack.includes(term));
  }

  /**
   * Filters/prioritizes stories for either a specific focused genre or all selected user interests.
   */
  filterStories<T extends { category?: string; section?: string; title: string }>(
    stories: T[],
    focusedGenreId: string | "for-you"
  ): T[] {
    if (focusedGenreId !== "for-you") {
      const matched = stories.filter((s) =>
        this.matchesGenre(focusedGenreId, `${s.category || ""} ${s.section || ""}`, s.title)
      );
      return matched.length > 0 ? matched : stories;
    }

    // "For You" sorts stories matching user's selected genres first, keeping order within groups
    const preferred: T[] = [];
    const others: T[] = [];
    for (const s of stories) {
      const text = `${s.category || ""} ${s.section || ""}`;
      const isMatch = this.selectedIds.some((gid) => this.matchesGenre(gid, text, s.title));
      if (isMatch) preferred.push(s);
      else others.push(s);
    }
    return [...preferred, ...others];
  }
}
