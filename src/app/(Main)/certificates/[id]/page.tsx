import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";
import { CertificateViewer } from "@/components/dashboard/certificate-viewer";
import { FolioFrame } from "@/components/portfolio/FolioFrame";

async function getCertificate(id: string) {
  try {
    return await prisma.certificate.findUnique({
      where: { id },
      include: { category: true },
    });
  } catch (error) {
    console.error("Error fetching certificate:", error);
    return null;
  }
}

function formatDate(dateString: string | null): string {
  if (!dateString) return "Not specified";
  const parsed = new Date(dateString);
  if (Number.isNaN(parsed.getTime())) return dateString;
  return parsed.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function CertificateDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const certificate = await getCertificate(id);

  if (!certificate) {
    notFound();
  }

  const isPdf = certificate.file_type === "pdf";
  const viewUrl = certificate.path;
  const downloadUrl = certificate.download_url || certificate.path;

  return (
    <>
      <section
        data-tone="parchment"
        className="border-b border-[var(--hairline)] py-12 md:py-16"
      >
        <div className="folio-container space-y-8">
          <Link
            href="/certificates"
            className="folio-focus folio-link inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[var(--accent-ink)]"
          >
            <span aria-hidden="true">←</span>
            <span>Return to Certificates Archive</span>
          </Link>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="space-y-3 lg:col-span-8">
              {certificate.category && (
                <p className="folio-meta text-[var(--accent-ink)]">
                  {certificate.category.name}
                </p>
              )}
              <h1 className="folio-display text-[var(--fg)]">{certificate.name}</h1>
              {certificate.issuer && (
                <p className="text-lg text-[var(--fg-muted)]">{certificate.issuer}</p>
              )}
            </div>

            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              <a
                href={viewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="folio-focus inline-flex min-h-[44px] items-center border border-[var(--accent-rule)] bg-[var(--accent-fill)] px-5 text-sm font-semibold text-[var(--accent-on-fill)] transition-opacity hover:opacity-90"
              >
                Open Original
              </a>
              <a
                href={downloadUrl}
                download
                className="folio-focus inline-flex min-h-[44px] items-center border border-[var(--control-border)] px-5 text-sm font-medium text-[var(--fg)] transition-colors hover:border-[var(--accent-rule)] hover:text-[var(--accent-ink)]"
              >
                Download File
              </a>
            </div>
          </div>

          <dl className="grid grid-cols-1 gap-4 border-t border-[var(--hairline)] pt-6 sm:grid-cols-3">
            <div>
              <dt className="folio-meta">Issued Date</dt>
              <dd className="mt-1 text-sm text-[var(--fg)]">
                {formatDate(certificate.issued_date)}
              </dd>
            </div>
            <div>
              <dt className="folio-meta">Issuing Body</dt>
              <dd className="mt-1 text-sm text-[var(--fg)]">
                {certificate.issuer || "Not specified"}
              </dd>
            </div>
            <div>
              <dt className="folio-meta">Format</dt>
              <dd className="mt-1 text-sm uppercase text-[var(--fg)]">
                {isPdf ? "PDF Document" : "Image Record"}
              </dd>
            </div>
          </dl>

          {certificate.desc && (
            <div className="max-w-3xl border-t border-[var(--hairline)] pt-5">
              <p className="folio-meta mb-1.5 text-[var(--accent-ink)]">Notes</p>
              <p className="text-base leading-relaxed text-[var(--fg-muted)]">
                {certificate.desc}
              </p>
            </div>
          )}
        </div>
      </section>

      <section data-tone="obsidian" className="py-12 md:py-16">
        <div className="folio-container">
          <FolioFrame
            plateNumber="Document Plate"
            caption={certificate.name}
            innerClassName="bg-[#1D1B18] p-2 sm:p-4"
          >
            <CertificateViewer
              isPdf={isPdf}
              viewUrl={viewUrl}
              downloadUrl={downloadUrl}
              certificateName={certificate.name}
              certificatePath={certificate.path}
            />
          </FolioFrame>
        </div>
      </section>
    </>
  );
}
