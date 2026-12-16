import { ArrowUp } from 'lucide-react';
import { PROFILE_INFO } from '../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#3987FF]/12 bg-white/80 backdrop-blur-sm py-8">
      <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-2 text-sm text-[#17233D]/72">
          <span className="font-semibold text-[#17233D]">
            © {new Date().getFullYear()} {PROFILE_INFO.displayName}
          </span>
          <span aria-hidden="true">·</span>
          <span>{PROFILE_INFO.location}</span>
          <span aria-hidden="true">·</span>
          <span>AI, Web &amp; Python Developer</span>
        </div>

        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex items-center gap-2 rounded-xl bg-[#EAF5FF] px-4 py-2 text-xs font-semibold text-[#17233D] transition-all duration-300 hover:bg-[#16C784] hover:text-[#05291B] hover:shadow-[0_8px_20px_rgba(22,199,132,0.28)] cursor-pointer"
        >
          <span>Back to Top</span>
          <ArrowUp className="h-3.5 w-3.5" />
        </button>
      </div>
    </footer>
  );
}
