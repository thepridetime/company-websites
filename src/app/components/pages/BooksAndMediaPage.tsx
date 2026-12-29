import { useEffect, useMemo } from "react";
import { Link, useSearchParams } from "react-router";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileText,
  Headphones,
  Sparkles,
  Users,
  Video,
} from "lucide-react";
import {
  BOOKS_STORIES_KEYS,
  MEDIA_KEYS,
  SECTION_METADATA,
  getItemsForSection,
  type EditorialFeatureItem,
  type EditorialSectionKey,
} from "../../data/booksMediaData";

interface BooksAndMediaPageProps {
  section: EditorialSectionKey;
}

const SECTION_ICON: Record<EditorialSectionKey, typeof BookOpen> = {
  Books: BookOpen,
  Authors: Users,
  Reviews: FileText,
  Biographies: Users,
  "Inspiring Stories": Sparkles,
  Videos: Video,
  Podcasts: Headphones,
  Events: Calendar,
  Awards: Award,
};

export function BooksAndMediaPage({ section }: BooksAndMediaPageProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const meta = SECTION_METADATA[section];
  const items = useMemo(() => getItemsForSection(section), [section]);

  const activeStoryId = searchParams.get("story");
  const selectedStory = useMemo<EditorialFeatureItem | undefined>(
    () => (activeStoryId ? items.find((item) => item.id === activeStoryId) : undefined),
    [activeStoryId, items]
  );

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [section, activeStoryId]);

  const openStory = (storyId: string) => {
    setSearchParams({ story: storyId });
  };

  const closeStory = () => {
    setSearchParams({});
  };

  const groupKeys = meta.group === "Books & Stories" ? BOOKS_STORIES_KEYS : MEDIA_KEYS;
  const sisterGroupKeys = meta.group === "Books & Stories" ? MEDIA_KEYS : BOOKS_STORIES_KEYS;
  const sisterGroupLabel = meta.group === "Books & Stories" ? "Media Desk" : "Books & Stories";
  const SectionIcon = SECTION_ICON[section];

  const leadStory = items[0];
  const secondaryStories = items.slice(1);

  return (
    <div className="min-h-screen bg-[#FAF9F7] text-[#111111]">
      <div className="pt-container py-6 sm:py-8">
        {/* Top Crimson Editorial Rule + Masthead */}
        <div className="border-t-[3px] border-[#d71920] pt-4 pb-5 border-b border-[#E5E7EB]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#d71920]">
              <SectionIcon size={13} />
              <span>{meta.kicker}</span>
            </span>

            <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
              <span className="uppercase tracking-wider text-gray-500">{meta.deskName}</span>
              <span className="text-gray-300">·</span>
              <Link
                to={SECTION_METADATA[sisterGroupKeys[0]].slug}
                className="text-[#111111] underline decoration-[#d71920]/40 underline-offset-4 hover:text-[#d71920]"
              >
                Explore {sisterGroupLabel} →
              </Link>
            </div>
          </div>

          <h1 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#111111] sm:text-4xl">
            {meta.title}
          </h1>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#4B5563] sm:text-[15px]">
            {meta.subtitle}
          </p>

          {/* Sub-section Navigation Strip */}
          <nav
            aria-label={`${meta.group} sections`}
            className="mt-5 flex flex-wrap items-center justify-between gap-3"
          >
            <div className="flex flex-wrap items-center gap-2">
              {groupKeys.map((k) => {
                const isActive = k === section;
                const Icon = SECTION_ICON[k];
                return (
                  <Link
                    key={k}
                    to={SECTION_METADATA[k].slug}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      isActive
                        ? "bg-[#111111] text-white"
                        : "border border-[#E5E7EB] bg-white text-[#374151] hover:border-[#111111] hover:text-[#111111]"
                    }`}
                  >
                    <Icon size={12} />
                    <span>{k}</span>
                  </Link>
                );
              })}
            </div>

            <div className="text-xs font-medium text-gray-500">
              {items.length} Verified {items.length === 1 ? "Feature" : "Features"}
            </div>
          </nav>
        </div>

        {/* FULL FEATURE READER VIEW */}
        {selectedStory ? (
          <article className="mt-7 grid items-start gap-8 lg:grid-cols-[minmax(0,2.2fr)_minmax(290px,1fr)]">
            <div className="border border-[#E5E7EB] bg-white p-6 sm:p-9">
              <button
                type="button"
                onClick={closeStory}
                className="mb-5 inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#d71920] hover:text-[#111111]"
              >
                <ArrowLeft size={14} />
                <span>Back to All {section}</span>
              </button>

              <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#d71920]">
                <span>{selectedStory.category}</span>
                <span className="text-gray-300">·</span>
                <span className="text-gray-500">{selectedStory.publishedDate}</span>
              </div>

              <h2 className="mt-2.5 font-serif text-2xl font-bold leading-tight text-[#111111] sm:text-[34px]">
                {selectedStory.title}
              </h2>

              <p className="mt-3 text-base leading-relaxed text-[#4B5563] sm:text-lg">
                {selectedStory.dek}
              </p>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-y border-[#E5E7EB] py-2.5 text-xs font-semibold text-gray-600">
                <span>By {selectedStory.author}</span>
                <span className="inline-flex items-center gap-1.5 text-gray-500">
                  <Clock size={13} />
                  <span>{selectedStory.readTime}</span>
                </span>
              </div>

              <figure className="mt-6 overflow-hidden border border-[#E5E7EB] bg-[#F5F2EB]">
                <img
                  src={selectedStory.image}
                  alt={selectedStory.imageAlt}
                  className="aspect-[16/9] w-full object-cover object-center"
                />
                <figcaption className="border-t border-[#E5E7EB] bg-[#FAF9F7] px-4 py-2 text-[11px] text-gray-500">
                  {selectedStory.imageAlt}
                </figcaption>
              </figure>

              <div className="mt-7 space-y-5 text-[15.5px] leading-[1.78] text-[#1F2937]">
                {selectedStory.body.map((paragraph, index) => (
                  <p key={index} className={index === 0 ? "font-medium text-[#111111]" : ""}>
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Editorial Key Takeaways */}
              <div className="mt-8 border border-[#E5E7EB] border-l-[3px] border-l-[#d71920] bg-[#FAF9F7] p-5">
                <h3 className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#d71920]">
                  Key Editorial Takeaways
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {selectedStory.takeaways.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#1F2937]">
                      <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-[#d71920]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Primary Source Verification */}
              <div className="mt-6 border-t border-[#E5E7EB] pt-5">
                <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-gray-500">
                  Verified Reference Sources
                </h3>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-xs leading-relaxed text-gray-600">
                  {selectedStory.sources.map((srcItem, idx) => (
                    <li key={idx}>{srcItem}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Sidebar: Fact Ledger & Related Stories */}
            <aside className="space-y-6">
              <div className="border border-[#E5E7EB] bg-white p-5">
                <div className="border-b-2 border-[#111111] pb-2 text-xs font-extrabold uppercase tracking-[0.14em] text-[#111111]">
                  Verified Fact Sheet
                </div>
                <dl className="mt-3 divide-y divide-[#E5E7EB] text-xs">
                  {selectedStory.keyFacts.map((fact) => (
                    <div key={fact.label} className="py-2.5">
                      <dt className="text-[10px] font-bold uppercase tracking-wider text-gray-500">
                        {fact.label}
                      </dt>
                      <dd className="mt-0.5 font-semibold text-[#111111]">{fact.value}</dd>
                    </div>
                  ))}
                </dl>

                {selectedStory.externalUrl && (
                  <a
                    href={selectedStory.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex w-full items-center justify-center gap-2 bg-[#111111] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#d71920]"
                  >
                    <span>{selectedStory.externalLabel || "Official Source"}</span>
                    <ExternalLink size={13} />
                  </a>
                )}
              </div>

              <div className="border border-[#E5E7EB] bg-white p-5">
                <div className="border-b-2 border-[#111111] pb-2 text-xs font-extrabold uppercase tracking-[0.14em] text-[#111111]">
                  More in {section}
                </div>
                <div className="mt-3 divide-y divide-[#E5E7EB]">
                  {items
                    .filter((item) => item.id !== selectedStory.id)
                    .map((rel) => (
                      <button
                        key={rel.id}
                        type="button"
                        onClick={() => openStory(rel.id)}
                        className="group block w-full cursor-pointer py-3 text-left"
                      >
                        <div className="text-[10px] font-bold uppercase tracking-wider text-[#d71920]">
                          {rel.category}
                        </div>
                        <div className="mt-1 font-serif text-sm font-bold leading-snug text-[#111111] group-hover:text-[#d71920]">
                          {rel.title}
                        </div>
                        <div className="mt-1 text-[11px] text-gray-500">{rel.readTime}</div>
                      </button>
                    ))}
                </div>
              </div>
            </aside>
          </article>
        ) : (
          /* DESK INDEX VIEW */
          <div className="mt-7 space-y-8">
            {/* Lead Feature + Sidebar Quick Index */}
            {leadStory && (
              <section className="grid items-stretch gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(300px,1fr)]">
                <div
                  onClick={() => openStory(leadStory.id)}
                  className="group flex cursor-pointer flex-col border border-[#E5E7EB] bg-white transition-shadow hover:shadow-md"
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#141518]">
                    <img
                      src={leadStory.image}
                      alt={leadStory.imageAlt}
                      className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                    <span className="absolute left-4 top-4 bg-[#d71920] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                      {leadStory.category}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <h2 className="font-serif text-2xl font-bold leading-tight text-[#111111] transition-colors group-hover:text-[#d71920] sm:text-[28px]">
                        {leadStory.title}
                      </h2>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563]">
                        {leadStory.dek}
                      </p>

                      <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-[#E5E7EB] pt-4 text-xs sm:grid-cols-4">
                        {leadStory.keyFacts.map((fact) => (
                          <div key={fact.label}>
                            <dt className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                              {fact.label}
                            </dt>
                            <dd className="mt-0.5 font-semibold text-[#111111] line-clamp-2">
                              {fact.value}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-[#E5E7EB] pt-3 text-xs">
                      <span className="text-gray-500">
                        {leadStory.publishedDate} · {leadStory.readTime}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-bold uppercase tracking-wider text-[#d71920]">
                        <span>Read Full Feature</span>
                        <ArrowRight size={13} />
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right Desk Ledger */}
                <div className="flex flex-col border border-[#E5E7EB] bg-white p-5">
                  <div className="flex items-center justify-between border-b-2 border-[#111111] pb-2.5">
                    <h2 className="font-serif text-lg font-bold text-[#111111]">
                      In This Desk: {section}
                    </h2>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#d71920]">
                      Verified Index
                    </span>
                  </div>

                  <div className="mt-2 flex-1 divide-y divide-[#E5E7EB]">
                    {items.map((story, idx) => (
                      <button
                        key={story.id}
                        type="button"
                        onClick={() => openStory(story.id)}
                        className="group flex w-full cursor-pointer items-start gap-3 py-3 text-left"
                      >
                        <span className="font-serif text-base font-bold text-[#d71920] tabular-nums">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="text-[10px] font-bold uppercase tracking-wider text-gray-500">
                            {story.category}
                          </div>
                          <div className="mt-0.5 font-serif text-sm font-bold leading-snug text-[#111111] group-hover:text-[#d71920]">
                            {story.title}
                          </div>
                          <div className="mt-1 text-[11px] text-gray-500">{story.readTime}</div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </section>
            )}

            {/* Complete Section Stories Grid */}
            {secondaryStories.length > 0 && (
              <section>
                <div className="mb-4 flex items-center justify-between border-b-2 border-[#111111] pb-2">
                  <h2 className="font-serif text-xl font-bold text-[#111111]">
                    Featured {section} Dossiers
                  </h2>
                  <span className="text-xs font-medium text-gray-500">
                    Click any dossier to read full report &amp; primary sources
                  </span>
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {secondaryStories.map((story) => (
                    <article
                      key={story.id}
                      onClick={() => openStory(story.id)}
                      className="group flex cursor-pointer flex-col border border-[#E5E7EB] bg-white transition-all hover:border-[#111111] hover:shadow-sm"
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#141518]">
                        <img
                          src={story.image}
                          alt={story.imageAlt}
                          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                        <span className="absolute left-3 top-3 bg-[#111111]/90 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                          {story.category}
                        </span>
                      </div>

                      <div className="flex flex-1 flex-col justify-between p-5">
                        <div>
                          <h3 className="font-serif text-lg font-bold leading-snug text-[#111111] transition-colors group-hover:text-[#d71920]">
                            {story.title}
                          </h3>
                          <p className="mt-2 line-clamp-3 text-[13px] leading-relaxed text-[#4B5563]">
                            {story.dek}
                          </p>

                          <dl className="mt-3.5 space-y-1.5 border-t border-[#E5E7EB] pt-3 text-[11.5px]">
                            {story.keyFacts.slice(0, 3).map((fact) => (
                              <div key={fact.label} className="flex justify-between gap-3">
                                <dt className="shrink-0 font-bold uppercase tracking-wider text-gray-400">
                                  {fact.label}
                                </dt>
                                <dd className="truncate font-semibold text-[#111111]">
                                  {fact.value}
                                </dd>
                              </div>
                            ))}
                          </dl>
                        </div>

                        <div className="mt-4 flex items-center justify-between border-t border-[#E5E7EB] pt-3 text-xs">
                          <span className="text-gray-500">{story.readTime}</span>
                          <span className="inline-flex items-center gap-1 font-bold text-[#d71920]">
                            <span>Read Dossier</span>
                            <ArrowRight size={12} />
                          </span>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            )}

            {/* Sister Desk Cross-Navigation Shelf */}
            <section className="border border-[#E5E7EB] bg-white p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E7EB] pb-3">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#d71920]">
                    Continue Exploring
                  </span>
                  <h2 className="mt-0.5 font-serif text-lg font-bold text-[#111111]">
                    Across Books &amp; Stories and Media
                  </h2>
                </div>
                <span className="text-xs text-gray-500">9 Verified Editorial Desks</span>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                {[...BOOKS_STORIES_KEYS, ...MEDIA_KEYS]
                  .filter((k) => k !== section)
                  .slice(0, 5)
                  .map((k) => {
                    const targetMeta = SECTION_METADATA[k];
                    const Icon = SECTION_ICON[k];
                    return (
                      <Link
                        key={k}
                        to={targetMeta.slug}
                        className="group flex flex-col justify-between border border-[#E5E7EB] bg-[#FAF9F7] p-3.5 transition-colors hover:border-[#111111] hover:bg-white"
                      >
                        <div>
                          <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#d71920]">
                            <Icon size={12} />
                            <span>{targetMeta.group}</span>
                          </div>
                          <div className="mt-1.5 font-serif text-base font-bold text-[#111111] group-hover:text-[#d71920]">
                            {k}
                          </div>
                          <p className="mt-1 line-clamp-2 text-[11.5px] leading-snug text-gray-600">
                            {targetMeta.title}
                          </p>
                        </div>
                        <span className="mt-3 text-[11px] font-bold text-[#111111] group-hover:text-[#d71920]">
                          Open Desk →
                        </span>
                      </Link>
                    );
                  })}
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}

export default BooksAndMediaPage;

