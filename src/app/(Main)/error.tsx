"use client";

export default function MainError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div
      data-tone="parchment"
      role="alert"
      className="flex min-h-[60vh] items-center justify-center py-20"
    >
      <div className="folio-plate max-w-lg bg-[var(--bg-elevated)]">
        <span aria-hidden="true" className="folio-corner folio-corner-tl" />
        <span aria-hidden="true" className="folio-corner folio-corner-tr" />
        <span aria-hidden="true" className="folio-corner folio-corner-bl" />
        <span aria-hidden="true" className="folio-corner folio-corner-br" />
        <div className="folio-plate-inner space-y-4 p-8">
          <p className="folio-meta text-[var(--accent-ink)]">Display Error</p>
          <h1 className="folio-h2 text-[var(--fg)]">Could not load this page.</h1>
          <p className="text-sm leading-relaxed text-[var(--fg-muted)]">
            A connection or rendering issue interrupted the request. Try reloading the section.
          </p>
          <button
            type="button"
            onClick={reset}
            className="folio-focus inline-flex min-h-[44px] items-center border border-[var(--accent-rule)] bg-[var(--accent-fill)] px-5 text-sm font-semibold text-[var(--accent-on-fill)]"
          >
            Reload page
          </button>
        </div>
      </div>
    </div>
  );
}
