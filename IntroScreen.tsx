import { useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { PROFILE_INFO } from '../data/portfolioData';

interface IntroScreenProps {
  onComplete: () => void;
}

const INTRO_PARTICLES = [
  { id: 1, top: '16%', left: '18%', size: 8, delay: '0s', color: 'bg-[#3987FF]/55' },
  { id: 2, top: '24%', left: '80%', size: 7, delay: '0.6s', color: 'bg-[#9B6DFF]/55' },
  { id: 3, top: '74%', left: '16%', size: 7, delay: '1.2s', color: 'bg-[#35D9E8]/60' },
  { id: 4, top: '70%', left: '82%', size: 9, delay: '0.3s', color: 'bg-[#3987FF]/50' },
  { id: 5, top: '44%', left: '10%', size: 6, delay: '1.0s', color: 'bg-[#9B6DFF]/50' },
  { id: 6, top: '38%', left: '88%', size: 6, delay: '1.5s', color: 'bg-[#35D9E8]/55' },
  { id: 7, top: '84%', left: '46%', size: 5, delay: '0.9s', color: 'bg-[#16C784]/50' },
  { id: 8, top: '14%', left: '52%', size: 6, delay: '1.4s', color: 'bg-[#3987FF]/50' },
];

export default function IntroScreen({ onComplete }: IntroScreenProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const totalDuration = prefersReducedMotion ? 1100 : 3400;
    const timer = window.setTimeout(() => {
      onComplete();
    }, totalDuration);
    return () => window.clearTimeout(timer);
  }, [onComplete, prefersReducedMotion]);

  return (
    <motion.div
      key="cinematic-intro"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }}
      exit={{
        opacity: 0,
        y: prefersReducedMotion ? 0 : -56,
        scale: prefersReducedMotion ? 1 : 1.02,
        transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] },
      }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#EAF5FF] via-[#FFFFFF] to-[#EFE9FF] px-6 select-none"
      aria-label="Portfolio Introduction"
    >
      {/* Soft electric blue, purple, and cyan radial glows */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none absolute -top-20 -left-24 h-[440px] w-[440px] rounded-full bg-[#3987FF]/18 blur-3xl animate-gradient-ambient"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 h-[440px] w-[440px] rounded-full bg-[#9B6DFF]/18 blur-3xl animate-gradient-ambient"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-[320px] w-[320px] rounded-full bg-[#35D9E8]/14 blur-3xl"
      />

      {/* Floating light particles */}
      {!prefersReducedMotion &&
        INTRO_PARTICLES.map((particle) => (
          <span
            key={particle.id}
            aria-hidden="true"
            style={{
              top: particle.top,
              left: particle.left,
              width: particle.size,
              height: particle.size,
              animationDelay: particle.delay,
            }}
            className={`pointer-events-none absolute rounded-full ${particle.color} animate-particle-drift`}
          />
        ))}

      {/* Core Minimal Composition: ONLY Profile Photograph + HASSNAIN ALI */}
      <div className="relative z-10 flex flex-col items-center gap-9">
        <motion.div
          initial={
            prefersReducedMotion
              ? { opacity: 0 }
              : { opacity: 0, y: 64, scale: 0.9, rotateX: 18, rotateY: -10 }
          }
          animate={
            prefersReducedMotion
              ? { opacity: 1 }
              : { opacity: 1, y: 0, scale: 1, rotateX: 0, rotateY: 0 }
          }
          transition={{ duration: 0.95, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          style={{ perspective: 1000 }}
          className="relative"
        >
          <motion.div
            animate={
              prefersReducedMotion
                ? undefined
                : {
                    y: [0, -10, 0],
                    rotateY: [-2.5, 2.5, -2.5],
                    rotateX: [1.5, -1.5, 1.5],
                  }
            }
            transition={{
              duration: 4.6,
              delay: 0.9,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{ transformStyle: 'preserve-3d' }}
            className="relative flex h-48 w-48 sm:h-56 sm:w-56 items-center justify-center"
          >
            {/* Soft blue-purple-cyan luminous halo */}
            <div
              aria-hidden="true"
              className="absolute inset-2 rounded-full bg-gradient-to-tr from-[#3987FF]/40 via-[#9B6DFF]/30 to-[#35D9E8]/40 blur-xl"
            />

            {/* Animated colorful circular outline drawing around image */}
            <svg
              aria-hidden="true"
              viewBox="0 0 240 240"
              className="pointer-events-none absolute -inset-3 h-[calc(100%+24px)] w-[calc(100%+24px)] -rotate-90"
            >
              <defs>
                <linearGradient id="introRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#3987FF" />
                  <stop offset="50%" stopColor="#9B6DFF" />
                  <stop offset="100%" stopColor="#35D9E8" />
                </linearGradient>
              </defs>
              <circle
                cx="120"
                cy="120"
                r="116"
                fill="none"
                stroke="rgba(57, 135, 255, 0.16)"
                strokeWidth="1.5"
              />
              <motion.circle
                cx="120"
                cy="120"
                r="116"
                fill="none"
                stroke="url(#introRingGrad)"
                strokeWidth="2.5"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0.4 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{
                  pathLength: { duration: 1.5, delay: 0.4, ease: [0.16, 1, 0.3, 1] },
                  opacity: { duration: 0.4, delay: 0.4 },
                }}
              />
            </svg>

            {/* Portrait Frame */}
            <div className="relative h-full w-full rounded-full p-1.5 bg-gradient-to-tr from-[#3987FF] via-[#9B6DFF] to-[#35D9E8] shadow-[0_24px_60px_rgba(57,135,255,0.28)]">
              <div className="h-full w-full overflow-hidden rounded-full bg-white ring-4 ring-white">
                <img
                  src={PROFILE_INFO.portraitImage}
                  alt={PROFILE_INFO.displayName}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-[50%_20%]"
                />
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Left-to-Right Name Reveal + Light Sweep */}
        <div className="relative overflow-hidden py-2 px-3">
          <h1
            className="relative flex flex-wrap items-center justify-center gap-x-4 text-center font-['Plus_Jakarta_Sans'] font-extrabold tracking-[0.14em]"
            style={{ fontSize: 'clamp(1.85rem, 4.8vw, 3.5rem)' }}
          >
            <span className="overflow-hidden inline-block">
              <motion.span
                initial={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { x: '-105%', opacity: 0 }
                }
                animate={{ x: '0%', opacity: 1 }}
                transition={{
                  duration: 0.85,
                  delay: prefersReducedMotion ? 0.1 : 0.75,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="inline-block text-[#17233D]"
              >
                HASSNAIN
              </motion.span>
            </span>

            <span className="overflow-hidden inline-block">
              <motion.span
                initial={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { x: '-105%', opacity: 0 }
                }
                animate={{ x: '0%', opacity: 1 }}
                transition={{
                  duration: 0.85,
                  delay: prefersReducedMotion ? 0.2 : 1.0,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="inline-block bg-gradient-to-r from-[#2563EB] via-[#9B6DFF] to-[#16C784] bg-clip-text text-transparent"
              >
                ALI
              </motion.span>
            </span>
          </h1>

          {!prefersReducedMotion && (
            <span
              aria-hidden="true"
              style={{ animationDelay: '1.55s' }}
              className="pointer-events-none absolute inset-y-0 left-0 w-28 bg-gradient-to-r from-transparent via-[#35D9E8]/45 to-transparent opacity-0 animate-shimmer-sweep"
            />
          )}
        </div>
      </div>
    </motion.div>
  );
}
