"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { FolioFrame } from "@/components/portfolio/FolioFrame";

type Certificate = {
  id: string;
  name: string;
  issuer: string | null;
  path: string;
  download_url: string | null;
  file_type: string | null;
  desc: string | null;
  issued_date: string | null;
  category: {
    id: string;
    name: string;
  } | null;
};

type Category = {
  id: string;
  name: string;
};

function formatDate(dateString: string | null): string {
  if (!dateString) return "Date unrecorded";
  const parsed = new Date(dateString);
  if (Number.isNaN(parsed.getTime())) return dateString;
  return parsed.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function CertificatesFilter({
  certificates,
  categories,
}: {
  certificates: Certificate[];
  categories: Category[];
}) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [query, setQuery] = useState<string>("");

  const filteredCertificates = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return certificates.filter((cert) => {
      const matchesCategory =
        selectedCategory === "all" || cert.category?.id === selectedCategory;
      const matchesQuery =
        normalizedQuery.length === 0 ||
        cert.name.toLowerCase().includes(normalizedQuery) ||
        (cert.issuer ?? "").toLowerCase().includes(normalizedQuery) ||
        (cert.category?.name ?? "").toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesQuery;
    });
  }, [certificates, selectedCategory, query]);

  const hasActiveFilter = selectedCategory !== "all" || query.trim().length > 0;

  return (
    <div className="space-y-10">
      {/* Controls bar: search + category tabs */}
      <div className="space-y-6 border-b border-[var(--hairline)] pb-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="folio-meta text-[var(--accent-ink)]">Database Repository</p>
            <h2 className="folio-h2 mt-1 text-[var(--fg)]">
              Documented Certificates ({filteredCertificates.length})
            </h2>
          </div>

          <div className="w-full md:max-w-sm">
            <label htmlFor="certificate-search" className="sr-only">
              Search certificates by title or issuer
            </label>
            <input
              id="certificate-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Filter by title or issuer..."
              className="folio-focus min-h-[44px] w-full border border-[var(--control-border)] bg-[#1D1B18] px-4 text-sm text-[var(--fg)] placeholder:text-[var(--fg-muted)]"
            />
          </div>
        </div>

        <div
          role="group"
          aria-label="Filter certificates by category"
          className="flex flex-wrap gap-2"
        >
          <button
            type="button"
            aria-pressed={selectedCategory === "all"}
            onClick={() => setSelectedCategory("all")}
            className={`folio-focus inline-flex min-h-[44px] items-center gap-2 border px-4 text-sm font-medium transition-colors ${
              selectedCategory === "all"
                ? "border-[var(--accent-rule)] bg-[var(--accent-fill)] text-[var(--accent-on-fill)]"
                : "border-[var(--control-border)] text-[var(--fg)] hover:border-[var(--accent-rule)] hover:text-[var(--accent-ink)]"
            }`}
          >
            <span>All</span>
            <span className="text-xs opacity-80">({certificates.length})</span>
          </button>

          {categories.map((category) => {
            const count = certificates.filter(
              (cert) => cert.category?.id === category.id
            ).length;
            const active = selectedCategory === category.id;

            return (
              <button
                key={category.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedCategory(category.id)}
                className={`folio-focus inline-flex min-h-[44px] items-center gap-2 border px-4 text-sm font-medium transition-colors ${
                  active
                    ? "border-[var(--accent-rule)] bg-[var(--accent-fill)] text-[var(--accent-on-fill)]"
                    : "border-[var(--control-border)] text-[var(--fg)] hover:border-[var(--accent-rule)] hover:text-[var(--accent-ink)]"
                }`}
              >
                <span>{category.name}</span>
                <span className="text-xs opacity-80">({count})</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Empty state or archive grid */}
      {filteredCertificates.length === 0 ? (
        <div className="border border-[var(--hairline)] bg-[var(--bg-elevated)] p-10 text-center">
          <p className="folio-meta text-[var(--accent-ink)]">No Matching Records</p>
          <h3 className="folio-h3 mt-2 text-[var(--fg)]">
            {certificates.length === 0
              ? "No certificates are stored in the repository yet."
              : "No certificates match the current filter."}
          </h3>
          <p className="mx-auto mt-2 max-w-md text-sm text-[var(--fg-muted)]">
            {hasActiveFilter
              ? "Clear the search query or switch back to all categories to view available records."
              : "Official verification links remain accessible in the registry section above."}
          </p>
          {hasActiveFilter && (
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("all");
                setQuery("");
              }}
              className="folio-focus mt-6 inline-flex min-h-[44px] items-center border border-[var(--accent-rule)] px-5 text-sm font-medium text-[var(--accent-ink)] hover:bg-[var(--accent-fill)] hover:text-[var(--accent-on-fill)]"
            >
              Reset filters
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
          {filteredCertificates.map((cert, idx) => {
            const isPdf = cert.file_type === "pdf";

            return (
              <article
                key={cert.id}
                className="flex flex-col justify-between border border-[var(--hairline)] bg-[var(--bg-elevated)] p-5"
              >
                <div className="space-y-4">
                  <FolioFrame
                    plateNumber={`Rec. ${String(idx + 1).padStart(2, "0")}`}
                    caption={cert.category?.name ?? (isPdf ? "PDF Document" : "Image Record")}
                    innerClassName="overflow-hidden bg-[#141311]"
                  >
                    {isPdf ? (
                      <div className="flex aspect-[4/3] w-full flex-col justify-between p-5">
                        <div className="flex items-center justify-between gap-2 border-b border-[var(--hairline)] pb-3">
                          <span className="folio-meta text-[var(--accent-ink)]">PDF Folio</span>
                          <span className="folio-meta">{formatDate(cert.issued_date)}</span>
                        </div>
                        <p className="font-display text-2xl leading-snug text-[var(--fg)] line-clamp-3">
                          {cert.name}
                        </p>
                        <p className="text-xs text-[var(--fg-muted)]">
                          Open detail plate to inspect full document
                        </p>
                      </div>
                    ) : (
                      <div className="relative aspect-[4/3] w-full">
                        <Image
                          src={cert.path}
                          alt={cert.name}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 30vw"
                          className="object-cover"
                        />
                      </div>
                    )}
                  </FolioFrame>

                  <div className="space-y-1.5">
                    <h3 className="folio-h3 text-[var(--fg)]">{cert.name}</h3>
                    {cert.issuer && (
                      <p className="text-sm font-medium text-[var(--accent-ink)]">
                        {cert.issuer}
                      </p>
                    )}
                    {cert.desc && (
                      <p className="text-sm leading-relaxed text-[var(--fg-muted)] line-clamp-2">
                        {cert.desc}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between gap-3 border-t border-[var(--hairline)] pt-4">
                  <span className="text-xs text-[var(--fg-muted)]">
                    {formatDate(cert.issued_date)}
                  </span>
                  <Link
                    href={`/certificates/${cert.id}`}
                    className="folio-focus inline-flex min-h-[44px] items-center border border-[var(--control-border)] px-4 text-sm font-medium text-[var(--fg)] transition-colors hover:border-[var(--accent-rule)] hover:text-[var(--accent-ink)]"
                  >
                    Inspect Record
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
