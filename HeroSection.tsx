import { useState, useEffect, useRef } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import {
  ArrowRight,
  Download,
  Github,
  Mail,
  MessageCircle,
  Code2,
  Cpu,
  Terminal,
  Database,
  Sparkles,
  Globe,
  MapPin,
  Award,
} from 'lucide-react';
import { PROFILE_INFO } from '../data/portfolioData';

interface HeroSectionProps {
  onOpenCv: () => void;
}

const ORBITAL_ICONS = [
  {
    id: 'ai',
    label: 'AI',
    Icon: Sparkles,
    position: 'top-2 left-6 sm:top-4 sm:left-4',
    delay: '0s',
    defaultColor: 'text-[#7C4DFF] border-[#9B6DFF]/30',
  },
  {
    id: 'python',
    label: 'Python',
    Icon: Terminal,
    position: 'top-10 -right-2 sm:top-12 sm:-right-4',
    delay: '0.7s',
    defaultColor: 'text-[#2563EB] border-[#3987FF]/30',
  },
  {
    id: 'web',
    label: 'Web',
    Icon: Globe,
    position: 'bottom-16 -left-3 sm:bottom-20 sm:-left-6',
    delay: '1.3s',
    defaultColor: 'text-[#0891B2] border-[#35D9E8]/35',
  },
  {
    id: 'code',
    label: 'JS/HTML',
    Icon: Code2,
    position: 'bottom-6 right-4 sm:bottom-8 sm:right-2',
    delay: '0.4s',
    defaultColor: 'text-[#7C4DFF] border-[#9B6DFF]/30',
  },
  {
    id: 'pandas',
    label: 'Pandas',
    Icon: Database,
    position: '-top-4 left-1/2 -translate-x-1/2',
    delay: '1.7s',
    defaultColor: 'text-[#2563EB] border-[#3987FF]/30',
  },
  {
    id: 'cpu',
    label: 'Logic',
    Icon: Cpu,
    position: '-bottom-4 left-1/2 -translate-x-1/2',
    delay: '1.0s',
    defaultColor: 'text-[#0891B2] border-[#35D9E8]/35',
  },
];

const HERO_PARTICLES = [
  { id: 1, top: '12%', left: '16%', size: 8, delay: '0s', color: 'bg-[#3987FF]/55' },
  { id: 2, top: '20%', left: '84%', size: 7, delay: '0.9s', color: 'bg-[#9B6DFF]/55' },
  { id: 3, top: '76%', left: '12%', size: 7, delay: '1.6s', color: 'bg-[#35D9E8]/65' },
  { id: 4, top: '82%', left: '80%', size: 9, delay: '0.5s', color: 'bg-[#3987FF]/50' },
  { id: 5, top: '48%', left: '92%', size: 6, delay: '1.2s', color: 'bg-[#9B6DFF]/50' },
  { id: 6, top: '34%', left: '4%', size: 6, delay: '2.0s', color: 'bg-[#35D9E8]/55' },
];

export default function HeroSection({ onOpenCv }: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Lightweight mouse-following 3D parallax
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 20 });
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [8, -8]);

  useEffect(() => {
    const roles = PROFILE_INFO.rolesTyping;
    const currentRole = roles[roleIndex];

    if (prefersReducedMotion) {
      setTypedText(currentRole);
      const cycle = window.setInterval(() => {
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }, 2800);
      return () => window.clearInterval(cycle);
    }

    let pauseTimeout: number | undefined;
    const timeout = window.setTimeout(
      () => {
        if (!isDeleting) {
          const next = currentRole.slice(0, typedText.length + 1);
          setTypedText(next);
          if (next === currentRole) {
            pauseTimeout = window.setTimeout(() => setIsDeleting(true), 1500);
          }
        } else {
          const next = currentRole.slice(0, typedText.length - 1);
          setTypedText(next);
          if (next === '') {
            setIsDeleting(false);
            setRoleIndex((prev) => (prev + 1) % roles.length);
          }
        }
      },
      isDeleting ? 45 : 85
    );

    return () => {
      window.clearTimeout(timeout);
      if (pauseTimeout !== undefined) {
        window.clearTimeout(pauseTimeout);
      }
    };
  }, [typedText, isDeleting, roleIndex, prefersReducedMotion]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      ref={containerRef}
      className="relative overflow-hidden bg-gradient-to-b from-[#EAF5FF] via-[#F2F8FF] to-[#FFFFFF] pt-10 pb-20 sm:pt-14 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      {/* Colorful Blue, Purple, and Cyan Ambient Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[480px] w-[480px] rounded-full bg-[#3987FF]/15 blur-3xl animate-gradient-ambient"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 right-1/4 h-[360px] w-[360px] rounded-full bg-[#9B6DFF]/14 blur-3xl animate-gradient-ambient"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 h-[380px] w-[380px] rounded-full bg-[#35D9E8]/15 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-10">
          {/* LEFT SIDE */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col items-start text-left"
          >
            {/* Clean unboxed professional label */}
            <p className="text-sm font-semibold tracking-wide text-[#2563EB]">
              {PROFILE_INFO.roleLabel}
            </p>

            {/* Primary Display Heading with Gradient + Emerald Hover */}
            <h1
              className="mt-3 font-extrabold tracking-tight text-[#17233D] leading-[1.12] [text-wrap:balance]"
              style={{ fontSize: 'clamp(2.25rem, 4.3vw, 3.75rem)' }}
            >
              Hello, I&apos;m{' '}
              <span
                data-interactive="true"
                className="group relative inline-block cursor-default"
              >
                <span className="bg-gradient-to-r from-[#2563EB] via-[#7C4DFF] to-[#0891B2] bg-clip-text text-transparent animate-gradient-text transition-opacity duration-300 group-hover:opacity-0">
                  HASSNAIN ALI
                </span>
                <span
                  aria-hidden="true"
                  className="absolute inset-0 text-[#0F9D68] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                >
                  HASSNAIN ALI
                </span>
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1 left-0 h-1 w-full rounded-full bg-gradient-to-r from-[#3987FF] via-[#9B6DFF] to-[#35D9E8] transition-all duration-300 group-hover:from-[#16C784] group-hover:to-[#16C784]"
                />
              </span>
            </h1>

            {/* Animated Typing Role */}
            <div className="mt-4 flex h-9 items-center text-xl sm:text-2xl font-semibold text-[#17233D]/90">
              <span>{typedText}</span>
              <span
                aria-hidden="true"
                className="ml-1 inline-block h-6 w-[2.5px] bg-[#3987FF] animate-pulse"
              />
            </div>

            {/* Short Professional Introduction */}
            <p className="mt-5 max-w-xl text-base sm:text-[17px] leading-relaxed text-[#17233D]/75">
              {PROFILE_INFO.shortBio}
            </p>

            {/* Unboxed Metadata Strip */}
            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm font-medium text-[#17233D]/65">
              <span>Karachi, Pakistan</span>
              <span aria-hidden="true">·</span>
              <span>DIT Certified</span>
              <span aria-hidden="true">·</span>
              <span>Python &amp; Pandas</span>
            </div>

            {/* Primary & Secondary Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <motion.button
                type="button"
                whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.02 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#7C4DFF] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_rgba(57,135,255,0.28)] transition-all duration-300 hover:from-[#16C784] hover:to-[#0FA96E] hover:text-[#05291B] hover:shadow-[0_16px_34px_rgba(22,199,132,0.34)] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#17233D]"
              >
                <span>Hire Me</span>
                <ArrowRight className="h-4 w-4" />
              </motion.button>

              <motion.button
                type="button"
                whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.02 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                onClick={onOpenCv}
                className="inline-flex items-center gap-2.5 rounded-xl bg-white px-7 py-3.5 text-sm font-semibold text-[#17233D] border border-[#3987FF]/20 shadow-[0_6px_20px_rgba(23,35,61,0.06)] transition-all duration-300 hover:border-[#16C784] hover:text-[#0F9D68] hover:shadow-[0_12px_28px_rgba(22,199,132,0.18)] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16C784]"
              >
                <Download className="h-4 w-4" />
                <span>Download CV</span>
              </motion.button>
            </div>

            {/* Social Icons (Emerald Hover Transition) */}
            <div className="mt-8 flex items-center gap-3.5">
              <a
                href={`mailto:${PROFILE_INFO.email}`}
                aria-label="Email Hassnain Ali"
                title={PROFILE_INFO.email}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#2563EB] border border-[#3987FF]/18 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#16C784] hover:bg-[#16C784]/10 hover:text-[#0F9D68] hover:shadow-[0_10px_24px_rgba(22,199,132,0.24)] focus-visible:outline-2 focus-visible:outline-[#16C784]"
              >
                <Mail className="h-5 w-5" />
              </a>
              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                aria-label="Connect via WhatsApp in Contact section"
                title="WhatsApp Inquiry"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#7C4DFF] border border-[#9B6DFF]/20 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#16C784] hover:bg-[#16C784]/10 hover:text-[#0F9D68] hover:shadow-[0_10px_24px_rgba(22,199,132,0.24)] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#16C784]"
              >
                <MessageCircle className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                aria-label="Explore GitHub & Project Builds"
                title="Projects & GitHub Workflow"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#0891B2] border border-[#35D9E8]/25 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#16C784] hover:bg-[#16C784]/10 hover:text-[#0F9D68] hover:shadow-[0_10px_24px_rgba(22,199,132,0.24)] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#16C784]"
              >
                <Github className="h-5 w-5" />
              </button>
            </div>
          </motion.div>

          {/* RIGHT SIDE: 3D Parallax Portrait, Colorful Orbital Rings & Floating Tech Icons */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex items-center justify-center"
          >
            <motion.div
              style={
                prefersReducedMotion
                  ? undefined
                  : { rotateX, rotateY, transformStyle: 'preserve-3d', perspective: 1000 }
              }
              className="relative flex h-[340px] w-[340px] sm:h-[420px] sm:w-[420px] lg:h-[460px] lg:w-[460px] items-center justify-center"
            >
              {/* Soft Blue, Purple, and Cyan Radial Aura */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-8 rounded-full bg-gradient-to-tr from-[#3987FF]/25 via-[#9B6DFF]/20 to-[#35D9E8]/25 blur-2xl"
              />

              {/* Outer Rotating Orbital Ring */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-2 rounded-full border border-dashed border-[#3987FF]/45 animate-spin-slow"
              >
                <span className="absolute top-1/2 -left-1.5 h-3 w-3 -translate-y-1/2 rounded-full bg-[#35D9E8] shadow-[0_0_12px_#35D9E8]" />
              </div>

              {/* Inner Reverse Rotating Orbital Ring */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-9 sm:inset-11 rounded-full border border-[#9B6DFF]/35 animate-spin-slow-reverse"
              >
                <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-[#9B6DFF] shadow-[0_0_12px_#9B6DFF]" />
                <span className="absolute -bottom-1.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-[#3987FF]" />
              </div>

              {/* Subtle Glowing Particles */}
              {!prefersReducedMotion &&
                HERO_PARTICLES.map((p) => (
                  <span
                    key={p.id}
                    aria-hidden="true"
                    style={{
                      top: p.top,
                      left: p.left,
                      width: p.size,
                      height: p.size,
                      animationDelay: p.delay,
                    }}
                    className={`pointer-events-none absolute rounded-full ${p.color} animate-particle-drift`}
                  />
                ))}

              {/* Main Floating Circular Profile Portrait (Smooth Emerald Border Hover) */}
              <div
                data-interactive="true"
                className="group relative z-10 h-56 w-56 sm:h-72 sm:w-72 lg:h-[300px] lg:w-[300px] rounded-full p-1.5 bg-gradient-to-tr from-[#3987FF] via-[#9B6DFF] to-[#35D9E8] shadow-[0_24px_60px_rgba(57,135,255,0.28)] transition-all duration-300 hover:from-[#16C784] hover:via-[#16C784] hover:to-[#35D9E8] hover:shadow-[0_28px_64px_rgba(22,199,132,0.34)] animate-float-slow"
              >
                <div className="h-full w-full overflow-hidden rounded-full bg-white ring-4 ring-white">
                  <img
                    src={PROFILE_INFO.portraitImage}
                    alt="Hassnain Ali portrait"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-[50%_20%] transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </div>

              {/* Floating Technology Icons (Emerald Green Hover) */}
              {ORBITAL_ICONS.map(({ id, label, Icon, position, delay, defaultColor }) => (
                <div
                  key={id}
                  style={{ animationDelay: delay }}
                  className={`absolute z-20 ${position} animate-float-gentle`}
                >
                  <div
                    data-interactive="true"
                    title={label}
                    className={`flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-2xl bg-white/95 backdrop-blur-md border shadow-[0_10px_25px_rgba(23,35,61,0.1)] transition-all duration-300 hover:scale-115 hover:border-[#16C784] hover:bg-[#16C784]/10 hover:text-[#0F9D68] hover:shadow-[0_12px_28px_rgba(22,199,132,0.28)] ${defaultColor}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                </div>
              ))}

              {/* Floating Glassmorphism Cards (Emerald Hover) */}
              <motion.div
                data-interactive="true"
                animate={prefersReducedMotion ? undefined : { y: [0, -7, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="group hidden sm:flex absolute -left-2 bottom-10 z-30 items-center gap-2.5 rounded-2xl bg-white/90 backdrop-blur-md px-4 py-2.5 shadow-[0_12px_30px_rgba(23,35,61,0.1)] border border-[#3987FF]/20 transition-all duration-300 hover:border-[#16C784] hover:shadow-[0_14px_34px_rgba(22,199,132,0.22)]"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#3987FF]/12 text-[#2563EB] transition-colors duration-300 group-hover:bg-[#16C784]/15 group-hover:text-[#0F9D68]">
                  <MapPin className="h-4 w-4" />
                </span>
                <div className="text-left">
                  <p className="text-[11px] font-medium text-[#17233D]/60 leading-none">Based in</p>
                  <p className="mt-1 text-xs font-bold text-[#17233D] leading-none transition-colors duration-300 group-hover:text-[#0F9D68]">
                    Karachi, PK
                  </p>
                </div>
              </motion.div>

              <motion.div
                data-interactive="true"
                animate={prefersReducedMotion ? undefined : { y: [0, 7, 0] }}
                transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
                className="group hidden sm:flex absolute -right-2 top-24 z-30 items-center gap-2.5 rounded-2xl bg-white/90 backdrop-blur-md px-4 py-2.5 shadow-[0_12px_30px_rgba(23,35,61,0.1)] border border-[#9B6DFF]/20 transition-all duration-300 hover:border-[#16C784] hover:shadow-[0_14px_34px_rgba(22,199,132,0.22)]"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#9B6DFF]/12 text-[#7C4DFF] transition-colors duration-300 group-hover:bg-[#16C784]/15 group-hover:text-[#0F9D68]">
                  <Award className="h-4 w-4" />
                </span>
                <div className="text-left">
                  <p className="text-[11px] font-medium text-[#17233D]/60 leading-none">Credential</p>
                  <p className="mt-1 text-xs font-bold text-[#17233D] leading-none transition-colors duration-300 group-hover:text-[#0F9D68]">
                    DIT Certified
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
