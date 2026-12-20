import { getCategories } from "@/utils/categories";
import { getCertificates } from "@/utils/certificates";
import { CertificatesFilter } from "@/components/dashboard/certificate-filter";
import { PRIMARY_CREDENTIALS } from "@/data/portfolio";

export const revalidate = 300;

export const metadata = {
  title: "Certificates Archive",
  description:
    "Verified certifications, intellectual property registration, and competition credentials for Jean Richnerd Rantabaratrahjaga.",
};

export default async function CertificatesPage() {
  const [certificates, categories] = await Promise.all([
    getCertificates(),
    getCategories(),
  ]);

  return (
    <>
      <section
        data-tone="parchment"
        className="border-b border-[var(--hairline)] py-20 md:py-28"
      >
        <div className="folio-container space-y-14">
          <header className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="space-y-3 lg:col-span-7">
              <p className="folio-meta text-[var(--accent-ink)]">V / Archive</p>
              <h1 className="folio-display text-[var(--fg)]">
                Certificates & Official Records
              </h1>
            </div>
            <p className="max-w-[44ch] text-base leading-relaxed text-[var(--fg-muted)] lg:col-span-5 lg:justify-self-end lg:text-right">
              National competency credentials, HKI copyright registration, competition honors, and technical course certificates.
            </p>
          </header>

          {/* Primary Official Verification Links */}
          <div className="space-y-4 border-t border-[var(--hairline)] pt-8">
            <p className="folio-meta text-[var(--accent-ink)]">
              Direct Registry & Official Verification
            </p>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {PRIMARY_CREDENTIALS.map((cred) => (
                <a
                  key={cred.title}
                  href={cred.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="folio-focus group flex min-h-[88px] flex-col justify-between border border-[var(--hairline)] bg-[var(--bg-elevated)] p-5 transition-colors hover:border-[var(--accent-rule)]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="folio-meta text-[var(--accent-ink)]">
                      {cred.year} / {cred.credentialType}
                    </span>
                    <span aria-hidden="true" className="text-[var(--accent-ink)]">
                      ↗
                    </span>
                  </div>
                  <div className="mt-3">
                    <p className="font-display text-xl text-[var(--fg)] group-hover:text-[var(--accent-ink)]">
                      {cred.title}
                    </p>
                    <p className="mt-0.5 text-sm text-[var(--fg-muted)]">{cred.issuer}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section data-tone="obsidian" className="py-20 md:py-28">
        <div className="folio-container">
          <CertificatesFilter certificates={certificates} categories={categories} />
        </div>
      </section>
    </>
  );
}
