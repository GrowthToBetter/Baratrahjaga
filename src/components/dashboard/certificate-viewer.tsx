"use client";

import { useState } from "react";
import Image from "next/image";

interface CertificateViewerProps {
  isPdf: boolean;
  viewUrl: string;
  downloadUrl: string;
  certificateName: string;
  certificatePath: string;
}

export function CertificateViewer({
  isPdf,
  viewUrl,
  downloadUrl,
  certificateName,
  certificatePath,
}: CertificateViewerProps) {
  const [viewerError, setViewerError] = useState(false);

  if (viewerError) {
    return (
      <div className="flex min-h-[320px] flex-col items-center justify-center gap-4 p-8 text-center">
        <p className="folio-meta text-[var(--accent-ink)]">Preview Unavailable</p>
        <p className="max-w-md text-sm text-[var(--fg-muted)]">
          Inline document rendering could not load in this browser. Open or download the original certificate file directly.
        </p>
        <a
          href={downloadUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="folio-focus inline-flex min-h-[44px] items-center border border-[var(--accent-rule)] bg-[var(--accent-fill)] px-5 text-sm font-semibold text-[var(--accent-on-fill)]"
        >
          Open Original File
        </a>
      </div>
    );
  }

  return isPdf ? (
    <div className="relative h-[70vh] min-h-[460px] w-full bg-[#141311]">
      <iframe
        src={`${viewUrl}#toolbar=0&navpanes=0`}
        className="h-full w-full border-0"
        title={certificateName}
        allow="fullscreen"
        onError={() => setViewerError(true)}
      />
    </div>
  ) : (
    <div className="relative aspect-[4/3] w-full bg-[#141311]">
      <Image
        src={certificatePath}
        alt={certificateName}
        fill
        sizes="(max-width: 1024px) 100vw, 85vw"
        className="object-contain"
        onError={() => setViewerError(true)}
      />
    </div>
  );
}
