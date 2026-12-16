import { useState, useCallback } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import CustomCursor from './components/CustomCursor';
import IntroScreen from './components/IntroScreen';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ExperienceSection from './components/ExperienceSection';
import ProjectsSection from './components/ProjectsSection';
import ServicesSection from './components/ServicesSection';
import SkillsSection from './components/SkillsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import CvModal from './components/CvModal';

const INTRO_SESSION_KEY = 'hassnain_intro_seen_v1';

export default function App() {
  const [showIntro, setShowIntro] = useState<boolean>(() => {
    try {
      return window.sessionStorage.getItem(INTRO_SESSION_KEY) !== 'true';
    } catch {
      return true;
    }
  });
  const [cvModalOpen, setCvModalOpen] = useState(false);

  const handleIntroComplete = useCallback(() => {
    try {
      window.sessionStorage.setItem(INTRO_SESSION_KEY, 'true');
    } catch {
      // Ignore storage access errors
    }
    setShowIntro(false);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#EAF5FF] text-[#17233D]">
        <CustomCursor />

        <AnimatePresence mode="wait">
          {showIntro && <IntroScreen onComplete={handleIntroComplete} />}
        </AnimatePresence>

        <motion.div
          initial={{ opacity: showIntro ? 0 : 1 }}
          animate={{ opacity: showIntro ? 0 : 1 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <Navbar />
          <main>
            <HeroSection onOpenCv={() => setCvModalOpen(true)} />
            <AboutSection />
            <ExperienceSection />
            <ProjectsSection />
            <ServicesSection />
            <SkillsSection />
            <ContactSection />
          </main>
          <Footer />
        </motion.div>

        <CvModal open={cvModalOpen} onClose={() => setCvModalOpen(false)} />
      </div>
    </MotionConfig>
  );
}
