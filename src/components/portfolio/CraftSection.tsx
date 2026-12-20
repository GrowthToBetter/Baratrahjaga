"use client";

import { useState } from "react";
import { DISCIPLINES } from "@/data/portfolio";
import { FolioFrame } from "./FolioFrame";

export function CraftSection() {
  const [activeId, setActiveId] = useState<string>(DISCIPLINES[0].id);

  return (
    <section
      id="craft"
      data-tone="parchment"
      className="scroll-mt-[var(--folio-nav-h)] border-b border-[var(--hairline)] py-24 md:py-36 lg:py-44"
    >
      <div className="folio-container">
        <div className="mb-16 grid grid-cols-1 gap-8 lg:mb-24 lg:grid-cols-12 lg:items-end">
          <div className="space-y-4 lg:col-span-7">
            <p className="folio-meta text-[var(--accent-ink)]">II / Craft</p>
            <h2 className="folio-display text-[var(--fg)]">
              Four disciplines, end to end.
            </h2>
          </div>
          <p className="max-w-[36ch] text-base leading-relaxed text-[var(--fg-muted)] lg:col-span-4 lg:col-start-9 lg:text-right">
            Select a discipline to review production work and core engineering scope.
          </p>
        </div>

        <div className="border-t border-[var(--hairline)]">
          {DISCIPLINES.map((item) => {
            const isOpen = activeId === item.id;
            const panelId = `craft-panel-${item.id}`;
            const buttonId = `craft-trigger-${item.id}`;

            return (
              <div key={item.id} className="border-b border-[var(--hairline)]">
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setActiveId(item.id)}
                  className="folio-focus group flex min-h-[76px] w-full items-center justify-between gap-4 py-7 text-left transition-colors sm:py-9"
                >
                  <div className="flex items-baseline gap-4 sm:gap-8">
                    <span className="w-8 font-display text-lg italic text-[var(--accent-ink)] sm:w-10 sm:text-xl">
                      {item.roman}.
                    </span>
                    <span
                      className={`folio-h2 transition-colors duration-300 ${
                        isOpen
                          ? "text-[var(--accent-ink)]"
                          : "text-[var(--fg)] group-hover:text-[var(--accent-ink)]"
                      }`}
                    >
                      {item.title}
                    </span>
                  </div>

                  <span
                    aria-hidden="true"
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[var(--control-border)] font-display text-xl leading-none text-[var(--fg)] transition-colors group-hover:border-[var(--accent-rule)] group-hover:text-[var(--accent-ink)]"
                  >
                    {isOpen ? "-" : "+"}
                  </span>
                </button>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="grid grid-cols-1 gap-10 pb-12 pt-4 lg:grid-cols-12 lg:gap-14 lg:pb-14 lg:pl-[4.5rem]">
                      <div className="space-y-6 lg:col-span-6">
                        <p className="max-w-[46ch] text-base leading-relaxed text-[var(--fg)] sm:text-lg">
                          {item.summary}
                        </p>

                        <div className="border-t border-[var(--hairline)] pt-5">
                          <p className="folio-meta mb-2 text-[var(--accent-ink)]">
                            Production Proof
                          </p>
                          <p className="max-w-[46ch] text-sm leading-relaxed text-[var(--fg-muted)] sm:text-base">
                            {item.evidence}
                          </p>
                        </div>

                        <p className="pt-2 text-xs uppercase tracking-wider leading-relaxed text-[var(--fg-muted)]">
                          {item.stack.join("  /  ")}
                        </p>
                      </div>

                      <div className="lg:col-span-5 lg:col-start-8">
                        <FolioFrame
                          plateNumber={`Discipline ${item.roman}`}
                          caption={item.plateLabel}
                          innerClassName="bg-[var(--bg-elevated)] p-6 sm:p-7"
                        >
                          <p className="folio-meta mb-4 text-[var(--accent-ink)]">
                            Core Deliverables
                          </p>
                          <ul className="space-y-3 text-sm text-[var(--fg)]">
                            {item.deliverables.map((deliverable) => (
                              <li
                                key={deliverable}
                                className="flex items-start gap-3 border-b border-[var(--hairline)] pb-3 last:border-b-0 last:pb-0"
                              >
                                <span
                                  aria-hidden="true"
                                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-[var(--accent-rule)]"
                                />
                                <span>{deliverable}</span>
                              </li>
                            ))}
                          </ul>
                        </FolioFrame>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
