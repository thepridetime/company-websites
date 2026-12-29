import { BOOKS_STORIES_ITEMS, type EditorialFeatureItem } from "./booksStoriesContent";
import { MEDIA_DESK_ITEMS } from "./mediaDeskContent";

export type EditorialSectionKey =
  | "Books"
  | "Authors"
  | "Reviews"
  | "Biographies"
  | "Inspiring Stories"
  | "Videos"
  | "Podcasts"
  | "Events"
  | "Awards";

export type MenuGroupKey = "Books & Stories" | "Media";

export interface SectionMetadata {
  key: EditorialSectionKey;
  group: MenuGroupKey;
  slug: string;
  title: string;
  kicker: string;
  subtitle: string;
  deskName: string;
}

export const SECTION_METADATA: Record<EditorialSectionKey, SectionMetadata> = {
  Books: {
    key: "Books",
    group: "Books & Stories",
    slug: "/topic/Books",
    title: "Essential Business, AI & Economics Books",
    kicker: "Books & Stories · Essential Library",
    subtitle:
      "Verified landmark non-fiction across silicon supply chains, frontier AI labs, industrial policy, and founder memoirs—sourced directly from 2025–2026 publication records and award lists.",
    deskName: "The Pride Times Literary Desk",
  },
  Authors: {
    key: "Authors",
    group: "Books & Stories",
    slug: "/topic/Authors",
    title: "Business Historians, Reporters & Tech Chroniclers",
    kicker: "Books & Stories · Author Profiles",
    subtitle:
      "Profiles of the journalists, economists, and historians illuminating global capital, industrial competition, and modern corporate governance.",
    deskName: "The Pride Times Literary Desk",
  },
  Reviews: {
    key: "Reviews",
    group: "Books & Stories",
    slug: "/topic/Reviews",
    title: "Critical Book Reviews & Comparative Essays",
    kicker: "Books & Stories · Pride Times Review",
    subtitle:
      "Independent editorial assessments weighing core economic arguments, reporting evidence, strengths, and blind spots across major non-fiction releases.",
    deskName: "The Pride Times Book Review",
  },
  Biographies: {
    key: "Biographies",
    group: "Books & Stories",
    slug: "/topic/Biographies",
    title: "Biographies of Builders, CEOs & Scientific Pioneers",
    kicker: "Books & Stories · Executive Biographies",
    subtitle:
      "Multi-decade career arcs examining how engineers, researchers, and Fortune 500 leaders built enduring institutional advantages.",
    deskName: "The Pride Times Biography Desk",
  },
  "Inspiring Stories": {
    key: "Inspiring Stories",
    group: "Books & Stories",
    slug: "/topic/Inspiring%20Stories",
    title: "Inspiring Builders: Rural Tech, Public Health & Climate",
    kicker: "Books & Stories · Impact & Resilience",
    subtitle:
      "Audited social-impact and deep-tech breakthroughs scaling maternal health, solar agro-processing, dignity-driven relief, and non-metro engineering.",
    deskName: "The Pride Times Impact Desk",
  },
  Videos: {
    key: "Videos",
    group: "Media",
    slug: "/topic/Videos",
    title: "Broadcast Briefings, Summits & Documentary Archives",
    kicker: "Media · Video & Broadcast",
    subtitle:
      "Curated video analysis spanning The Pride Times Live TV channel alongside primary recorded keynotes from Davos, NVIDIA GTC, and Stanford GSB.",
    deskName: "The Pride Times Broadcast Desk",
  },
  Podcasts: {
    key: "Podcasts",
    group: "Media",
    slug: "/topic/Podcasts",
    title: "Flagship Business, Markets & AI Audio Series",
    kicker: "Media · Global Podcasts",
    subtitle:
      "Verified directory of long-form business history, market plumbing, macro policy, and founder audio journalism produced by leading hosts and networks.",
    deskName: "The Pride Times Audio Desk",
  },
  Events: {
    key: "Events",
    group: "Media",
    slug: "/topic/Events",
    title: "Global Business, AI & FinTech Summit Calendar",
    kicker: "Media · Conferences & Forums",
    subtitle:
      "Verified 2026 event dispatches, dates, and strategic takeaways from Davos, CES Las Vegas, New Delhi's India AI Impact Summit, NVIDIA GTC, Computex, and Singapore.",
    deskName: "The Pride Times Events Desk",
  },
  Awards: {
    key: "Awards",
    group: "Media",
    slug: "/topic/Awards",
    title: "Nobel, Pulitzer, Turing, Loeb & Earthshot Honors",
    kicker: "Media · Global Recognition",
    subtitle:
      "Verified 2025–2026 laureates across economic sciences, investigative business journalism, quantum computing, and global sustainability innovation.",
    deskName: "The Pride Times Awards Desk",
  },
};

export const BOOKS_STORIES_KEYS: EditorialSectionKey[] = [
  "Books",
  "Authors",
  "Reviews",
  "Biographies",
  "Inspiring Stories",
];

export const MEDIA_KEYS: EditorialSectionKey[] = [
  "Videos",
  "Podcasts",
  "Events",
  "Awards",
];

export const ALL_BOOKS_MEDIA_ITEMS: EditorialFeatureItem[] = [
  ...BOOKS_STORIES_ITEMS,
  ...MEDIA_DESK_ITEMS,
];

const NORMALIZED_KEY_LOOKUP: Record<string, EditorialSectionKey> = {
  books: "Books",
  authors: "Authors",
  reviews: "Reviews",
  biographies: "Biographies",
  "inspiring stories": "Inspiring Stories",
  "inspiring-stories": "Inspiring Stories",
  videos: "Videos",
  podcasts: "Podcasts",
  events: "Events",
  awards: "Awards",
};

export function resolveEditorialSection(raw?: string | null): EditorialSectionKey | null {
  if (!raw) return null;
  const decoded = decodeURIComponent(raw).trim().toLowerCase();
  return NORMALIZED_KEY_LOOKUP[decoded] ?? null;
}

export function getItemsForSection(section: EditorialSectionKey): EditorialFeatureItem[] {
  return ALL_BOOKS_MEDIA_ITEMS.filter((item) => item.section === section);
}

export function getBooksMediaItemById(id?: string | null): EditorialFeatureItem | undefined {
  if (!id) return undefined;
  return ALL_BOOKS_MEDIA_ITEMS.find((item) => item.id === id);
}

export type { EditorialFeatureItem };

