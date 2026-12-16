import { motion, useReducedMotion } from 'framer-motion';
import {
  Sparkles,
  Globe,
  Terminal,
  Table2,
  Code2,
  Palette,
  Braces,
  FileSpreadsheet,
  MapPin,
  GraduationCap,
} from 'lucide-react';
import { CORE_CAPABILITIES, PROFILE_INFO } from '../data/portfolioData';

const CAPABILITY_ICONS: Record<string, typeof Sparkles> = {
  'ai-dev': Sparkles,
  'web-dev': Globe,
  python: Terminal,
  pandas: Table2,
  html: Code2,
  css: Palette,
  js: Braces,
  'ms-office': FileSpreadsheet,
};

const CAPABILITY_TINTS = [
  'bg-[#3987FF]/10 text-[#2563EB]',
  'bg-[#9B6DFF]/12 text-[#7C4DFF]',
  'bg-[#35D9E8]/14 text-[#0891B2]',
  'bg-[#3987FF]/10 text-[#2563EB]',
];

export default function AboutSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-gradient-to-b from-[#FFFFFF] via-[#F4F9FF] to-[#EAF5FF] py-20 sm:py-24"
    >
      {/* Subtle Blue & Purple Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 -left-24 h-80 w-80 rounded-full bg-[#35D9E8]/12 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 -right-24 h-80 w-80 rounded-full bg-[#9B6DFF]/12 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* LEFT SIDE: White Glass Card + Colorful Capability Cards (Emerald Hover) */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-between rounded-3xl bg-white/95 backdrop-blur-md p-7 sm:p-10 shadow-[0_18px_50px_rgba(23,35,61,0.06)] border border-[#3987FF]/14"
          >
            <div>
              <p className="text-sm font-semibold text-[#2563EB]">Profile &amp; Background</p>
              <h2
                className="mt-2 font-bold tracking-tight text-[#17233D] [text-wrap:balance]"
                style={{ fontSize: 'clamp(1.75rem, 3vw, 2.35rem)' }}
              >
                About Me
              </h2>

              <div className="mt-5 space-y-4 text-[15px] sm:text-base leading-relaxed text-[#17233D]/78">
                {PROFILE_INFO.aboutParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              {/* Clean unboxed education summary */}
              <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-b border-[#17233D]/8 py-4 text-sm text-[#17233D]/80">
                <span className="inline-flex items-center gap-2 font-medium">
                  <GraduationCap className="h-4 w-4 text-[#2563EB]" />
                  Matric Completed
                </span>
                <span aria-hidden="true" className="text-[#17233D]/30">·</span>
                <span className="font-medium">Intermediate Continuing</span>
                <span aria-hidden="true" className="text-[#17233D]/30">·</span>
                <span className="font-semibold text-[#7C4DFF]">DIT Certified</span>
              </div>

              {/* Core Technologies & Capabilities */}
              <div className="mt-7">
                <h3 className="text-base font-bold text-[#17233D]">
                  Core Technologies &amp; Capabilities
                </h3>

                <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  {CORE_CAPABILITIES.map((cap, index) => {
                    const Icon = CAPABILITY_ICONS[cap.id] || Code2;
                    const defaultTint = CAPABILITY_TINTS[index % CAPABILITY_TINTS.length];

                    return (
                      <motion.div
                        key={cap.id}
                        data-interactive="true"
                        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{
                          duration: 0.4,
                          delay: prefersReducedMotion ? 0 : index * 0.04,
                        }}
                        whileHover={
                          prefersReducedMotion
                            ? undefined
                            : { y: -4, rotateX: 2, rotateY: -2, scale: 1.01 }
                        }
                        style={{ perspective: 800 }}
                        className="group flex items-center gap-3.5 rounded-2xl bg-[#F4F9FF] p-3.5 border border-[#3987FF]/12 shadow-xs transition-all duration-300 hover:bg-white hover:border-[#16C784] hover:shadow-[0_14px_30px_rgba(22,199,132,0.18)]"
                      >
                        <div
                          style={{ animationDelay: `${index * 0.35}s` }}
                          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-all duration-300 group-hover:bg-[#16C784] group-hover:text-[#05291B] group-hover:scale-110 group-hover:rotate-3 animate-float-gentle ${defaultTint}`}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-[#17233D] truncate transition-colors duration-300 group-hover:text-[#0F9D68]">
                            {cap.name}
                          </p>
                          <p className="text-xs text-[#17233D]/65 truncate">
                            {cap.detail}
                          </p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT SIDE: Profile Photo Card with Animated Colorful Outline & Floating Symbols */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            whileHover={
              prefersReducedMotion
                ? undefined
                : { rotateY: -3, rotateX: 2, y: -4 }
            }
            style={{ perspective: 1000 }}
            className="lg:col-span-5 flex relative"
          >
            <div
              data-interactive="true"
              className="group relative flex w-full flex-col justify-between overflow-hidden rounded-3xl bg-white/95 backdrop-blur-md p-4 sm:p-5 shadow-[0_18px_50px_rgba(23,35,61,0.08)] border-2 border-[#3987FF]/25 transition-all duration-300 hover:border-[#16C784] hover:shadow-[0_24px_54px_rgba(22,199,132,0.22)]"
            >
              {/* Floating Technology Symbols on Frame Corners */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-7 right-7 z-20 flex h-10 w-10 items-center justify-center rounded-xl bg-white/90 text-[#2563EB] shadow-md transition-colors duration-300 group-hover:text-[#0F9D68] animate-float-gentle"
              >
                <Code2 className="h-5 w-5" />
              </div>
              <div
                aria-hidden="true"
                style={{ animationDelay: '0.9s' }}
                className="pointer-events-none absolute top-20 left-7 z-20 flex h-10 w-10 items-center justify-center rounded-xl bg-white/90 text-[#7C4DFF] shadow-md transition-colors duration-300 group-hover:text-[#0F9D68] animate-float-gentle"
              >
                <Sparkles className="h-5 w-5" />
              </div>

              <div className="relative flex-1 overflow-hidden rounded-2xl bg-[#EAF5FF] min-h-[360px] lg:h-full">
                <img
                  src={PROFILE_INFO.portraitImage}
                  alt="Hassnain Ali — Karachi, Pakistan"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-[50%_20%] transition-transform duration-500 group-hover:scale-[1.04]"
                />

                {/* Measured Contrast Scrim for Overlaid Identity */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#17233D]/92 via-[#17233D]/45 to-transparent p-6 pt-16 text-white">
                  <p className="font-['Plus_Jakarta_Sans'] text-xl font-bold tracking-tight transition-colors duration-300 group-hover:text-[#6FF2BC]">
                    {PROFILE_INFO.displayName}
                  </p>
                  <div className="mt-1.5 flex items-center gap-2 text-sm text-white/90">
                    <MapPin className="h-4 w-4 text-[#35D9E8] transition-colors duration-300 group-hover:text-[#16C784] shrink-0" />
                    <span>{PROFILE_INFO.location}</span>
                    <span aria-hidden="true">·</span>
                    <span>AI &amp; Web Developer</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
