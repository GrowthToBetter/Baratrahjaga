import { prisma } from "@/lib/prisma";
import { CURATED_WORKS } from "@/data/portfolio";
import { HeroSection } from "@/components/portfolio/HeroSection";
import { ProfileSection, type FieldPhoto } from "@/components/portfolio/ProfileSection";
import { CraftSection } from "@/components/portfolio/CraftSection";
import { WorksSection, type DbProjectItem } from "@/components/portfolio/WorksSection";
import { ChronicleSection } from "@/components/portfolio/ChronicleSection";

export const revalidate = 300;

export default async function HomePage() {
  let dbProjects: DbProjectItem[] = [];
  let fieldPhotos: FieldPhoto[] = [];
  let certificateCount = 0;
  let dbNotice: string | null = null;

  try {
    const [projects, carousel, certCount] = await Promise.all([
      prisma.project.findMany({ orderBy: { name: "asc" } }),
      prisma.carousel.findMany(),
      prisma.certificate.count(),
    ]);

    dbProjects = projects.map((item) => ({
      id: item.id,
      name: item.name,
      description: item.description ?? undefined,
      cover: item.cover ?? undefined,
      url: item.url ?? undefined,
    }));

    fieldPhotos = carousel.map((item) => ({
      path: item.path,
      desc: item.desc ?? undefined,
    }));

    certificateCount = certCount;
  } catch (error) {
    console.error("Failed to fetch live portfolio records:", error);
    dbNotice =
      "Live database archive is temporarily unavailable. Flagship portfolio records remain displayed below.";
  }

  // Enrich curated flagship works with verified screenshots from the database when available
  const matchedDbIds = new Set<string>();
  const enrichedCurated = CURATED_WORKS.map((work) => {
    if (!work.dbMatchName) return work;
    const match = dbProjects.find(
      (p) => p.name.trim().toLowerCase() === work.dbMatchName?.trim().toLowerCase()
    );
    if (match) {
      matchedDbIds.add(match.id);
      return {
        ...work,
        cover: work.cover ?? match.cover,
        liveUrl: work.liveUrl ?? match.url,
      };
    }
    return work;
  });

  const additionalDbWorks = dbProjects.filter((project) => !matchedDbIds.has(project.id));

  return (
    <>
      <HeroSection />
      <ProfileSection fieldPhotos={fieldPhotos} />
      <CraftSection />
      <WorksSection
        curatedWorks={enrichedCurated}
        additionalDbWorks={additionalDbWorks}
        dbNotice={dbNotice}
      />
      <ChronicleSection certificateCount={certificateCount} />
    </>
  );
}
