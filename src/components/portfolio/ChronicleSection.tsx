"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { EXPERIENCES, HONORS, PRIMARY_CREDENTIALS } from "@/data/portfolio";

interface ChronicleSectionProps {
  certificateCount: number;
}

export function ChronicleSection({ certificateCount }: ChronicleSectionProps) {
  const [activeMarker, setActiveMarker] = useState<string>("2025");

  useEffect(() => {
    const blocks = Array.from(document.querySelectorAll<HTMLElement>("[data-chronicle-marker]"));
    if (blocks.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const marker = visible[0]?.target.getAttribute("data-chronicle-marker");
        if (marker) setActiveMarker(marker);
      },
      { rootMargin: "-30% 0px -45% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    blocks.forEach((block) => observer.observe(block));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="chronicle"
      data-tone="obsidian"
      className="scroll-mt-[var(--folio-nav-h)] py-24 md:py-36 lg:py-44"
    >
      <div className="folio-container">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-16">
          {/* Sticky left Renaissance index column */}
          <div className="lg:col-span-4">
            <div className="space-y-8 lg:sticky lg:top-[calc(var(--folio-nav-h)+3rem)]">
              <p className="folio-meta text-[var(--accent-ink)]">IV / Chronicle</p>
              <div
                aria-live="polite"
                className="folio-giant text-[var(--accent-ink)] transition-opacity duration-300"
              >
                {activeMarker}
              </div>

              <nav aria-label="Chronicle chapters" className="flex flex-wrap gap-4 pt-2 lg:flex-col lg:gap-1">
                <a
                  href="#experience-list"
                  className="folio-focus folio-link inline-flex min-h-[44px] items-center text-sm text-[var(--fg)]"
                >
                  Experience Timeline
                </a>
                <a
                  href="#honors-list"
                  className="folio-focus folio-link inline-flex min-h-[44px] items-center text-sm text-[var(--fg)]"
                >
                  Awards & Competitions
                </a>
                <a
                  href="#credentials-list"
                  className="folio-focus folio-link inline-flex min-h-[44px] items-center text-sm text-[var(--fg)]"
                >
                  Verified Credentials
                </a>
              </nav>
            </div>
          </div>

          {/* Right chronological records with generous breathing room */}
          <div className="space-y-28 lg:col-span-7 lg:col-start-6">
            {/* Experience */}
            <div id="experience-list" className="scroll-mt-[calc(var(--folio-nav-h)+2rem)] space-y-8">
              <h2 className="folio-h2 text-[var(--fg)]">Experience & Education</h2>
              <div className="border-t border-[var(--hairline)]">
                {EXPERIENCES.map((exp) => (
                  <article
                    key={exp.id}
                    data-chronicle-marker={exp.yearMarker}
                    className="space-y-5 border-b border-[var(--hairline)] py-10"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="folio-meta text-[var(--accent-ink)]">{exp.period}</span>
                      <span className="folio-meta">{exp.employmentType}</span>
                    </div>

                    <div>
                      <h3 className="folio-h3 text-[var(--fg)]">{exp.role}</h3>
                      <p className="mt-1 text-base text-[var(--accent-ink)]">
                        {exp.organization}
                      </p>
                    </div>

                    <ul className="space-y-2.5 pt-1 text-sm leading-relaxed text-[var(--fg-muted)] sm:text-base">
                      {exp.points.map((point) => (
                        <li key={point} className="flex items-start gap-3">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-[var(--accent-rule)]"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>

            {/* Honors */}
            <div
              id="honors-list"
              data-chronicle-marker="HONORS"
              className="scroll-mt-[calc(var(--folio-nav-h)+2rem)] space-y-8"
            >
              <h2 className="folio-h2 text-[var(--fg)]">Awards & Competitions</h2>
              <div className="border-t border-[var(--hairline)]">
                {HONORS.map((honor) => (
                  <div
                    key={`${honor.year}-${honor.title}`}
                    className="grid grid-cols-1 gap-2 border-b border-[var(--hairline)] py-6 sm:grid-cols-12 sm:items-baseline sm:gap-4"
                  >
                    <span className="folio-meta text-[var(--accent-ink)] sm:col-span-2">
                      {honor.year}
                    </span>
                    <div className="space-y-0.5 sm:col-span-7">
                      <p className="font-display text-xl text-[var(--fg)]">{honor.title}</p>
                      <p className="text-sm text-[var(--fg-muted)]">{honor.organizer}</p>
                    </div>
                    <span className="folio-meta sm:col-span-3 sm:text-right">{honor.scope}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Primary Verified Credentials */}
            <div
              id="credentials-list"
              data-chronicle-marker="VERIFIED"
              className="scroll-mt-[calc(var(--folio-nav-h)+2rem)] space-y-8"
            >
              <div className="flex flex-wrap items-end justify-between gap-4">
                <h2 className="folio-h2 text-[var(--fg)]">Verified Credentials</h2>
                <Link
                  href="/certificates"
                  className="folio-focus inline-flex min-h-[44px] items-center border border-[var(--accent-rule)] px-5 text-sm font-medium text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-fill)] hover:text-[var(--accent-on-fill)]"
                >
                  Full Archive{certificateCount > 0 ? ` (${certificateCount})` : ""}
                </Link>
              </div>

              <div className="border-t border-[var(--hairline)]">
                {PRIMARY_CREDENTIALS.map((cred) => (
                  <a
                    key={cred.title}
                    href={cred.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="folio-focus group grid min-h-[76px] grid-cols-1 gap-2 border-b border-[var(--hairline)] py-6 transition-colors hover:bg-[#1D1B18] sm:grid-cols-12 sm:items-center sm:gap-4 sm:px-3"
                  >
                    <span className="folio-meta text-[var(--accent-ink)] sm:col-span-2">
                      {cred.year}
                    </span>
                    <div className="space-y-0.5 sm:col-span-7">
                      <p className="font-display text-xl text-[var(--fg)] transition-colors group-hover:text-[var(--accent-ink)]">
                        {cred.title}
                      </p>
                      <p className="text-sm text-[var(--fg-muted)]">{cred.issuer}</p>
                    </div>
                    <div className="flex items-center justify-between gap-2 sm:col-span-3 sm:justify-end">
                      <span className="folio-meta">{cred.credentialType}</span>
                      <span aria-hidden="true" className="text-[var(--accent-ink)]">
                        ↗
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
