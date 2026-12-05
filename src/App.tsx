import { useReveal } from "./hooks/useReveal";
import AboutSection from "./sections/AboutSection";
import CertificationsSection from "./sections/CertificationsSection";
import ContactSection from "./sections/ContactSection";
import ExperienceSection from "./sections/ExperienceSection";
import HeroSection from "./sections/HeroSection";
import PhotographySection from "./sections/PhotographySection";
import ProjectsSection from "./sections/ProjectsSection";
import PublicationsSection from "./sections/PublicationsSection";
import SkillsSection from "./sections/SkillsSection";
import SiteFooter from "./sections/SiteFooter";
import SiteHeader from "./sections/SiteHeader";

export default function App() {
  useReveal("portfolio");

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader />
      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <ProjectsSection />
        <PublicationsSection />
        <SkillsSection />
        <CertificationsSection />
        <PhotographySection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
