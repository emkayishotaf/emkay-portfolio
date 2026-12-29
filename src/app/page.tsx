import { IslandNavbar } from "@/components/IslandNavbar";
import { ScrollProgressBar } from "@/components/motion/ScrollProgressBar";
import { HeroSection } from "@/components/HeroSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { BenefitsSection } from "@/components/BenefitsSection";
import { TaglineReveal } from "@/components/motion/TaglineReveal";
import { ProcessSection } from "@/components/ProcessSection";
import { FaqSection } from "@/components/FaqSection";
import { ContactCtaSection } from "@/components/ContactCtaSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <ScrollProgressBar />
      <IslandNavbar />
      <main id="main-content">
        <HeroSection />
        <ProjectsSection />
        <BenefitsSection />
        <TaglineReveal
          eyebrow="Built to endure"
          lines={[
            "Clean code built to ship fast,",
            "tested live on Vercel first,",
            "and ready for your own domain.",
          ]}
        />
        <ProcessSection />
        <FaqSection />
        <ContactCtaSection />
      </main>
      <Footer />
    </>
  );
}
