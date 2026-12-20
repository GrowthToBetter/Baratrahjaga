"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import type { CuratedWork, WorkCategory } from "@/data/portfolio";
import { FolioFrame } from "./FolioFrame";

export type DbProjectItem = {
  id: string;
  name: string;
  description?: string;
  cover?: string;
  url?: string;
};

interface WorksSectionProps {
  curatedWorks: CuratedWork[];
  additionalDbWorks: DbProjectItem[];
  dbNotice?: string | null;
}

const FILTER_OPTIONS: Array<"All" | WorkCategory> = [
  "All",
  "Commercial & SaaS",
  "Institutional",
  "AI & Civic",
];

export function WorksSection({
  curatedWorks,
  additionalDbWorks,
  dbNotice,
}: WorksSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<"All" | WorkCategory>("All");

  const filteredWorks = useMemo(() => {
    if (selectedCategory === "All") return curatedWorks;
    return curatedWorks.filter((work) => work.category === selectedCategory);
  }, [curatedWorks, selectedCategory]);

  return (
    <section
      id="works"
      data-tone="parchment"
      className="scroll-mt-[var(--folio-nav-h)] border-b border-[var(--hairline)]"
    >
      {/* Catalogue header & category filters */}
      <div className="folio-container py-20 md:py-28 lg:py-32">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="space-y-4 lg:col-span-7">
            <p className="folio-meta text-[var(--accent-ink)]">III / Selected Works</p>
            <h2 className="folio-display text-[var(--fg)]">
              Production systems shipped for real users.
            </h2>
          </div>

          <div className="lg:col-span-5 lg:justify-self-end">
            <div
              role="group"
              aria-label="Filter selected works by category"
              className="flex flex-wrap gap-2.5"
            >
              {FILTER_OPTIONS.map((category) => {
                const count =
                  category === "All"
                    ? curatedWorks.length
                    : curatedWorks.filter((w) => w.category === category).length;
                const active = selectedCategory === category;

                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`folio-focus inline-flex min-h-[44px] items-center gap-2 border px-4 text-sm font-medium transition-colors ${
                      active
                        ? "border-[var(--accent-rule)] bg-[var(--accent-fill)] text-[var(--accent-on-fill)]"
                        : "border-[var(--control-border)] bg-transparent text-[var(--fg)] hover:border-[var(--accent-rule)] hover:text-[var(--accent-ink)]"
                    }`}
                  >
                    <span>{category}</span>
                    <span className="text-xs opacity-80">({count})</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Alternating Chiaroscuro Folio Plates with museum-grade whitespace */}
      {filteredWorks.length === 0 ? (
        <div className="folio-container pb-24">
          <div className="border border-[var(--hairline)] p-12 text-center">
            <p className="font-display text-2xl text-[var(--fg)]">
              No projects match this category.
            </p>
            <p className="mt-2 text-sm text-[var(--fg-muted)]">
              Reset the filter to view all curated production works.
            </p>
            <button
              type="button"
              onClick={() => setSelectedCategory("All")}
              className="folio-focus mt-6 inline-flex min-h-[44px] items-center border border-[var(--control-border)] px-5 text-sm font-medium text-[var(--fg)] hover:border-[var(--accent-rule)]"
            >
              Show all works
            </button>
          </div>
        </div>
      ) : (
        <div>
          {filteredWorks.map((work, index) => {
            const tone = index % 2 === 0 ? "obsidian" : "parchment";

            return (
              <article
                key={work.slug}
                data-tone={tone}
                className="border-t border-[var(--hairline)] py-20 md:py-28 lg:py-36"
              >
                <div className="folio-container">
                  <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
                    {/* Concise editorial description column */}
                    <div className="min-w-0 space-y-7 lg:col-span-5">
                      <div className="flex items-center justify-between gap-2 border-b border-[var(--hairline)] pb-4">
                        <span className="folio-meta text-[var(--accent-ink)]">
                          Plate {work.roman} / {work.category}
                        </span>
                        <span className="folio-meta">{work.year}</span>
                      </div>

                      <div className="space-y-2.5">
                        <h3 className="font-display text-[clamp(1.9rem,3vw,2.85rem)] font-medium leading-[1.05] tracking-[-0.015em] text-[var(--fg)] break-words">
                          {work.name}
                        </h3>
                        <p className="text-sm text-[var(--accent-ink)]">
                          {work.role} <span aria-hidden="true">/</span> {work.client}
                        </p>
                      </div>

                      <p className="max-w-[44ch] text-base leading-relaxed text-[var(--fg)] sm:text-lg">
                        {work.summary}
                      </p>

                      <p className="max-w-[44ch] text-sm leading-relaxed text-[var(--fg-muted)] sm:text-base">
                        {work.verifiedImpact}
                      </p>

                      <p className="pt-1 text-xs uppercase tracking-wider leading-relaxed text-[var(--fg-muted)]">
                        {work.stack.slice(0, 6).join("  /  ")}
                      </p>

                      {work.liveUrl && (
                        <div className="pt-2">
                          <a
                            href={work.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="folio-focus inline-flex min-h-[44px] items-center gap-2 border border-[var(--accent-rule)] px-5 text-sm font-medium text-[var(--fg)] transition-colors hover:bg-[var(--accent-fill)] hover:text-[var(--accent-on-fill)]"
                          >
                            <span>Visit Live Deployment</span>
                            <span aria-hidden="true">↗</span>
                          </a>
                        </div>
                      )}
                    </div>

                    {/* Airy visual plate: real screenshot or minimalist Renaissance specification sheet */}
                    <div className="min-w-0 lg:col-span-6 lg:col-start-7">
                      {work.cover ? (
                        <FolioFrame
                          plateNumber={`Plate ${work.roman}`}
                          caption={`${work.name} production interface`}
                          innerClassName="overflow-hidden bg-[var(--bg-elevated)]"
                        >
                          <div className="relative aspect-[16/10] w-full">
                            <Image
                              src={work.cover}
                              alt={`${work.name} application screenshot`}
                              fill
                              sizes="(max-width: 1024px) 100vw, 48vw"
                              className="object-cover object-top"
                            />
                          </div>
                        </FolioFrame>
                      ) : (
                        <FolioFrame
                          plateNumber={`Dossier ${work.roman}`}
                          caption={
                            work.liveUrl
                              ? work.liveUrl.replace(/^https?:\/\//, "")
                              : "Private institutional environment"
                          }
                          innerClassName="bg-[var(--bg-elevated)] p-8 sm:p-12"
                        >
                          <div className="flex min-h-[260px] flex-col justify-between gap-10">
                            <div className="flex items-start justify-between gap-4">
                              <p className="folio-meta text-[var(--accent-ink)]">
                                Architectural Scope
                              </p>
                              <span className="font-display text-4xl italic leading-none text-[var(--accent-ink)]">
                                {work.roman}
                              </span>
                            </div>

                            <p className="max-w-[40ch] text-base leading-relaxed text-[var(--fg)]">
                              {work.scope}
                            </p>

                            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--hairline)] pt-4 text-xs text-[var(--fg-muted)]">
                              <span>{work.client}</span>
                              <span className="text-[var(--accent-ink)]">
                                {work.liveUrl ? "Public production" : "Client / NDA access"}
                              </span>
                            </div>
                          </div>
                        </FolioFrame>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Additional Database-Managed Works with generous gallery breathing room */}
      <div data-tone="parchment" className="border-t border-[var(--hairline)] py-24 md:py-32">
        <div className="folio-container space-y-12">
          <div className="flex flex-col justify-between gap-4 border-b border-[var(--hairline)] pb-6 sm:flex-row sm:items-end">
            <div className="space-y-2">
              <p className="folio-meta text-[var(--accent-ink)]">Archive Appendix</p>
              <h3 className="folio-h2 text-[var(--fg)]">Additional Shipped Works</h3>
            </div>
            <p className="text-sm text-[var(--fg-muted)]">
              Synced from database ({additionalDbWorks.length} entries)
            </p>
          </div>

          {dbNotice && (
            <div
              role="status"
              className="border border-[var(--accent-rule)] bg-[var(--bg-elevated)] p-5 text-sm text-[var(--fg)]"
            >
              {dbNotice}
            </div>
          )}

          {additionalDbWorks.length === 0 ? (
            <p className="border border-[var(--hairline)] p-8 text-sm text-[var(--fg-muted)]">
              No additional database-archived projects are listed right now. Flagship works above remain available.
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:gap-12">
              {additionalDbWorks.map((project, idx) => (
                <article
                  key={project.id}
                  className="flex flex-col justify-between space-y-5 border-b border-[var(--hairline)] pb-8"
                >
                  <div className="space-y-5">
                    {project.cover && (
                      <FolioFrame
                        plateNumber={`App. ${String(idx + 1).padStart(2, "0")}`}
                        innerClassName="overflow-hidden bg-[#141311]"
                      >
                        <div className="relative aspect-[16/10] w-full">
                          <Image
                            src={project.cover}
                            alt={`${project.name} preview`}
                            fill
                            sizes="(max-width: 768px) 100vw, 44vw"
                            className="object-cover object-top"
                          />
                        </div>
                      </FolioFrame>
                    )}

                    <div className="flex items-baseline justify-between gap-4">
                      <h4 className="folio-h3 text-[var(--fg)]">{project.name}</h4>
                      {project.url && (
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="folio-focus folio-link inline-flex min-h-[44px] shrink-0 items-center gap-1.5 text-sm font-medium text-[var(--accent-ink)]"
                        >
                          <span>Visit</span>
                          <span aria-hidden="true">↗</span>
                        </a>
                      )}
                    </div>

                    {project.description && (
                      <p className="max-w-[52ch] text-sm leading-relaxed text-[var(--fg-muted)]">
                        {project.description}
                      </p>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
