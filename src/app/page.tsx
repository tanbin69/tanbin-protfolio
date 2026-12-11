import fs from "node:fs";
import path from "node:path";
import { About } from "@/components/About";
import { Achievements } from "@/components/Achievements";
import { CompetitiveProgramming } from "@/components/CompetitiveProgramming";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { FutureFocus } from "@/components/FutureFocus";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";

function resolveCertificateImage(): string | null {
  const candidates = [
    "hackathon-certificate.jpg",
    "hackathon-certificate.jpeg",
    "hackathon-certificate.png",
    "hackathon-certificate.webp",
    "certificate.jpg",
    "certificate.png",
  ];

  for (const filename of candidates) {
    const fullPath = path.join(process.cwd(), "public", "images", filename);
    if (fs.existsSync(fullPath)) {
      return `/images/${filename}`;
    }
  }
  return null;
}

export default function HomePage() {
  const certificateImagePath = resolveCertificateImage();

  return (
    <div className="relative min-h-screen flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-xl focus:bg-[#505081] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main-content" className="flex-1">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Achievements certificateImagePath={certificateImagePath} />
        <FutureFocus />
        <CompetitiveProgramming />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
