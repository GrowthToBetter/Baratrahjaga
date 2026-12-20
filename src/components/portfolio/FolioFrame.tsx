import type { ReactNode } from "react";

interface FolioFrameProps {
  children: ReactNode;
  caption?: string;
  plateNumber?: string;
  className?: string;
  innerClassName?: string;
}

export function FolioFrame({
  children,
  caption,
  plateNumber,
  className = "",
  innerClassName = "",
}: FolioFrameProps) {
  return (
    <figure className={`folio-plate ${className}`}>
      <span aria-hidden="true" className="folio-corner folio-corner-tl" />
      <span aria-hidden="true" className="folio-corner folio-corner-tr" />
      <span aria-hidden="true" className="folio-corner folio-corner-bl" />
      <span aria-hidden="true" className="folio-corner folio-corner-br" />
      <div className={`folio-plate-inner ${innerClassName}`}>{children}</div>
      {(plateNumber || caption) && (
        <figcaption className="mt-2.5 flex items-baseline justify-between gap-4 px-0.5 text-xs tracking-wide text-[var(--fg-muted)]">
          {plateNumber && (
            <span className="font-display italic text-sm text-[var(--accent-ink)] shrink-0">
              {plateNumber}
            </span>
          )}
          {caption && <span className="text-right leading-snug">{caption}</span>}
        </figcaption>
      )}
    </figure>
  );
}
