"use client";

import { useEffect, useState } from "react";
import { PROFILE } from "@/data/portfolio";

const DISCIPLINES = PROFILE.heroDisciplines;

export function HeroSection() {
  const [wordIndex, setWordIndex] = useState(0);
  const [displayed, setDisplayed] = useState<string>(DISCIPLINES[0]);
  const [phase, setPhase] = useState<"hold" | "deleting" | "typing">("hold");

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const targetWord = DISCIPLINES[wordIndex];
    let timerId: number;

    if (phase === "hold") {
      timerId = window.setTimeout(() => {
        setPhase("deleting");
      }, 2800);
    } else if (phase === "deleting") {
      if (displayed.length > 0) {
        timerId = window.setTimeout(() => {
          setDisplayed(displayed.slice(0, -1));
        }, 48);
      } else {
        setWordIndex((prev) => (prev + 1) % DISCIPLINES.length);
        setPhase("typing");
      }
    } else {
      if (displayed.length < targetWord.length) {
        timerId = window.setTimeout(() => {
          setDisplayed(targetWord.slice(0, displayed.length + 1));
        }, 78);
      } else {
        setPhase("hold");
      }
    }

    return () => window.clearTimeout(timerId);
  }, [displayed, phase, wordIndex]);

  return (
    <section
      id="top"
      data-tone="parchment"
      className="relative border-b border-[var(--hairline)]"
    >
      <div className="folio-container flex flex-col justify-between py-12 sm:py-16 lg:min-h-[calc(100svh-var(--folio-nav-h))] lg:py-20">
        {/* Top masthead ledger */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--hairline)] pb-5">
          <p className="folio-meta">{PROFILE.fullName}</p>
          <p className="folio-meta">
            {PROFILE.locationShort} <span aria-hidden="true">/</span> MMXXVI
          </p>
        </div>

        {/* Centerpiece split editorial typography with open canvas */}
        <div className="my-auto py-16 sm:py-24 lg:py-28">
          <div className="min-h-[1.05em]">
            <p
              aria-live="off"
              className="folio-giant inline-flex items-baseline text-[var(--fg)]"
            >
              <span>{displayed}</span>
              <span
                aria-hidden="true"
                className="ml-1 inline-block h-[0.78em] w-[2px] translate-y-[0.06em] bg-[var(--accent-rule)]"
              />
            </p>
          </div>

          <h1 className="folio-giant mt-2 text-right italic text-[var(--fg)] sm:mt-4">
            <span className="sr-only">
              {PROFILE.fullName}, Full-Stack, DevOps and AI{" "}
            </span>
            Developer
          </h1>
        </div>

        {/* Quiet, airy footer row */}
        <div className="space-y-8">
          <div className="folio-rule" aria-hidden="true" />

          <div className="grid grid-cols-1 gap-8 pt-2 lg:grid-cols-12 lg:items-end">
            <p className="max-w-[36ch] text-base leading-relaxed text-[var(--fg)] sm:text-lg lg:col-span-6">
              Building production web applications with Next.js, TypeScript, Laravel, and Docker for commercial SaaS and public institutions.
            </p>

            <div className="flex flex-col items-start gap-3 lg:col-span-5 lg:col-start-8 lg:items-end">
              <a
                href="#works"
                className="folio-focus inline-flex min-h-[44px] items-center border border-[var(--accent-rule)] bg-[var(--accent-fill)] px-6 text-sm font-semibold text-[var(--accent-on-fill)] transition-opacity hover:opacity-90"
              >
                Inspect Selected Works
              </a>
              <p className="text-sm text-[var(--fg-muted)] lg:text-right">
                {PROFILE.availability}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
