/* =========================================================
   HOMEPAGE ARTICLES
   THE PRIDE TIMES

   All homepage stories now come from the Global Corporate News
   Digest (see digestArticleData.ts). This module keeps the
   original HomepageArticle API so /article/:slug keeps working.
========================================================= */

import {
  articleSlug,
  digestArticles,
  type DigestArticle,
  type DigestKeyFact,
} from "./digestArticleData";
import { maEdition1Articles, type EditionArticle } from "./maEdition1Data";
import { octEditionArticles, type OctEditionArticle } from "./octEditionData";
import { oct13EditionArticles } from "./oct13EditionData";
import { techLaunchArticles } from "./techLaunchReport16OctData";
import {
  globalSectorReport,
  globalSectorItems,
  globalSectorArticleId,
  globalSectorItemArticleId,
} from "./globalSectorReportData";
import { globalSectorMoreNews } from "./globalSectorMoreNewsData";

export { articleSlug };

export type HomepageArticleDigest = {
  sectionName: string;
  sectionPath: string;
  location: string;
  lede: string;
  body: string[];
  quote: { text: string; by: string };
  quoteAfter: number;
  keyFacts: DigestKeyFact[];
};

export type HomepageArticle = {
  slug: string;
  title: string;
  category: string;
  dek: string;
  image: string;
  author: string;
  publishedAt: string;
  readTime: string;
  highlights: string[];
  tags: string[];
  editorNote: string;
  sections: { heading: string; body: string }[];
  /* Present for every Global Corporate News Digest article. */
  digest?: HomepageArticleDigest;
};

export function articlePath(title: string) {
  return `/article/${articleSlug(title)}`;
}

export function toHomepageArticle(
  article: DigestArticle | EditionArticle | OctEditionArticle,
  collection = "Global Corporate News Digest"
): HomepageArticle {
  return {
    slug: article.id,
    title: article.title,
    category: article.section,
    dek: article.lede,
    image: article.image,
    author: article.author,
    publishedAt: article.publishedAt,
    readTime: article.readTime,
    highlights: article.highlights,
    tags: [article.section, collection, "The Pride Times"],
    editorNote:
      ("editorNote" in article && article.editorNote) ||
      "Sample publication — all companies, people, quotations and figures are fictional and for layout and demonstration purposes only.",
    sections: article.body.map((body, index) => ({
      heading: `Paragraph ${index + 1}`,
      body,
    })),
    digest: {
      sectionName: article.section,
      sectionPath: article.sectionPath,
      location: article.location,
      lede: article.lede,
      body: article.body,
      quote: article.quote,
      quoteAfter: article.quoteAfter,
      keyFacts: article.keyFacts,
    },
  };
}

/* Global Sector News Report 2026 — inner article opened by the
   homepage lead story. Built from globalSectorReportData.ts. */
const globalSectorBody: string[] = [
  globalSectorReport.pattern,
  ...globalSectorItems.map(
    (item) =>
      `${item.sector}: ${item.headline}. ${item.signal}. ${item.verdict}. Bottleneck: ${item.bottleneck}.`
  ),
];

const globalSectorArticle: HomepageArticle = {
  slug: globalSectorArticleId,
  title: globalSectorReport.headline,
  category: globalSectorReport.kicker,
  dek: globalSectorReport.subheadline,
  image: globalSectorReport.image,
  author: "The Pride Times",
  publishedAt: "2026",
  readTime: "4 min read",
  highlights: globalSectorItems.map((item) => `${item.sector}: ${item.verdict}`),
  tags: [globalSectorReport.kicker, "The Pride Times"],
  editorNote:
    "Source: Global Sector News Report 2026. Figures are quoted from the report.",
  sections: globalSectorBody.map((body, index) => ({
    heading: `Paragraph ${index + 1}`,
    body,
  })),
  digest: {
    sectionName: globalSectorReport.kicker,
    sectionPath: "/business-news",
    location: globalSectorReport.location,
    lede: globalSectorReport.subheadline,
    body: globalSectorBody,
    quote: {
      text: globalSectorReport.subheadline,
      by: globalSectorReport.kicker,
    },
    quoteAfter: -1,
    keyFacts: globalSectorReport.stats.map((stat) => ({
      label: stat.label,
      value: stat.value,
    })),
  },
};


/* One inner article per Global Sector Report headline, so every
   sector headline on the homepage opens its own article page.
   Built only from the report data (signal, verdict, bottleneck and
   the sector's further analysis headlines). */
const globalSectorItemArticles: HomepageArticle[] = globalSectorItems.map(
  (item) => {
    const moreHeadlines =
      globalSectorMoreNews.find((entry) => entry.sector === item.sector)
        ?.headlines ?? [];

    const body: string[] = [
      `${item.signal}. ${item.verdict}.`,
      `Bottleneck: ${item.bottleneck}.`,
      globalSectorReport.pattern,
    ];

    return {
      slug: globalSectorItemArticleId(item),
      title: item.headline,
      category: `${item.sector} · ${globalSectorReport.kicker}`,
      dek: `${item.verdict}.`,
      image: globalSectorReport.image,
      author: "The Pride Times",
      publishedAt: "2026",
      readTime: "3 min read",
      highlights:
        moreHeadlines.length > 0
          ? moreHeadlines
          : [`${item.sector}: ${item.verdict}`],
      tags: [item.sector, globalSectorReport.kicker, "The Pride Times"],
      editorNote:
        "Source: Global Sector News Report 2026. Figures are quoted from the report.",
      sections: body.map((text, index) => ({
        heading: `Paragraph ${index + 1}`,
        body: text,
      })),
      digest: {
        sectionName: globalSectorReport.kicker,
        sectionPath: "/business-news",
        location: globalSectorReport.location,
        lede: `${item.verdict}.`,
        body,
        quote: { text: "", by: "" },
        quoteAfter: -1,
        keyFacts: [
          { label: "Signal", value: item.signal },
          { label: "Bottleneck", value: item.bottleneck },
          { label: "Editor's verdict", value: item.verdict },
        ],
      },
    };
  }
);

/* Newest first: the Latest Technology Launch Report (16 October 2026),
   then the Global & India Tech, Innovation and Unicorn Edition (13 October
   2026), then the Global Industry Edition of
   7 October 2026, the existing September digest (unchanged), Edition 1
   (M&A), and the Global Sector News Report 2026 article. */
export const homepageArticles: HomepageArticle[] = [
  ...techLaunchArticles.map((article) =>
    toHomepageArticle(article, "Latest Technology Launch Report")
  ),
  ...oct13EditionArticles.map((article) =>
    toHomepageArticle(article, "Global and India Tech, Innovation and Unicorn Edition")
  ),
  ...octEditionArticles.map((article) =>
    toHomepageArticle(article, "Global Industry Edition")
  ),
  ...[...digestArticles, ...maEdition1Articles].map((article) =>
    toHomepageArticle(article)
  ),
  globalSectorArticle,
  ...globalSectorItemArticles,
];

export function getHomepageArticleBySlug(slug?: string) {
  if (!slug) return undefined;
  const target = slug.trim().toLowerCase();
  const targetClean = target.replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

  return homepageArticles.find((article) => {
    if (article.slug.toLowerCase() === target) return true;
    const cleanArtSlug = article.slug.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    if (cleanArtSlug === targetClean) return true;
    const titleSlug = articleSlug(article.title).toLowerCase();
    if (titleSlug === targetClean || titleSlug === target) return true;
    const cleanTitle = article.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    return cleanTitle === targetClean;
  });
}
