"use client";

import { useState } from "react";
import Link from "next/link";
import { PROFILE } from "@/data/portfolio";

export default function Footer() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <footer id="contact" data-tone="obsidian" className="border-t border-[var(--hairline)]">
      <div className="folio-container py-24 md:py-36">
        <div className="folio-rule mb-20 md:mb-24" aria-hidden="true" />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="folio-meta mb-5 text-[var(--accent-ink)]">Colophon / Correspondence</p>
            <h2 className="folio-giant text-[var(--fg)]">
              Begin a <span className="italic text-[var(--accent-ink)]">conversation.</span>
            </h2>
          </div>

          <div className="space-y-7 lg:col-span-5 lg:pl-8">
            <p className="max-w-[38ch] text-base leading-relaxed text-[var(--fg-muted)]">
              Open for full-time engineering roles, long-term SaaS maintenance contracts, and collaborative technical builds.
            </p>

            <div className="space-y-4">
              <a
                href={`mailto:${PROFILE.email}`}
                className="folio-focus folio-link inline-flex min-h-[44px] items-center font-display text-2xl text-[var(--fg)] sm:text-3xl"
              >
                {PROFILE.email}
              </a>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="folio-focus inline-flex min-h-[44px] items-center border border-[var(--control-border)] px-5 text-sm font-medium text-[var(--fg)] transition-colors hover:border-[var(--accent-rule)] hover:text-[var(--accent-ink)]"
                >
                  {copied ? "Email address copied" : "Copy email address"}
                </button>
                <a
                  href={PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="folio-focus inline-flex min-h-[44px] items-center border border-[var(--accent-rule)] bg-[var(--accent-fill)] px-5 text-sm font-semibold text-[var(--accent-on-fill)] transition-opacity hover:opacity-90"
                >
                  Message on WhatsApp
                </a>
              </div>
              <p className="sr-only" aria-live="polite">
                {copied ? "baratrahjaga@gmail.com copied to clipboard." : ""}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-24 grid grid-cols-1 gap-10 border-t border-[var(--hairline)] pt-10 text-sm sm:grid-cols-2 lg:grid-cols-12">
          <div className="space-y-2 lg:col-span-4">
            <p className="folio-meta">Navigation</p>
            <ul className="flex flex-wrap gap-x-5 gap-y-1 pt-1">
              <li>
                <Link href="/#profile" className="folio-focus folio-link inline-flex min-h-[44px] items-center text-[var(--fg)]">
                  Profile
                </Link>
              </li>
              <li>
                <Link href="/#craft" className="folio-focus folio-link inline-flex min-h-[44px] items-center text-[var(--fg)]">
                  Craft
                </Link>
              </li>
              <li>
                <Link href="/#works" className="folio-focus folio-link inline-flex min-h-[44px] items-center text-[var(--fg)]">
                  Works
                </Link>
              </li>
              <li>
                <Link href="/#chronicle" className="folio-focus folio-link inline-flex min-h-[44px] items-center text-[var(--fg)]">
                  Chronicle
                </Link>
              </li>
              <li>
                <Link href="/certificates" className="folio-focus folio-link inline-flex min-h-[44px] items-center text-[var(--fg)]">
                  Certificates
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-2 lg:col-span-4">
            <p className="folio-meta">External Records</p>
            <ul className="flex flex-wrap gap-x-5 gap-y-1 pt-1">
              <li>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="folio-focus folio-link inline-flex min-h-[44px] items-center text-[var(--fg)]"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="folio-focus folio-link inline-flex min-h-[44px] items-center text-[var(--fg)]"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="folio-focus folio-link inline-flex min-h-[44px] items-center text-[var(--fg)]"
                >
                  Instagram
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-1.5 text-[var(--fg-muted)] lg:col-span-4 lg:text-right">
            <p className="text-[var(--fg)]">{PROFILE.fullName}</p>
            <p>{PROFILE.location}</p>
            <p className="pt-1 text-xs">{PROFILE.phoneDisplay} / 2026 Folio Edition</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
