import { useState, useEffect, useRef } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  FolderCode,
  X,
  Sparkles,
  Code2,
  Cpu,
  Layers,
} from 'lucide-react';
import { PROJECTS_DATA, ProjectItem } from '../data/portfolioData';

const CATEGORIES = ['All', 'AI & Studio', 'Web & E-Commerce', 'Interactive'] as const;

interface TiltProjectCardProps {
  project: ProjectItem;
  index: number;
  hasImageError: boolean;
  onImageError: (id: string) => void;
  onSelect: (project: ProjectItem) => void;
  prefersReducedMotion: boolean | null;
}

function TiltProjectCard({
  project,
  index,
  hasImageError,
  onImageError,
  onSelect,
  prefersReducedMotion,
}: TiltProjectCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 220, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 220, damping: 24 });
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-5, 5]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [5, -5]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.article
      ref={cardRef}
      data-interactive="true"
      layout
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{
        duration: 0.55,
        delay: prefersReducedMotion ? 0 : index * 0.07,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={prefersReducedMotion ? undefined : { y: -8 }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={
        prefersReducedMotion
          ? undefined
          : { rotateX, rotateY, transformStyle: 'preserve-3d', perspective: 1000 }
      }
      className="group relative flex flex-col overflow-hidden rounded-3xl bg-white/95 backdrop-blur-md border-2 border-[#3987FF]/15 shadow-[0_14px_38px_rgba(23,35,61,0.06)] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-[#16C784] hover:shadow-[0_24px_56px_rgba(22,199,132,0.22)]"
    >
      {/* Sweeping Emerald Gradient Sheen Across Card on Hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 -translate-x-[130%] bg-gradient-to-r from-transparent via-[#16C784]/14 to-transparent skew-x-[-18deg] transition-transform duration-700 ease-out group-hover:translate-x-[130%]"
      />

      {/* Soft Emerald Top Aura on Hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-20 z-0 h-44 w-44 rounded-full bg-[#16C784]/0 blur-2xl transition-colors duration-300 group-hover:bg-[#16C784]/18"
      />

      {/* Large 4:3 Preview Media with Smooth Zoom */}
      <div className="relative z-10 aspect-[4/3] w-full overflow-hidden bg-[#EAF5FF]">
        {!hasImageError ? (
          <img
            src={project.image}
            alt={project.title}
            referrerPolicy="no-referrer"
            onError={() => onImageError(project.id)}
            className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#EAF5FF] via-[#EFE9FF] to-[#E6FAFC] p-6 text-center">
            <FolderCode className="h-10 w-10 text-[#2563EB] transition-colors duration-300 group-hover:text-[#0F9D68]" />
            <p className="mt-3 text-sm font-bold text-[#17233D]">{project.title}</p>
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="relative z-10 flex flex-1 flex-col justify-between p-6 sm:p-7">
        <div>
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#2563EB] transition-colors duration-300 group-hover:text-[#0F9D68]">
              <span>{project.category}</span>
              <span aria-hidden="true" className="text-[#17233D]/30">·</span>
              <span className="text-[#17233D]/60">{project.statusLabel}</span>
            </div>

            {/* Animated Tech Symbols (Blue/Purple default -> Emerald Hover) */}
            <div className="flex items-center gap-1.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#3987FF]/10 text-[#2563EB] transition-all duration-300 group-hover:bg-[#16C784]/16 group-hover:text-[#0F9D68] group-hover:rotate-6">
                <Sparkles className="h-3.5 w-3.5" />
              </span>
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#9B6DFF]/10 text-[#7C4DFF] transition-all duration-300 group-hover:bg-[#16C784]/16 group-hover:text-[#0F9D68] group-hover:-rotate-6">
                <Code2 className="h-3.5 w-3.5" />
              </span>
            </div>
          </div>

          <h3 className="mt-2.5 text-xl font-bold text-[#17233D] transition-colors duration-300 group-hover:text-[#0F9D68]">
            {project.title}
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-[#17233D]/75">
            {project.shortDescription}
          </p>
        </div>

        <div className="mt-6 pt-4 border-t border-[#17233D]/8">
          {/* Unboxed Tech Stack Metadata */}
          <div className="flex items-center gap-2 text-xs font-medium text-[#17233D]/65 transition-colors duration-300 group-hover:text-[#0F9D68]">
            <Cpu className="h-3.5 w-3.5 shrink-0 text-[#7C4DFF] transition-transform duration-300 group-hover:text-[#16C784] group-hover:scale-110" />
            <p className="truncate">{project.techStack.join(' · ')}</p>
          </div>

          <div className="mt-4 flex items-center justify-between">
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="inline-flex items-center gap-2 rounded-xl bg-[#EAF5FF] px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#17233D] transition-all duration-300 hover:bg-[#16C784] hover:text-[#05291B] group-hover:bg-[#16C784] group-hover:text-[#05291B] group-hover:shadow-[0_8px_20px_rgba(22,199,132,0.28)] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#16C784]"
            >
              <span>View Project Details</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function ProjectsSection() {
  const prefersReducedMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((project) => project.category === activeCategory);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleInquireAboutProject = (projectTitle: string) => {
    setSelectedProject(null);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    window.dispatchEvent(
      new CustomEvent('portfolio:prefill-subject', {
        detail: `Inquiry about ${projectTitle}`,
      })
    );
  };

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-gradient-to-b from-[#FFFFFF] via-[#F2F8FF] to-[#EAF5FF] py-20 sm:py-24"
    >
      {/* Bright Cyan & Purple Ambient Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 right-0 h-96 w-96 rounded-full bg-[#3987FF]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 -left-24 h-80 w-80 rounded-full bg-[#9B6DFF]/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="max-w-2xl"
          >
            <p className="text-sm font-semibold text-[#2563EB]">Selected Work</p>
            <h2
              className="mt-2 font-bold tracking-tight text-[#17233D] [text-wrap:balance]"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.35rem)' }}
            >
              Featured Projects
            </h2>
            <p className="mt-3 text-base text-[#17233D]/74 leading-relaxed">
              Practical builds across AI-powered studios, e-commerce interfaces, interactive browser games, and responsive web development.
            </p>
          </motion.div>

          {/* Interactive Filter Controls (Blue Active -> Emerald Hover) */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap items-center gap-1.5 rounded-2xl bg-white/90 p-1.5 shadow-sm border border-[#3987FF]/15"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-all duration-250 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#16C784] ${
                    isActive
                      ? 'bg-gradient-to-r from-[#2563EB] to-[#7C4DFF] text-white shadow-sm hover:from-[#16C784] hover:to-[#0FA96E] hover:text-[#05291B]'
                      : 'text-[#17233D]/70 hover:text-[#0F9D68] hover:bg-[#16C784]/12'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards Grid */}
        <motion.div
          layout
          className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3"
        >
          {filteredProjects.map((project, index) => (
            <TiltProjectCard
              key={project.id}
              project={project}
              index={index}
              hasImageError={Boolean(failedImages[project.id])}
              onImageError={(id) =>
                setFailedImages((prev) => ({ ...prev, [id]: true }))
              }
              onSelect={setSelectedProject}
              prefersReducedMotion={prefersReducedMotion}
            />
          ))}
        </motion.div>
      </div>

      {/* Project Detail Lightbox / Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#17233D]/55 backdrop-blur-sm p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white shadow-2xl border border-[#3987FF]/15"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[#17233D] shadow-md transition-colors hover:bg-[#16C784] hover:text-[#05291B] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#16C784]"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="aspect-[16/10] w-full overflow-hidden bg-[#EAF5FF]">
                {!failedImages[selectedProject.id] ? (
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [selectedProject.id]: true }))
                    }
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#EAF5FF] via-[#EFE9FF] to-[#E6FAFC] p-6 text-center">
                    <FolderCode className="h-12 w-12 text-[#2563EB]" />
                    <p className="mt-3 text-base font-bold text-[#17233D]">
                      {selectedProject.title}
                    </p>
                  </div>
                )}
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#2563EB]">
                  <span>{selectedProject.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#17233D]/60">{selectedProject.statusLabel}</span>
                </div>

                <h3
                  id="project-modal-title"
                  className="mt-2 text-2xl font-bold text-[#17233D]"
                >
                  {selectedProject.title}
                </h3>

                <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#17233D]/78">
                  {selectedProject.fullDescription}
                </p>

                <div className="mt-6">
                  <h4 className="flex items-center gap-2 text-sm font-bold text-[#17233D]">
                    <Layers className="h-4 w-4 text-[#7C4DFF]" />
                    <span>Key Highlights</span>
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {selectedProject.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-[#17233D]/78"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0F9D68]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-[#17233D]/10 pt-5 flex flex-wrap items-center justify-between gap-4">
                  <p className="text-xs font-medium text-[#17233D]/65">
                    Stack: {selectedProject.techStack.join(' · ')}
                  </p>
                  <button
                    type="button"
                    onClick={() => handleInquireAboutProject(selectedProject.title)}
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#7C4DFF] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:from-[#16C784] hover:to-[#0FA96E] hover:text-[#05291B] cursor-pointer"
                  >
                    <span>Discuss This Project</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
