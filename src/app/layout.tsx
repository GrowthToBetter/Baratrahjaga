import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";

const cormorant = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://baratrahjaga.moklet.org"),
  title: {
    default: "Jean Richnerd Rantabaratrahjaga | Full-Stack Developer & DevOps Engineer",
    template: "%s | Jean Richnerd Rantabaratrahjaga",
  },
  description:
    "Portfolio of Jean Richnerd Rantabaratrahjaga, Full-Stack Developer, DevOps Engineer, and Web Project Manager based in Malang, Indonesia. Building production web applications with Next.js, TypeScript, NestJS, Laravel, PostgreSQL, and Docker.",
  keywords: [
    "Jean Richnerd Rantabaratrahjaga",
    "Baratrahjaga",
    "Full-Stack Developer",
    "DevOps Engineer",
    "Next.js Developer",
    "TypeScript",
    "Laravel",
    "SMK Telkom Malang",
    "Mokletdev",
  ],
  authors: [{ name: "Jean Richnerd Rantabaratrahjaga", url: "https://baratrahjaga.moklet.org" }],
  openGraph: {
    title: "Jean Richnerd Rantabaratrahjaga | Full-Stack Developer & DevOps Engineer",
    description:
      "Production web applications, SaaS platforms, institutional CBT/e-voting systems, and AI/NLP integrations by Jean Richnerd Rantabaratrahjaga.",
    url: "https://baratrahjaga.moklet.org",
    siteName: "Baratrahjaga Folio",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/img/baratrahjaga.jpg",
        width: 1200,
        height: 1600,
        alt: "Jean Richnerd Rantabaratrahjaga portrait",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#141311",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${plusJakarta.variable} scroll-smooth`}>
      <body className="font-sans antialiased bg-[#141311] text-[#F4F0E8] overflow-x-clip selection:bg-[#75551A] selection:text-[#F4F0E8]">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
