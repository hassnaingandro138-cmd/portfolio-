import { useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Download, Printer, X, Mail, MapPin, GraduationCap } from 'lucide-react';
import { CORE_CAPABILITIES, PROFILE_INFO, PROJECTS_DATA } from '../data/portfolioData';

interface CvModalProps {
  open: boolean;
  onClose: () => void;
}

export default function CvModal({ open, onClose }: CvModalProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (open) {
      window.addEventListener('keydown', handleKey);
    }
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  const getEmbeddedPortraitUrl = async (): Promise<string> => {
    try {
      const response = await fetch(PROFILE_INFO.portraitImage);
      const blob = await response.blob();
      return await new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () =>
          resolve(
            typeof reader.result === 'string'
              ? reader.result
              : `${window.location.origin}${PROFILE_INFO.portraitImage}`
          );
        reader.onerror = () =>
          resolve(`${window.location.origin}${PROFILE_INFO.portraitImage}`);
        reader.readAsDataURL(blob);
      });
    } catch {
      return `${window.location.origin}${PROFILE_INFO.portraitImage}`;
    }
  };

  const handleDownloadHtmlResume = async () => {
    const photoSrc = await getEmbeddedPortraitUrl();
    const htmlContent = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Hassnain Ali - Resume</title>
  <style>
    body { font-family: Arial, sans-serif; color: #17233D; max-width: 780px; margin: 40px auto; padding: 0 24px; line-height: 1.6; }
    .header { display: flex; align-items: center; gap: 20px; padding-bottom: 18px; border-bottom: 2px solid #EAF5FF; }
    .avatar { width: 92px; height: 92px; border-radius: 50%; object-fit: cover; object-position: 50% 20%; border: 3px solid #3987FF; flex-shrink: 0; }
    h1 { margin: 0; font-size: 28px; color: #17233D; }
    .role { color: #2563EB; font-weight: bold; margin-top: 4px; }
    .meta { color: #475569; font-size: 14px; margin-top: 6px; }
    h2 { font-size: 16px; border-bottom: 2px solid #3987FF; padding-bottom: 4px; margin-top: 26px; }
    ul { padding-left: 20px; }
  </style>
</head>
<body>
  <div class="header">
    <img src="${photoSrc}" alt="Hassnain Ali" class="avatar" />
    <div>
      <h1>HASSNAIN ALI</h1>
      <div class="role">AI Developer | Web Developer | Python Developer</div>
      <div class="meta">Karachi, Pakistan · ${PROFILE_INFO.email}</div>
    </div>
  </div>

  <h2>Profile Summary</h2>
  <p>${PROFILE_INFO.aboutParagraphs.join(' ')}</p>

  <h2>Education &amp; Certification</h2>
  <ul>
    <li>Matriculation — Completed</li>
    <li>Intermediate — Continuing</li>
    <li>Diploma in Information Technology (DIT) — Certified</li>
  </ul>

  <h2>Core Skills</h2>
  <p>${CORE_CAPABILITIES.map((c) => c.name).join(' · ')}</p>

  <h2>Project Categories</h2>
  <ul>
    ${PROJECTS_DATA.map((p) => `<li><strong>${p.title}</strong> — ${p.shortDescription}</li>`).join('\n    ')}
  </ul>
</body>
</html>`;

    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Hassnain_Ali_CV.html';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#17233D]/55 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cv-modal-title"
        >
          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 sm:p-9 shadow-2xl border border-[#3987FF]/18"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close CV preview"
              className="absolute right-5 top-5 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#EAF5FF] text-[#17233D] transition-colors hover:bg-[#16C784] hover:text-[#05291B] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#16C784]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex flex-col sm:flex-row sm:items-center gap-5 pr-12">
              <div
                data-interactive="true"
                className="group h-24 w-24 shrink-0 overflow-hidden rounded-full p-1 bg-gradient-to-tr from-[#3987FF] via-[#9B6DFF] to-[#35D9E8] shadow-[0_10px_26px_rgba(57,135,255,0.25)] transition-all duration-300 hover:from-[#16C784] hover:via-[#16C784] hover:to-[#35D9E8] hover:shadow-[0_12px_28px_rgba(22,199,132,0.3)]"
              >
                <div className="h-full w-full overflow-hidden rounded-full bg-white ring-2 ring-white">
                  <img
                    src={PROFILE_INFO.portraitImage}
                    alt={PROFILE_INFO.displayName}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-[50%_20%]"
                  />
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-[#2563EB]">Curriculum Vitae</p>
                <h2 id="cv-modal-title" className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#17233D]">
                  {PROFILE_INFO.name}
                </h2>
                <p className="mt-1 text-sm font-semibold text-[#7C4DFF]">
                  AI Developer · Web Developer · Python Developer
                </p>

                <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs sm:text-sm text-[#17233D]/70">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[#2563EB]" />
                    {PROFILE_INFO.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Mail className="h-3.5 w-3.5 text-[#7C4DFF]" />
                    {PROFILE_INFO.email}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-6 border-t border-[#17233D]/10 pt-6">
              <div>
                <h3 className="text-sm font-bold text-[#17233D]">Education &amp; Certification</h3>
                <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#17233D]/80">
                  <span className="inline-flex items-center gap-1.5">
                    <GraduationCap className="h-4 w-4 text-[#2563EB]" />
                    Matric Completed
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>Intermediate Continuing</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold text-[#7C4DFF]">DIT Certified</span>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-bold text-[#17233D]">Technical Skills</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#17233D]/78">
                  {CORE_CAPABILITIES.map((c) => c.name).join(' · ')}
                </p>
              </div>

              <div>
                <h3 className="text-sm font-bold text-[#17233D]">Featured Projects</h3>
                <ul className="mt-2.5 space-y-2 text-sm text-[#17233D]/78">
                  {PROJECTS_DATA.map((p) => (
                    <li key={p.id}>
                      <span className="font-semibold text-[#17233D]">{p.title}</span> — {p.shortDescription}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#17233D]/10 pt-6">
              <button
                type="button"
                onClick={handleDownloadHtmlResume}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#7C4DFF] px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:from-[#16C784] hover:to-[#0FA96E] hover:text-[#05291B] cursor-pointer"
              >
                <Download className="h-4 w-4" />
                <span>Download CV File</span>
              </button>

              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 rounded-xl bg-[#EAF5FF] px-5 py-3 text-sm font-semibold text-[#17233D] transition-colors hover:bg-[#16C784]/18 hover:text-[#0F9D68] cursor-pointer"
              >
                <Printer className="h-4 w-4" />
                <span>Print / Save PDF</span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
