import dynamic from "next/dynamic";
import { Navbar } from "@/components/layout/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { LoadingScreen } from "@/components/ui/LoadingScreen";

// Section di bawah layar dipisah menjadi chunk sendiri supaya JS awal lebih kecil
const AboutSection = dynamic(() => import("@/components/sections/AboutSection").then((m) => m.AboutSection));
const SkillsSection = dynamic(() => import("@/components/sections/SkillsSection").then((m) => m.SkillsSection));
const ProjectsSection = dynamic(() => import("@/components/sections/ProjectsSection").then((m) => m.ProjectsSection));
const CertificatesSection = dynamic(() => import("@/components/sections/CertificatesSection").then((m) => m.CertificatesSection));
const ExperienceSection = dynamic(() => import("@/components/sections/ExperienceSection").then((m) => m.ExperienceSection));
const ContactSection = dynamic(() => import("@/components/sections/ContactSection").then((m) => m.ContactSection));
const Footer = dynamic(() => import("@/components/layout/Footer").then((m) => m.Footer));
const BackToTop = dynamic(() => import("@/components/ui/BackToTop").then((m) => m.BackToTop));

export default function Home() {
  return (
    <>
      <LoadingScreen />
      <div className="noise-overlay" />
      <ScrollProgress />
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <CertificatesSection />
        <ExperienceSection />
        <ContactSection />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}