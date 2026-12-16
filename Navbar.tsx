import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { PROFILE_INFO } from '../data/portfolioData';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'services', label: 'Services' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 18);

      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_ITEMS[i].id);
        if (el && el.getBoundingClientRect().top <= 160) {
          setActiveSection(NAV_ITEMS[i].id);
          break;
        }
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('keydown', handleKeyDown);
    handleScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-white/85 backdrop-blur-md shadow-[0_8px_30px_rgba(23,35,61,0.06)] border-b border-[#3987FF]/12'
          : 'bg-[#EAF5FF]/80 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Lockup */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="flex items-center gap-3 whitespace-nowrap shrink-0 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#16C784] rounded-lg"
        >
          <span className="h-9 w-9 overflow-hidden rounded-full p-[2px] bg-gradient-to-tr from-[#3987FF] via-[#9B6DFF] to-[#35D9E8] transition-all duration-300 group-hover:from-[#16C784] group-hover:via-[#16C784] group-hover:to-[#35D9E8] group-hover:scale-105 group-hover:shadow-[0_0_16px_rgba(22,199,132,0.4)] shrink-0">
            <img
              src={PROFILE_INFO.portraitImage}
              alt={PROFILE_INFO.displayName}
              referrerPolicy="no-referrer"
              className="h-full w-full rounded-full object-cover object-[50%_20%] bg-white"
            />
          </span>
          <span className="font-['Plus_Jakarta_Sans'] text-base sm:text-lg font-bold tracking-tight text-[#17233D] whitespace-nowrap shrink-0 transition-colors duration-300">
            HASSNAIN{' '}
            <span className="text-[#2563EB] transition-colors duration-300 group-hover:text-[#0F9D68]">
              ALI
            </span>
          </span>
        </a>

        {/* Zone 2: Clean Single-Line Nav Links with Emerald Green Interactive Hover */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-6"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-250 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#16C784] rounded ${
                  isActive
                    ? 'text-[#2563EB] font-semibold hover:text-[#0F9D68]'
                    : 'text-[#17233D]/80 hover:text-[#0F9D68]'
                }`}
              >
                {item.label}
                {/* Active gradient underline; transitions to emerald on hover */}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 bottom-0 h-[2px] w-full rounded-full transition-all duration-250 origin-left ${
                    isActive
                      ? 'scale-x-100 bg-gradient-to-r from-[#3987FF] to-[#9B6DFF] group-hover:from-[#16C784] group-hover:to-[#16C784]'
                      : 'scale-x-0 bg-[#16C784] group-hover:scale-x-100'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary CTA (Electric Blue-Purple Gradient -> Emerald Hover) */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('contact');
            }}
            className="hidden sm:inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-[#2563EB] to-[#7C4DFF] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(57,135,255,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:from-[#16C784] hover:to-[#0FA96E] hover:text-[#05291B] hover:shadow-[0_12px_28px_rgba(22,199,132,0.35)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#17233D]"
          >
            Hire Me
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/85 text-[#17233D] border border-[#3987FF]/18 lg:hidden transition-colors duration-200 hover:border-[#16C784] hover:text-[#0F9D68] focus-visible:outline-2 focus-visible:outline-[#16C784]"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden border-t border-[#3987FF]/12 bg-white/95 backdrop-blur-md px-4 py-4 shadow-lg"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#3987FF]/12 text-[#2563EB] font-semibold'
                        : 'text-[#17233D]/80 hover:bg-[#16C784]/10 hover:text-[#0F9D68]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="h-1.5 w-4 rounded-full bg-gradient-to-r from-[#3987FF] to-[#9B6DFF]" />
                    )}
                  </a>
                );
              })}
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('contact');
                }}
                className="mt-2 inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-[#2563EB] to-[#7C4DFF] px-5 py-3 text-sm font-semibold text-white shadow-sm"
              >
                Hire Me
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
