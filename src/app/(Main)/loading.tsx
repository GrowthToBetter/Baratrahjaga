export default function MainLoading() {
  return (
    <div
      data-tone="parchment"
      role="status"
      aria-live="polite"
      className="flex min-h-[60vh] items-center justify-center py-20"
    >
      <div className="folio-plate max-w-md bg-[var(--bg-elevated)] text-center">
        <span aria-hidden="true" className="folio-corner folio-corner-tl" />
        <span aria-hidden="true" className="folio-corner folio-corner-tr" />
        <span aria-hidden="true" className="folio-corner folio-corner-bl" />
        <span aria-hidden="true" className="folio-corner folio-corner-br" />
        <div className="folio-plate-inner px-8 py-6">
          <p className="folio-meta text-[var(--accent-ink)]">Loading Folio</p>
          <p className="mt-2 font-display text-2xl text-[var(--fg)]">
            Retrieving portfolio records...
          </p>
        </div>
      </div>
    </div>
  );
}
