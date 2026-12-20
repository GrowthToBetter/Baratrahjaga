import Image from "next/image";
import { PROFILE, SKILL_GROUPS } from "@/data/portfolio";
import { FolioFrame } from "./FolioFrame";

export type FieldPhoto = {
  path: string;
  desc?: string;
};

export function ProfileSection({ fieldPhotos }: { fieldPhotos: FieldPhoto[] }) {
  return (
    <section
      id="profile"
      data-tone="obsidian"
      className="scroll-mt-[var(--folio-nav-h)] border-b border-[var(--hairline)] py-24 md:py-36 lg:py-44"
    >
      <div className="folio-container">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-16">
          {/* Sticky Renaissance-framed portrait plate */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-[calc(var(--folio-nav-h)+3rem)]">
              <FolioFrame
                plateNumber="Plate I"
                caption="Jean Richnerd Rantabaratrahjaga, Malang"
                innerClassName="overflow-hidden bg-[#1D1B18]"
              >
                <div className="relative aspect-[3/4] w-full">
                  <Image
                    src={PROFILE.portraitPath}
                    alt="Portrait of Jean Richnerd Rantabaratrahjaga in Malang"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 38vw"
                    className="object-cover object-center"
                  />
                </div>
              </FolioFrame>
            </div>
          </div>

          {/* Airy editorial narrative and biographical ledger */}
          <div className="space-y-16 lg:col-span-6 lg:col-start-7">
            <header className="space-y-5">
              <p className="folio-meta text-[var(--accent-ink)]">I / Profile</p>
              <h2 className="folio-display text-[var(--fg)]">
                Where backend systems meet the screen.
              </h2>
            </header>

            <p className="max-w-[48ch] text-lg leading-relaxed text-[var(--fg)] sm:text-xl sm:leading-relaxed">
              {PROFILE.aboutStatement}
            </p>

            {/* Hairline-divided biographical ledger */}
            <dl className="border-t border-[var(--hairline)]">
              {PROFILE.aboutLedger.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-1 gap-1.5 border-b border-[var(--hairline)] py-5 sm:grid-cols-12 sm:gap-4"
                >
                  <dt className="folio-meta sm:col-span-4">{row.label}</dt>
                  <dd className="text-sm leading-relaxed text-[var(--fg)] sm:col-span-8 sm:text-base">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Technical capabilities matrix */}
            <div className="space-y-6 pt-4">
              <h3 className="folio-meta text-[var(--accent-ink)]">Core Stack</h3>
              <div className="border-t border-[var(--hairline)]">
                {SKILL_GROUPS.map((group) => (
                  <div
                    key={group.label}
                    className="space-y-2 border-b border-[var(--hairline)] py-5"
                  >
                    <p className="font-display text-xl text-[var(--fg)]">{group.label}</p>
                    <p className="text-sm leading-relaxed text-[var(--fg-muted)]">
                      {group.items.join(" / ")}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Real community and competition field notes from Prisma */}
            {fieldPhotos.length > 0 && (
              <div className="space-y-6 pt-6">
                <h3 className="folio-meta text-[var(--accent-ink)]">Field Notes</h3>
                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                  {fieldPhotos.slice(0, 2).map((photo, index) => (
                    <FolioFrame
                      key={photo.path}
                      plateNumber={`Fig. ${index + 1}`}
                      caption={photo.desc || "Community and competition documentation"}
                      innerClassName="overflow-hidden bg-[#1D1B18]"
                    >
                      <div className="relative aspect-[4/3] w-full">
                        <Image
                          src={photo.path}
                          alt={photo.desc || "Field documentation photo"}
                          fill
                          sizes="(max-width: 640px) 100vw, 24vw"
                          className="object-cover"
                        />
                      </div>
                    </FolioFrame>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
