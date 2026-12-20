"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PROFILE } from "@/data/portfolio";

const NAV_ITEMS = [
  { roman: "I", label: "Profile", href: "/#profile", sectionId: "profile" },
  { roman: "II", label: "Craft", href: "/#craft", sectionId: "craft" },
  { roman: "III", label: "Works", href: "/#works", sectionId: "works" },
  { roman: "IV", label: "Chronicle", href: "/#chronicle", sectionId: "chronicle" },
  { roman: "V", label: "Certificates", href: "/certificates", sectionId: "certificates" },
] as const;

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [activeSection, setActiveSection] = useState<string>(
    pathname.startsWith("/certificates") ? "certificates" : ""
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isHome) {
      setActiveSection(pathname.startsWith("/certificates") ? "certificates" : "");
      return;
    }

    const sectionIds = ["profile", "craft", "works", "chronicle"];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const handleTopReset = () => {
      if (window.scrollY < 180) {
        setActiveSection("");
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 180) {
          setActiveSection("");
          return;
        }
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.05, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    window.addEventListener("scroll", handleTopReset, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleTopReset);
    };
  }, [isHome, pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-[#141311] focus:px-4 focus:py-3 focus:text-sm focus:text-[#F4F0E8] focus:outline-2 focus:outline-[#D4AF6A]"
      >
        Skip to main content
      </a>

      <header
        data-tone="parchment"
        className="sticky top-0 z-50 h-[var(--folio-nav-h)] border-b border-[var(--hairline)] bg-[#F4F0E8]/95 backdrop-blur-sm"
      >
        <div className="folio-container flex h-full items-center justify-between gap-4">
          <Link
            href="/"
            className="folio-focus inline-flex min-h-[44px] items-center gap-3 pr-2"
            aria-label={`${PROFILE.fullName}, return to top`}
          >
            <span className="inline-flex h-8 w-8 items-center justify-center border border-[var(--accent-rule)] font-display text-sm font-semibold tracking-wider text-[var(--accent-ink)]">
              {PROFILE.monogram}
            </span>
            <span className="font-display text-xl font-semibold tracking-tight text-[var(--fg)]">
              {PROFILE.shortName}
            </span>
          </Link>

          <nav aria-label="Primary navigation" className="hidden lg:flex lg:items-center lg:gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/certificates"
                  ? pathname.startsWith("/certificates")
                  : isHome && activeSection === item.sectionId;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className="folio-focus relative inline-flex min-h-[44px] items-center gap-2 px-3.5 text-sm font-medium text-[var(--fg)] transition-colors hover:text-[var(--accent-ink)]"
                >
                  <span className="font-display italic text-xs text-[var(--accent-ink)]">
                    {item.roman}
                  </span>
                  <span>{item.label}</span>
                  {isActive && (
                    <>
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute left-1 top-1.5 h-2 w-2 border-l border-t border-[var(--accent-rule)]"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute bottom-1.5 right-1 h-2 w-2 border-b border-r border-[var(--accent-rule)]"
                      />
                    </>
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={isHome ? "#contact" : "/#contact"}
              className="folio-focus hidden min-h-[44px] items-center border border-[var(--control-border)] px-4 text-sm font-medium text-[var(--fg)] transition-colors hover:border-[var(--accent-rule)] hover:bg-[#141311] hover:text-[#F4F0E8] sm:inline-flex"
            >
              Contact
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="mobile-folio-menu"
              className="folio-focus inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-[var(--control-border)] px-3.5 text-sm font-medium text-[var(--fg)] transition-colors hover:border-[var(--accent-rule)] lg:hidden"
            >
              Menu
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div
          id="mobile-folio-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          data-tone="obsidian"
          className="fixed inset-0 z-[60] flex min-h-[100dvh] flex-col justify-between bg-[#141311] text-[#F4F0E8]"
        >
          <div className="folio-container flex h-[var(--folio-nav-h)] items-center justify-between border-b border-[var(--hairline)]">
            <span className="font-display text-xl font-semibold tracking-tight">
              {PROFILE.shortName}
            </span>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={() => setMenuOpen(false)}
              className="folio-focus inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-[var(--control-border)] px-4 text-sm font-medium text-[#F4F0E8] hover:border-[#D4AF6A] hover:text-[#D4AF6A]"
            >
              Close
            </button>
          </div>

          <nav aria-label="Mobile navigation" className="folio-container flex flex-col gap-2 py-8">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="folio-focus flex min-h-[56px] items-baseline gap-4 border-b border-[var(--hairline)] py-3 font-display text-3xl text-[#F4F0E8] transition-colors hover:text-[#D4AF6A]"
              >
                <span className="w-8 italic text-lg text-[#D4AF6A]">{item.roman}</span>
                <span>{item.label}</span>
              </Link>
            ))}
            <a
              href="/#contact"
              onClick={() => setMenuOpen(false)}
              className="folio-focus flex min-h-[56px] items-baseline gap-4 border-b border-[var(--hairline)] py-3 font-display text-3xl text-[#D4AF6A]"
            >
              <span className="w-8 italic text-lg">VI</span>
              <span>Contact</span>
            </a>
          </nav>

          <div className="folio-container border-t border-[var(--hairline)] py-6 text-sm text-[var(--fg-muted)]">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-5">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="folio-focus folio-link min-h-[44px] inline-flex items-center text-[#F4F0E8]"
                >
                  GitHub
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="folio-focus folio-link min-h-[44px] inline-flex items-center text-[#F4F0E8]"
                >
                  LinkedIn
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="folio-focus folio-link min-h-[44px] inline-flex items-center text-[#D4AF6A]"
                >
                  {PROFILE.email}
                </a>
              </div>
              <span>{PROFILE.locationShort}</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
