import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Moon, Sun, X, FileText, ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { resolveAsset } from '../utils/assets';

export default function Navbar({ activeSection, darkMode, onToggleTheme }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 14);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const resumeUrl = resolveAsset(portfolioData.brand.resumePdf);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FAF9F6]/88 dark:bg-[#0F1117]/85 backdrop-blur-md border-b border-stone-200/80 dark:border-white/10 shadow-sm'
          : 'bg-[#FAF9F6]/70 dark:bg-[#0F1117]/70 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-[72px] flex items-center justify-between gap-4"
      >
        {/* Brand Monogram */}
        <a
          href="#top"
          className="font-serif text-2xl font-semibold tracking-tight text-[#1C1917] dark:text-[#F5F2EB] hover:opacity-90 transition-opacity"
          aria-label="Sumayya Islam — Back to top"
        >
          Sumayya
          <span className="text-[#C98A18] dark:text-[#E5A93C]">.</span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-1 lg:gap-2">
          {portfolioData.navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                    isActive
                      ? 'text-[#C98A18] dark:text-[#E5A93C]'
                      : 'text-[#57534E] dark:text-[#A8A29E] hover:text-[#1C1917] dark:hover:text-[#F5F2EB]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-x-3 -bottom-0.5 h-[2px] rounded-full bg-[#C98A18] dark:bg-[#E5A93C]"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right Controls */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-stone-200 dark:border-white/10 bg-white/80 dark:bg-white/5 text-[#1C1917] dark:text-[#F5F2EB] hover:border-[#C98A18]/60 dark:hover:border-[#E5A93C]/60 hover:text-[#C98A18] dark:hover:text-[#E5A93C] transition-colors"
          >
            {darkMode ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
          </button>

          <a
            href={resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold bg-[#1C1917] text-[#FAF9F6] hover:bg-[#C98A18] dark:bg-[#E5A93C] dark:text-[#0F1117] dark:hover:bg-[#f0bc58] transition-colors shadow-sm"
          >
            <FileText className="h-4 w-4" aria-hidden="true" />
            <span>Resume</span>
            <ArrowUpRight className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
          </a>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-stone-200 dark:border-white/10 bg-white/80 dark:bg-white/5 text-[#1C1917] dark:text-[#F5F2EB]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: 'easeInOut' }}
            className="md:hidden overflow-hidden border-b border-stone-200 dark:border-white/10 bg-[#FAF9F6] dark:bg-[#0F1117]"
          >
            <div className="px-4 py-4 space-y-1">
              {portfolioData.navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={() => setMobileOpen(false)}
                    className={`block px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#C98A18]/12 text-[#C98A18] dark:bg-[#E5A93C]/15 dark:text-[#E5A93C]'
                        : 'text-[#57534E] dark:text-[#A8A29E] hover:bg-stone-100 dark:hover:bg-white/5 hover:text-[#1C1917] dark:hover:text-[#F5F2EB]'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}

              <div className="pt-2">
                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-xl text-sm font-semibold bg-[#1C1917] text-[#FAF9F6] dark:bg-[#E5A93C] dark:text-[#0F1117]"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>Open Resume (PDF)</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
