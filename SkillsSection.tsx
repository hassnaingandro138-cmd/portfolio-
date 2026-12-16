import { motion, useReducedMotion } from 'framer-motion';
import {
  Code2,
  Palette,
  MonitorSmartphone,
  Globe,
  BrainCircuit,
  Braces,
  GitBranch,
  Terminal,
  Table2,
  FileSpreadsheet,
} from 'lucide-react';
import { SKILLS_DATA } from '../data/portfolioData';

const SKILL_ICONS: Record<string, typeof Code2> = {
  code: Code2,
  palette: Palette,
  monitor: MonitorSmartphone,
  globe: Globe,
  brain: BrainCircuit,
  braces: Braces,
  git: GitBranch,
  terminal: Terminal,
  table: Table2,
  file: FileSpreadsheet,
};

const SKILL_PALETTES = [
  {
    icon: 'bg-[#3987FF]/12 text-[#2563EB]',
    bar: 'from-[#3987FF] to-[#35D9E8]',
    text: 'text-[#2563EB]',
  },
  {
    icon: 'bg-[#9B6DFF]/14 text-[#7C4DFF]',
    bar: 'from-[#9B6DFF] to-[#3987FF]',
    text: 'text-[#7C4DFF]',
  },
  {
    icon: 'bg-[#35D9E8]/16 text-[#0891B2]',
    bar: 'from-[#35D9E8] to-[#3987FF]',
    text: 'text-[#0891B2]',
  },
];

export default function SkillsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-gradient-to-b from-[#FFFFFF] via-[#F2F7FF] to-[#EAF5FF] py-20 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 right-10 h-72 w-72 rounded-full bg-[#35D9E8]/12 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="max-w-2xl"
        >
          <p className="text-sm font-semibold text-[#2563EB]">Technical Toolkit</p>
          <h2
            className="mt-2 font-bold tracking-tight text-[#17233D] [text-wrap:balance]"
            style={{ fontSize: 'clamp(1.75rem, 3vw, 2.35rem)' }}
          >
            Skills Dashboard
          </h2>
          <p className="mt-3 text-base text-[#17233D]/74 leading-relaxed">
            Honest snapshot of my current capabilities across web fundamentals, AI development workflows, Python scripting, and productivity tools.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILLS_DATA.map((skill, index) => {
            const Icon = SKILL_ICONS[skill.iconKey] || Code2;
            const palette = SKILL_PALETTES[index % SKILL_PALETTES.length];

            return (
              <motion.div
                key={skill.id}
                data-interactive="true"
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: prefersReducedMotion ? 0 : index * 0.04,
                }}
                whileHover={
                  prefersReducedMotion
                    ? undefined
                    : { y: -4, rotateX: 2, rotateY: -2, scale: 1.01 }
                }
                style={{ perspective: 800 }}
                className="group rounded-3xl bg-white/95 backdrop-blur-md p-6 shadow-[0_12px_32px_rgba(23,35,61,0.05)] border-2 border-[#3987FF]/12 transition-all duration-300 hover:border-[#16C784] hover:shadow-[0_18px_40px_rgba(22,199,132,0.2)]"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div
                      style={{ animationDelay: `${index * 0.3}s` }}
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-all duration-300 group-hover:scale-110 group-hover:bg-[#16C784] group-hover:text-[#05291B] animate-float-gentle ${palette.icon}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-base font-bold text-[#17233D] truncate transition-colors duration-300 group-hover:text-[#0F9D68]">
                        {skill.name}
                      </h3>
                      <p className="text-xs text-[#17233D]/60 truncate">
                        {skill.category} · {skill.stage}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`font-['JetBrains_Mono'] text-xs font-semibold tabular-nums shrink-0 transition-colors duration-300 group-hover:text-[#0F9D68] ${palette.text}`}
                  >
                    {skill.percent}%
                  </span>
                </div>

                {/* Progress Bar (Blue/Purple/Cyan default -> Emerald on card hover) */}
                <div className="mt-5 h-2 w-full overflow-hidden rounded-full bg-[#EAF5FF]">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.9,
                      delay: prefersReducedMotion ? 0 : 0.1 + index * 0.04,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    style={{
                      width: `${skill.percent}%`,
                      originX: 0,
                    }}
                    className={`h-full rounded-full bg-gradient-to-r transition-all duration-300 ${palette.bar} group-hover:from-[#16C784] group-hover:to-[#0F9D68]`}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
