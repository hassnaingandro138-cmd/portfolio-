import { motion, useReducedMotion } from 'framer-motion';
import { Globe, Smartphone, Sparkles, Cpu, Layout, Terminal } from 'lucide-react';
import { SERVICES_DATA, ServiceItem } from '../data/portfolioData';

const SERVICE_ICONS: Record<ServiceItem['iconKey'], typeof Globe> = {
  globe: Globe,
  smartphone: Smartphone,
  sparkles: Sparkles,
  cpu: Cpu,
  layout: Layout,
  terminal: Terminal,
};

const SERVICE_COLOR_THEMES = [
  {
    iconBg: 'bg-gradient-to-br from-[#3987FF]/18 to-[#35D9E8]/18 text-[#2563EB]',
    bar: 'bg-gradient-to-r from-[#3987FF] to-[#35D9E8]',
    glow: 'bg-[#3987FF]/12',
  },
  {
    iconBg: 'bg-gradient-to-br from-[#9B6DFF]/18 to-[#3987FF]/16 text-[#7C4DFF]',
    bar: 'bg-gradient-to-r from-[#9B6DFF] to-[#3987FF]',
    glow: 'bg-[#9B6DFF]/12',
  },
  {
    iconBg: 'bg-gradient-to-br from-[#35D9E8]/22 to-[#3987FF]/14 text-[#0891B2]',
    bar: 'bg-gradient-to-r from-[#35D9E8] to-[#3987FF]',
    glow: 'bg-[#35D9E8]/14',
  },
];

export default function ServicesSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-gradient-to-b from-[#EAF5FF] via-[#F5F9FF] to-[#FFFFFF] py-20 sm:py-24"
    >
      {/* Subtle Purple & Cyan Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 -left-24 h-80 w-80 rounded-full bg-[#3987FF]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-16 -right-24 h-80 w-80 rounded-full bg-[#9B6DFF]/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="max-w-2xl"
        >
          <p className="text-sm font-semibold text-[#7C4DFF]">What I Build</p>
          <h2
            className="mt-2 font-bold tracking-tight text-[#17233D] [text-wrap:balance]"
            style={{ fontSize: 'clamp(1.75rem, 3vw, 2.35rem)' }}
          >
            Services &amp; Focus Areas
          </h2>
          <p className="mt-3 text-base text-[#17233D]/74 leading-relaxed">
            Delivering clean, responsive web builds and thoughtful AI-assisted web experiences tailored to modern digital needs.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES_DATA.map((service, index) => {
            const Icon = SERVICE_ICONS[service.iconKey];
            const palette = SERVICE_COLOR_THEMES[index % SERVICE_COLOR_THEMES.length];

            return (
              <motion.div
                key={service.id}
                data-interactive="true"
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: prefersReducedMotion ? 0 : index * 0.06,
                }}
                whileHover={
                  prefersReducedMotion
                    ? undefined
                    : { y: -6, rotateX: 2, rotateY: -2, scale: 1.01 }
                }
                style={{ perspective: 900 }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-3xl bg-white/95 backdrop-blur-md p-7 shadow-[0_14px_38px_rgba(23,35,61,0.05)] border-2 border-[#3987FF]/12 transition-all duration-300 hover:border-[#16C784] hover:shadow-[0_22px_48px_rgba(22,199,132,0.2)]"
              >
                {/* Colorful subtle corner glow -> turns soft emerald on hover */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none -top-12 -right-12 absolute h-32 w-32 rounded-full blur-2xl transition-colors duration-300 ${palette.glow} group-hover:bg-[#16C784]/18`}
                />

                <div className="relative z-10">
                  <div className="flex items-center justify-between">
                    <div
                      style={{ animationDelay: `${index * 0.45}s` }}
                      className={`flex h-14 w-14 items-center justify-center rounded-2xl transition-all duration-300 group-hover:bg-[#16C784] group-hover:text-[#05291B] group-hover:scale-110 group-hover:rotate-3 animate-float-gentle ${palette.iconBg}`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="font-['JetBrains_Mono'] text-xs font-semibold tabular-nums text-[#17233D]/35 transition-colors duration-300 group-hover:text-[#0F9D68]">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-[#17233D] transition-colors duration-300 group-hover:text-[#0F9D68]">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#17233D]/74">
                    {service.description}
                  </p>
                </div>

                <div className="relative z-10 mt-6 pt-4 border-t border-[#17233D]/8">
                  <span
                    className={`inline-block h-1 w-10 rounded-full transition-all duration-300 group-hover:w-20 ${palette.bar} group-hover:from-[#16C784] group-hover:to-[#16C784]`}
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
