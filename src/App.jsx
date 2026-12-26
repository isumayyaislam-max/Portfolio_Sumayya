import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { portfolioData } from './data/portfolioData';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutEducation from './components/AboutEducation';
import Skills from './components/Skills';
import ResearchSpotlight from './components/ResearchSpotlight';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Certificates from './components/Certificates';
import LanguagesInterests from './components/LanguagesInterests';
import ContactFooter from './components/ContactFooter';
import PdfModal from './components/PdfModal';

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window === 'undefined') return false;
    try {
      return localStorage.getItem('sumayya-theme') === 'dark';
    } catch {
      return false;
    }
  });

  const [activeSection, setActiveSection] = useState('about');
  const [activePdf, setActivePdf] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);

  // Sync theme with <html> class and localStorage
  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('sumayya-theme', darkMode ? 'dark' : 'light');
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [darkMode]);

  // Active section scroll spy for navbar highlighting
  useEffect(() => {
    const sectionIds = portfolioData.navLinks.map((link) => link.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-22% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const showToast = useCallback((message) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return undefined;
    const timer = setTimeout(() => setToastMessage(null), 2800);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#1C1917] dark:bg-[#0F1117] dark:text-[#F5F2EB] transition-colors duration-300">
      {/* Skip to content link for keyboard accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#C98A18] focus:text-white focus:font-semibold"
      >
        Skip to main content
      </a>

      <Navbar
        activeSection={activeSection}
        darkMode={darkMode}
        onToggleTheme={() => setDarkMode((prev) => !prev)}
      />

      <main id="main-content" className="editorial-grid-bg">
        <Hero />
        <AboutEducation />
        <Skills />
        <ResearchSpotlight onOpenPdf={setActivePdf} />
        <Projects />
        <Experience />
        <Certificates onOpenPdf={setActivePdf} />
        <LanguagesInterests />
      </main>

      <ContactFooter onNotify={showToast} />

      {/* Accessible PDF Preview Modal */}
      <PdfModal activePdf={activePdf} onClose={() => setActivePdf(null)} />

      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            key="toast-notification"
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            role="status"
            aria-live="polite"
            className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[#1C1917] text-[#FAF9F6] dark:bg-[#F5F2EB] dark:text-[#0F1117] text-sm font-medium shadow-xl border border-white/10 dark:border-stone-300"
          >
            <CheckCircle2
              className="h-4 w-4 text-[#E5A93C] dark:text-[#0F766E] shrink-0"
              aria-hidden="true"
            />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
