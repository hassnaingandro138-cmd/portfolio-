import { motion, useReducedMotion } from 'framer-motion';
import { BookOpen, Code2, Database, Sparkles, Layers } from 'lucide-react';
import { LEARNING_JOURNEY } from '../data/portfolioData';

const TIMELINE_ICONS = [BookOpen, Code2, Database, Sparkles, Layers];

const TIMELINE_ACCENTS = [
  'border-[#3987FF] text-[#2563EB] shadow-[0_0_18px_rgba(57,135,255,0.32)]',
  'border-[#9B6DFF] text-[#7C4DFF] shadow-[0_0_18px_rgba(155,109,255,0.32)]',
  'border-[#35D9E8] text-[#0891B2] shadow-[0_0_18px_rgba(53,217,232,0.32)]',
];

export default function ExperienceSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-gradient-to-b from-[#EAF5FF] via-[#F7FAFF] to-[#FFFFFF] py-20 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 right-0 h-80 w-80 rounded-full bg-[#9B6DFF]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-16 -left-20 h-80 w-80 rounded-full bg-[#3987FF]/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="max-w-2xl"
        >
          <p className="text-sm font-semibold text-[#7C4DFF]">Learning &amp; Growth</p>
          <h2
            className="mt-2 font-bold tracking-tight text-[#17233D] [text-wrap:balance]"
            style={{ fontSize: 'clamp(1.75rem, 3vw, 2.35rem)' }}
          >
            Experience &amp; Learning Journey
          </h2>
          <p className="mt-3 text-base text-[#17233D]/74 leading-relaxed">
            A transparent timeline of my technical certification, self-driven coding practice, Python &amp; Pandas exploration, and personal AI &amp; web builds.
          </p>
        </motion.div>

        <div className="relative mt-14">
          {/* Animated vertical timeline rail (Electric Blue -> Purple -> Cyan) */}
          <div
            aria-hidden="true"
            className="absolute left-5 top-2 bottom-2 w-[2px] bg-[#3987FF]/18 md:left-1/2 md:-translate-x-1/2"
          />
          <motion.div
            aria-hidden="true"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            style={{ originY: 0 }}
            className="absolute left-5 top-2 bottom-2 w-[2px] bg-gradient-to-b from-[#3987FF] via-[#9B6DFF] to-[#35D9E8] md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-10">
            {LEARNING_JOURNEY.map((item, index) => {
              const Icon = TIMELINE_ICONS[index % TIMELINE_ICONS.length];
              const accent = TIMELINE_ACCENTS[index % TIMELINE_ACCENTS.length];
              const isLeft = index % 2 === 0;

              return (
                <motion.div
                  key={item.id}
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.55,
                    delay: prefersReducedMotion ? 0 : index * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`group/row relative flex flex-col md:flex-row md:items-center ${
                    isLeft ? 'md:justify-start' : 'md:justify-end'
                  }`}
                >
                  {/* Structural Timeline Node */}
                  <div
                    aria-hidden="true"
                    className={`absolute left-5 top-6 z-10 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full bg-white border-2 transition-all duration-300 group-hover/row:border-[#16C784] group-hover/row:text-[#0F9D68] group-hover/row:shadow-[0_0_22px_rgba(22,199,132,0.45)] group-hover/row:scale-110 md:left-1/2 md:top-1/2 md:-translate-y-1/2 ${accent}`}
                  >
                    <Icon className="h-4 w-4 animate-float-gentle" />
                  </div>

                  {/* Colorful Glass Card with Emerald Hover */}
                  <div
                    className={`ml-14 md:ml-0 md:w-[calc(50%-2.5rem)] ${
                      isLeft ? 'md:pr-2' : 'md:pl-2'
                    }`}
                  >
                    <motion.div
                      data-interactive="true"
                      whileHover={
                        prefersReducedMotion
                          ? undefined
                          : { y: -4, rotateX: 1.5, rotateY: isLeft ? 1.5 : -1.5 }
                      }
                      style={{ perspective: 900 }}
                      className="rounded-3xl bg-white/90 backdrop-blur-md p-6 sm:p-7 shadow-[0_14px_38px_rgba(23,35,61,0.06)] border-2 border-[#3987FF]/12 transition-all duration-300 hover:border-[#16C784] hover:shadow-[0_20px_46px_rgba(22,199,132,0.2)]"
                    >
                      <p className="text-xs font-semibold tracking-wide text-[#2563EB] transition-colors duration-300 group-hover/row:text-[#0F9D68]">
                        {item.phase}
                      </p>
                      <h3 className="mt-1.5 text-lg sm:text-xl font-bold text-[#17233D] transition-colors duration-300 group-hover/row:text-[#0F9D68]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-[#17233D]/60">
                        {item.subtitle}
                      </p>
                      <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#17233D]/78">
                        {item.description}
                      </p>
                      <div className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#7C4DFF] transition-colors duration-300 group-hover/row:text-[#0F9D68]">
                        {item.highlights.map((tag, tagIdx) => (
                          <span key={tag} className="inline-flex items-center gap-2.5">
                            <span>{tag}</span>
                            {tagIdx < item.highlights.length - 1 && (
                              <span aria-hidden="true" className="text-[#17233D]/30">
                                ·
                              </span>
                            )}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
