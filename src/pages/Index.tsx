import { motion, useScroll } from "framer-motion";
import HeroSection from "@/components/portfolio/HeroSection";
import AboutSection from "@/components/portfolio/AboutSection";
import AcademicResultSection from "@/components/portfolio/AcademicResultSection";
import CertificationsSection from "@/components/portfolio/CertificationsSection";
import ProjectsSection from "@/components/portfolio/ProjectsSection";
import AutomationLabSection from "@/components/portfolio/AutomationLabSection";
import ActivitySection from "@/components/portfolio/ActivitySection";
import ExperienceSection from "@/components/portfolio/ExperienceSection";
import SkillsSection from "@/components/portfolio/SkillsSection";
import ContactSection from "@/components/portfolio/ContactSection";
import Footer from "@/components/portfolio/Footer";
import FloatingBar from "@/components/portfolio/FloatingBar";
import ThemeToggle from "@/components/portfolio/ThemeToggle";
import RecruiterSideRails from "@/components/portfolio/RecruiterSideRails";
import MiniRobotAssistant from "@/components/portfolio/MiniRobotAssistant";
import HandGestureControl from "@/components/portfolio/HandGestureControl";

const Index = () => {
  const { scrollYProgress } = useScroll();

  return (
    <main className="min-h-screen bg-background grid-bg relative overflow-hidden pb-32">
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-primary origin-left z-[100]"
        style={{ scaleX: scrollYProgress }}
      />
      <ThemeToggle />
      <HandGestureControl />
      <RecruiterSideRails />
      <MiniRobotAssistant />
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <AutomationLabSection />
      <ActivitySection />
      <ExperienceSection />
      <AcademicResultSection />
      <CertificationsSection />
      <SkillsSection />
      <ContactSection />
      <Footer />
      <FloatingBar />
    </main>
  );
};

export default Index;
