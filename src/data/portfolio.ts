export type DisciplineItem = {
  roman: string;
  id: string;
  title: string;
  summary: string;
  evidence: string;
  stack: string[];
  plateLabel: string;
  deliverables: string[];
};

export type WorkCategory = "Commercial & SaaS" | "Institutional" | "AI & Civic";

export type CuratedWork = {
  slug: string;
  roman: string;
  name: string;
  client: string;
  role: string;
  category: WorkCategory;
  year: string;
  summary: string;
  scope: string;
  verifiedImpact: string;
  stack: string[];
  liveUrl?: string;
  cover?: string;
  dbMatchName?: string;
};

export type ExperienceItem = {
  id: string;
  yearMarker: string;
  period: string;
  role: string;
  organization: string;
  employmentType: string;
  current?: boolean;
  points: string[];
};

export type HonorItem = {
  year: string;
  title: string;
  organizer: string;
  scope: string;
};

export type PrimaryCredential = {
  year: string;
  title: string;
  issuer: string;
  credentialType: string;
  url: string;
};

export const PROFILE = {
  fullName: "Jean Richnerd Rantabaratrahjaga",
  monogram: "JR",
  shortName: "Baratrahjaga",
  location: "Malang, East Java, Indonesia",
  locationShort: "Malang, Indonesia",
  email: "baratrahjaga@gmail.com",
  phoneDisplay: "+62 812 3566 7629",
  whatsappUrl: "https://wa.me/6281235667629",
  githubUrl: "https://github.com/GrowthToBetter",
  githubHandle: "github.com/GrowthToBetter",
  linkedinUrl: "https://linkedin.com/in/baratrahjaga",
  linkedinHandle: "linkedin.com/in/baratrahjaga",
  instagramUrl: "https://www.instagram.com/baratrahjaga",
  portfolioUrl: "https://baratrahjaga.moklet.org",
  portraitPath: "/img/baratrahjaga.jpg",
  education: "SMK Telkom Malang, Software Engineering (Jul 2024 to Jun 2027)",
  currentRole: "Full-Stack Developer, DevOps Engineer & SEO Analyst at LearnIndonesianEasyWay",
  heroDisciplines: ["Full-Stack", "DevOps", "Web & AI"],
  heroLead:
    "Software engineer building production web applications across Next.js, TypeScript, NestJS, Laravel, and Docker for commercial SaaS platforms and public institutions.",
  availability: "Available for full-time engineering roles and long-term contracts",
  aboutStatement:
    "I build web systems from database schema and API contracts all the way to the interface and production server. My work spans commercial SaaS platforms, government collaborations, school-wide voting and exam systems, and AI/NLP communication workflows.",
  aboutLedger: [
    { label: "Full Name", value: "Jean Richnerd Rantabaratrahjaga" },
    { label: "Based In", value: "Malang, East Java, Indonesia" },
    { label: "Current Role", value: "Full-Stack Developer, DevOps & SEO (LearnIndonesianEasyWay)" },
    { label: "Education", value: "SMK Telkom Malang, Software Engineering (2024 to 2027)" },
  ],
} as const;

export const DISCIPLINES: DisciplineItem[] = [
  {
    roman: "I",
    id: "full-stack",
    title: "Full-Stack Web Architecture",
    summary:
      "End-to-end application engineering covering responsive UI, type-safe APIs, relational data modeling, authentication, and payment integration.",
    evidence:
      "Delivered the end-to-end architecture for LearnIndonesianEasyWay (tRPC, Prisma, PostgreSQL) and led the MAN 2 Kota Malang CBT competition platform handling 500+ concurrent test takers.",
    stack: ["Next.js", "React", "TypeScript", "Node.js", "NestJS", "Express", "tRPC", "Prisma ORM", "PostgreSQL", "Supabase"],
    plateLabel: "Architecture & Data Layer",
    deliverables: [
      "App Router frontend & server actions",
      "Type-safe REST & tRPC API contracts",
      "PostgreSQL & MySQL schema modeling",
      "Role-based auth & payment gateway flows",
    ],
  },
  {
    roman: "II",
    id: "php-platforms",
    title: "PHP, LMS & Commercial Platforms",
    summary:
      "Feature engineering, core module development, and ongoing maintenance for production Laravel monoliths, Moodle learning systems, and commercial web platforms.",
    evidence:
      "Worked part-time at Beinsoft on daily Laravel monolith development alongside QC and user support, and built authentication and certificate issuance modules on Moodle 5.1.3 for Fuboru.",
    stack: ["Laravel (Monolith)", "PHP", "Moodle 5.1.3", "MySQL", "WordPress", "Wix Custom UI", "Tailwind CSS"],
    plateLabel: "Production Maintenance",
    deliverables: [
      "Laravel feature delivery & QC bug resolution",
      "Custom Moodle 5.1.3 auth & certificate modules",
      "Commercial e-commerce maintenance & stability",
      "Client-requested layout & component upgrades",
    ],
  },
  {
    roman: "III",
    id: "devops-seo",
    title: "DevOps, Deployment & Technical SEO",
    summary:
      "Containerized deployment pipelines, VPS server administration, Cloudflare configuration, and search visibility optimization for live commercial products.",
    evidence:
      "Manage long-term deployment and infrastructure for LearnIndonesianEasyWay with Docker and Cloudflare while running on-page SEO and backlink analysis to grow organic traffic.",
    stack: ["Docker", "Cloudflare", "Linux VPS", "Git", "On-Page & Off-Page SEO", "Backlink Optimization", "Search Analytics"],
    plateLabel: "Infrastructure & Reach",
    deliverables: [
      "Dockerized multi-service deployment on VPS",
      "Cloudflare DNS, caching & traffic protection",
      "Technical SEO audits & search performance tuning",
      "Long-term uptime & release maintenance",
    ],
  },
  {
    roman: "IV",
    id: "ai-leadership",
    title: "AI / NLP Systems & Project Delivery",
    summary:
      "Backend AI pipelines integrating language models, voice recognition, and messaging webhooks, paired with structured project management across student and client teams.",
    evidence:
      "Built SiRANA's NLP and Meta WhatsApp webhook backend (1st Place, Axioo & Intel AI Connection 2025) and coordinated 5+ shipped web projects as Web Project Manager at Mokletdev METIC.",
    stack: ["GPT / NLP Pipelines", "Voice Recognition", "Meta Developer API", "WhatsApp Webhooks", "Technical Documentation", "Project Management"],
    plateLabel: "Applied AI & Coordination",
    deliverables: [
      "GPT-assisted emergency triage & NLP routing",
      "Voice input processing & WhatsApp webhooks",
      "Project scoping, sprint planning & documentation",
      "Peer mentoring from planning to deployment",
    ],
  },
];

export const CURATED_WORKS: CuratedWork[] = [
  {
    slug: "learnindonesianeasyway",
    roman: "I",
    name: "LearnIndonesianEasyWay",
    client: "LearnIndonesianEasyWay (Commercial SaaS)",
    role: "Full-Stack Developer, DevOps & SEO Analyst",
    category: "Commercial & SaaS",
    year: "2025 to Present",
    summary:
      "Commercial SaaS platform built to help international learners study Indonesian through structured lessons, subscriptions, and managed infrastructure.",
    scope:
      "Joined the core IT team under a long-term operational agreement to build frontend and backend systems, implement tRPC APIs, integrate payment gateways, run Docker/Cloudflare deployments, and optimize organic search visibility.",
    verifiedImpact: "Long-term production SaaS under formal IT operational contract, covering architecture through VPS deployment and SEO.",
    stack: ["Next.js", "TypeScript", "tRPC", "Prisma", "PostgreSQL", "Docker", "Cloudflare", "Payment Gateway"],
    liveUrl: "https://learnindonesianeasyway.com",
  },
  {
    slug: "sirana",
    roman: "II",
    name: "SiRANA",
    client: "Emergency Response AI Initiative",
    role: "Backend Developer & AI Engineer",
    category: "AI & Civic",
    year: "2025",
    summary:
      "NLP-based emergency communication system built to centralize incident intake and route urgent reports through accessible voice and messaging channels.",
    scope:
      "Engineered the backend AI workflow combining GPT language processing, voice recognition, and Meta Developer API webhooks so citizens can trigger structured emergency reports directly over WhatsApp.",
    verifiedImpact: "Live deployment integrating voice recognition, NLP triage, and WhatsApp webhook communication.",
    stack: ["GPT / NLP Pipeline", "Voice Recognition", "Meta Developer API", "WhatsApp Webhooks", "Next.js", "Node.js"],
    liveUrl: "https://sirana.vercel.app/",
    dbMatchName: "SiRANA",
  },
  {
    slug: "man2-cbt",
    roman: "III",
    name: "MAN 2 Kota Malang CBT",
    client: "MAN 2 Kota Malang (via MokletDev)",
    role: "Full-Stack Developer & Project Manager",
    category: "Institutional",
    year: "2025 / 2026",
    summary:
      "Scheduled Computer-Based Test platform engineered for subject-based academic competitions with automated grading and mass question management.",
    scope:
      "Led requirements analysis, UI/UX coordination, full-stack development, VPS deployment, and testing over a 30-day delivery timeline. Built bulk ExcelJS question import/export, real-time exam timers with auto-submit, and automatic scoring.",
    verifiedImpact: "Served 500+ concurrent competition users with bulk Excel quiz management and automated score exports.",
    stack: ["Next.js App Router", "React", "PostgreSQL", "Prisma ORM", "ExcelJS", "Tailwind CSS", "VPS"],
  },
  {
    slug: "pilketos-smk-telkom",
    roman: "IV",
    name: "Web App PILKETOS",
    client: "SMK Telkom Malang",
    role: "Full-Stack Developer / Maintainer",
    category: "Institutional",
    year: "2025",
    summary:
      "School-wide electronic voting application used to run the annual student council president election reliably across every grade and staff member.",
    scope:
      "Maintained core voting workflows, database reliability, and runtime performance to prevent downtime during peak election-day traffic.",
    verifiedImpact: "Adopted by 1,500+ students and staff with stable performance throughout election day.",
    stack: ["Next.js", "React", "Node.js", "JavaScript", "Tailwind CSS", "Prisma"],
  },
  {
    slug: "telkom-society",
    roman: "V",
    name: "Telkom Society",
    client: "Bandung Techno Park / SMK Telkom Malang",
    role: "Full-Stack Developer",
    category: "Institutional",
    year: "2024 / 2025",
    summary:
      "Collaborative innovation and competition team-matching platform built for Bandung Techno Park and SMK Telkom Malang students.",
    scope:
      "Built full-stack features allowing students to discover teammates matched by technical roles and document collaborative innovation projects.",
    verifiedImpact: "Officially registered under an HKI Copyright Certificate issued by DJKI, Ministry of Law of the Republic of Indonesia.",
    stack: ["Full-Stack Web", "Next.js", "TypeScript", "Relational Database", "Tailwind CSS"],
    liveUrl: "https://telkom-society.smktelkom-mlg.sch.id/",
    dbMatchName: "Telkom Society",
  },
  {
    slug: "moklet-org",
    roman: "VI",
    name: "Portal Organisasi Moklet.org",
    client: "Student Organization, SMK Telkom Malang",
    role: "Team Lead & Web Project Manager",
    category: "Institutional",
    year: "2025 / 2026",
    summary:
      "Official student organization web portal serving as the public information hub and operational platform for Moklet student activities.",
    scope:
      "Led the engineering team maintaining the portal on Next.js 16, TypeScript, and Prisma ORM, establishing documentation and handover practices for long-term sustainability.",
    verifiedImpact: "Live student organization portal maintained across cohorts with structured documentation.",
    stack: ["TypeScript", "Next.js 16", "Prisma ORM", "SQL"],
    liveUrl: "https://moklet.org",
  },
  {
    slug: "batu-venue-rental",
    roman: "VII",
    name: "Venue Rental & Virtual Tour",
    client: "Batu City Government (Pemkot Batu)",
    role: "Full-Stack Developer",
    category: "AI & Civic",
    year: "2025",
    summary:
      "Public sports hall (GOR) reservation system paired with an interactive virtual tour developed in collaboration with the Batu City Government.",
    scope:
      "Developed booking flows, time-slot availability checks, recurring subscription reservations, and Google OAuth authentication.",
    verifiedImpact: "Government-collaborative digital booking system modernizing public venue reservations in Kota Batu.",
    stack: ["Next.js", "TypeScript", "Prisma ORM", "Google OAuth", "Virtual Tour"],
  },
  {
    slug: "fuboru-lms",
    roman: "VIII",
    name: "Fuboru Learning Platform",
    client: "Corporate Client (Fuboru)",
    role: "Core Module Developer",
    category: "Commercial & SaaS",
    year: "2025",
    summary:
      "Corporate training and certification management system built on top of Moodle 5.1.3.",
    scope:
      "Contributed directly to core platform modules covering user authentication, automated certificate issuance, and participant administration.",
    verifiedImpact: "Production corporate LMS modules deployed on Moodle 5.1.3 with custom certificate workflows.",
    stack: ["PHP", "Moodle 5.1.3", "MySQL", "Authentication", "Certificate Engine"],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "learnindonesianeasyway",
    yearMarker: "2025",
    period: "Apr 2025 to Present",
    role: "Full-Stack Developer, DevOps Engineer & SEO Analyst",
    organization: "learnindonesianeasyway.com",
    employmentType: "Contract / Core IT Team",
    current: true,
    points: [
      "Joined the core development team to build and maintain a commercial SaaS learning platform.",
      "Engineered end-to-end frontend and backend features using Next.js, TypeScript, tRPC, Prisma, and PostgreSQL.",
      "Integrated payment gateways and managed Docker and Cloudflare deployment infrastructure.",
      "Executed SEO analytics and backlink optimization to strengthen organic search visibility.",
    ],
  },
  {
    id: "mokletdev-metic",
    yearMarker: "2026",
    period: "Sep 2025 to Jun 2026",
    role: "Web Project Manager",
    organization: "Mokletdev METIC (Student Organization)",
    employmentType: "Leadership",
    points: [
      "Coordinated 5+ software development projects from initial scoping through live deployment.",
      "Introduced project tracking and technical documentation practices to keep multi-student teams aligned.",
      "Mentored peers in shipping maintainable web applications for real institutional users.",
    ],
  },
  {
    id: "beinsoft",
    yearMarker: "2025",
    period: "Mar 2025 to Dec 2025",
    role: "Full-Stack Developer (Part-time)",
    organization: "Beinsoft",
    employmentType: "Part-time",
    points: [
      "Resolved ongoing production bugs reported by QC to maintain stable daily operations.",
      "Built new client-requested and internal product features inside a Laravel monolith codebase.",
      "Worked directly alongside QC, user support, and fellow engineers to close reported user issues.",
    ],
  },
  {
    id: "smk-telkom",
    yearMarker: "2024",
    period: "Jul 2024 to Jun 2027 (Expected)",
    role: "Software Engineering Student",
    organization: "SMK Telkom Malang",
    employmentType: "Education & TEFA",
    points: [
      "Completed Teaching Factory (TEFA) industry projects applying Java, JavaScript, and TypeScript to real case studies.",
      "Completed collaborative full-stack and backend testing work for Unit Kesiswaan (Mar to Dec 2025) with 'Sangat Baik' evaluation.",
    ],
  },
];

export const HONORS: HonorItem[] = [
  {
    year: "2026",
    title: "3rd Place, LKSN Web Technology",
    organizer: "Kota Malang Vocational Skills Competition",
    scope: "City Level",
  },
  {
    year: "2025",
    title: "1st Place, AI Connection Competition",
    organizer: "Axioo & Intel Indonesia",
    scope: "National",
  },
  {
    year: "2025",
    title: "Gold Medal, National Standardization Competition",
    organizer: "Badan Standardisasi Nasional (BSN)",
    scope: "National",
  },
  {
    year: "2025",
    title: "Participant, International Standard Olympiad",
    organizer: "Korean Agency for Technology and Standards, South Korea",
    scope: "International",
  },
];

export const PRIMARY_CREDENTIALS: PrimaryCredential[] = [
  {
    year: "2025",
    title: "Junior Web Developer Certificate of Competencies",
    issuer: "BNSP (Badan Nasional Sertifikasi Profesi)",
    credentialType: "National Competency",
    url: "https://drive.google.com/file/d/18T-S_3VabGrtYaMbuPJzGo6be6cZ5IyG/view?usp=drive_link",
  },
  {
    year: "2025",
    title: "IT Specialist: JavaScript",
    issuer: "Certiport, a Pearson VUE business",
    credentialType: "Credly Badge",
    url: "https://www.credly.com/badges/2824bb2c-e911-4a7e-ba8e-693363fd7309/public_url",
  },
  {
    year: "2024 / 2025",
    title: "HKI Copyright Registration: Telkom Society",
    issuer: "DJKI, Ministry of Law of the Republic of Indonesia",
    credentialType: "Intellectual Property",
    url: "https://drive.google.com/file/d/1_PnW44PMVONxQ2Qd41LOV44A1lbJDZgi/view?usp=drive_link",
  },
  {
    year: "2025",
    title: "Junior Fullstack Program",
    issuer: "Dicoding x DBS Foundation",
    credentialType: "Program Completion",
    url: "https://drive.google.com/drive/folders/1LXHe7cRu8zdqfvl-plm6gQxMG_zppri9?usp=drive_link",
  },
];

export const SKILL_GROUPS = [
  {
    label: "Frontend & UI",
    items: ["Next.js", "React", "TypeScript", "JavaScript", "Tailwind CSS", "ShadCN UI"],
  },
  {
    label: "Backend & Data",
    items: ["Node.js", "NestJS", "Express", "tRPC", "Prisma ORM", "Laravel (PHP)", "PostgreSQL", "MySQL", "Supabase"],
  },
  {
    label: "DevOps, Platforms & SEO",
    items: ["Docker", "Cloudflare", "Linux VPS", "Git", "Moodle 5.1.3", "WordPress", "Technical SEO & Backlink Analysis"],
  },
] as const;
