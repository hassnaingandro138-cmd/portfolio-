import { useState, useEffect, useRef } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from 'framer-motion';
import {
  Mail,
  MessageCircle,
  Github,
  MapPin,
  Copy,
  Check,
  Send,
  AlertCircle,
  ArrowUpRight,
  Loader2,
  CheckCircle2,
} from 'lucide-react';
import { PROFILE_INFO } from '../data/portfolioData';

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const DRAFT_STORAGE_KEY = 'hassnain_contact_draft_v1';

const CONTACT_PARTICLES = [
  { id: 1, top: '12%', left: '8%', size: 7, delay: '0s', color: 'bg-[#3987FF]/55' },
  { id: 2, top: '22%', left: '92%', size: 6, delay: '0.8s', color: 'bg-[#9B6DFF]/55' },
  { id: 3, top: '78%', left: '6%', size: 8, delay: '1.3s', color: 'bg-[#35D9E8]/60' },
  { id: 4, top: '85%', left: '88%', size: 7, delay: '0.4s', color: 'bg-[#3987FF]/50' },
  { id: 5, top: '52%', left: '50%', size: 5, delay: '1.6s', color: 'bg-[#9B6DFF]/50' },
];

export default function ContactSection() {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const subjectInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState<FormData>(() => {
    try {
      const saved = window.localStorage.getItem(DRAFT_STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved) as FormData;
      }
    } catch {
      // Ignore storage access errors
    }
    return { name: '', email: '', subject: '', message: '' };
  });

  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [focusedField, setFocusedField] = useState<keyof FormData | null>(null);
  const [isSending, setIsSending] = useState(false);
  const [submitBanner, setSubmitBanner] = useState<'error' | 'sent' | 'failed' | null>(null);
  const [serverNote, setServerNote] = useState<string>('');
  const [preparedPayload, setPreparedPayload] = useState<FormData | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);
  const [locationNotice, setLocationNotice] = useState(false);

  const pointerX = useMotionValue(300);
  const pointerY = useMotionValue(240);
  const smoothX = useSpring(pointerX, { stiffness: 90, damping: 24 });
  const smoothY = useSpring(pointerY, { stiffness: 90, damping: 24 });

  useEffect(() => {
    try {
      window.localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(formData));
    } catch {
      // Ignore storage errors
    }
  }, [formData]);

  useEffect(() => {
    const handlePrefill = (event: Event) => {
      const customEvent = event as CustomEvent<string>;
      if (customEvent.detail) {
        setFormData((prev) => ({
          ...prev,
          subject: customEvent.detail,
        }));
        setPreparedPayload(null);
        setSubmitBanner(null);
      }
    };
    window.addEventListener('portfolio:prefill-subject', handlePrefill);
    return () => window.removeEventListener('portfolio:prefill-subject', handlePrefill);
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    pointerX.set(e.clientX - rect.left);
    pointerY.set(e.clientY - rect.top);
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    const name = formData.name.trim();
    const email = formData.email.trim();
    const subject = formData.subject.trim();
    const message = formData.message.trim();

    if (name.length < 2 || name.length > 100) {
      nextErrors.name =
        name.length < 2
          ? 'Please enter your full name (at least 2 characters).'
          : 'Full name cannot exceed 100 characters.';
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!email || email.length > 254 || email.includes('..') || !emailPattern.test(email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (subject.length < 3 || subject.length > 150) {
      nextErrors.subject =
        subject.length < 3
          ? 'Please add a subject (at least 3 characters).'
          : 'Subject cannot exceed 150 characters.';
    }

    if (message.length < 10 || message.length > 4000) {
      nextErrors.message =
        message.length < 10
          ? 'Please write your message (at least 10 characters).'
          : 'Message cannot exceed 4000 characters.';
    }

    return nextErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSending) return;

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setSubmitBanner('error');
      setServerNote('');
      setPreparedPayload(null);
      return;
    }

    const cleanPayload: FormData = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      subject: formData.subject.trim(),
      message: formData.message.trim(),
    };

    setSubmitBanner(null);
    setServerNote('');
    setIsSending(true);
    setPreparedPayload(cleanPayload);

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 15000);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        signal: controller.signal,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...cleanPayload,
          website: honeypot,
        }),
      });

      const contentType = response.headers.get('content-type') || '';
      const data = contentType.includes('application/json')
        ? ((await response.json().catch(() => ({}))) as {
            ok?: boolean;
            message?: string;
            fieldErrors?: FormErrors;
          })
        : {};

      if (response.ok && data.ok === true) {
        setSubmitBanner('sent');
        setServerNote('');
        setPreparedPayload(null);
        setFormData({ name: '', email: '', subject: '', message: '' });
        setHoneypot('');
        setErrors({});
        try {
          window.localStorage.removeItem(DRAFT_STORAGE_KEY);
        } catch {
          // Ignore storage errors
        }
        window.setTimeout(() => {
          setSubmitBanner((prev) => (prev === 'sent' ? null : prev));
        }, 9000);
      } else if (response.status === 400 && data.fieldErrors && Object.keys(data.fieldErrors).length > 0) {
        setErrors(data.fieldErrors);
        setServerNote(data.message || 'All required fields must be valid before sending your message.');
        setSubmitBanner('error');
      } else {
        setServerNote(
          data.message ||
            `The server returned an unexpected response (HTTP ${response.status}). Please try again or use Email App / WhatsApp below.`
        );
        setSubmitBanner('failed');
      }
    } catch (error) {
      const isTimeout = error instanceof Error && error.name === 'AbortError';
      setServerNote(
        isTimeout
          ? 'The request timed out before the server responded. Please try again or use Email App / WhatsApp below.'
          : 'Unable to reach the contact server. Please check your connection and try again, or use Email App / WhatsApp below.'
      );
      setSubmitBanner('failed');
    } finally {
      window.clearTimeout(timeoutId);
      setIsSending(false);
    }
  };

  const handleCopyEmail = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(PROFILE_INFO.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const buildFormattedText = (payload: FormData) =>
    `Hello Hassnain,\n\nName: ${payload.name}\nEmail: ${payload.email}\nSubject: ${payload.subject}\n\nMessage:\n${payload.message}`;

  const activeFallbackPayload: FormData | null =
    preparedPayload ??
    (formData.name.trim() || formData.email.trim() || formData.subject.trim() || formData.message.trim()
      ? {
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject: formData.subject.trim(),
          message: formData.message.trim(),
        }
      : null);

  const handleCopyFormatted = async () => {
    if (!activeFallbackPayload) return;
    const text = buildFormattedText(activeFallbackPayload);
    try {
      await navigator.clipboard.writeText(text);
      setCopiedMessage(true);
      window.setTimeout(() => setCopiedMessage(false), 2200);
    } catch {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        setCopiedMessage(true);
        window.setTimeout(() => setCopiedMessage(false), 2200);
      } catch {
        // Ignore clipboard errors
      }
    }
  };

  const buildMailtoHref = (payload: FormData) => {
    const subject = encodeURIComponent(payload.subject);
    const body = encodeURIComponent(buildFormattedText(payload));
    return `mailto:${PROFILE_INFO.email}?subject=${subject}&body=${body}`;
  };

  const buildWhatsAppHref = (payload?: FormData) => {
    const text = payload
      ? buildFormattedText(payload)
      : 'Hello Hassnain, I visited your portfolio and would like to connect regarding a project.';
    return `https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`;
  };

  const handleGithubCardClick = () => {
    setFormData((prev) => ({
      ...prev,
      subject: 'GitHub & Source Code Request',
    }));
    setErrors((prev) => ({ ...prev, subject: undefined }));
    setSubmitBanner(null);
    subjectInputRef.current?.focus();
  };

  const handleLocationCardClick = () => {
    setLocationNotice(true);
    window.setTimeout(() => setLocationNotice(false), 2600);
  };

  const handleClearForm = () => {
    setFormData({ name: '', email: '', subject: '', message: '' });
    setErrors({});
    setPreparedPayload(null);
    setSubmitBanner(null);
    try {
      window.localStorage.removeItem(DRAFT_STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      className="relative overflow-hidden bg-gradient-to-b from-[#EAF5FF] via-[#F2F7FF] to-[#EFE9FF]/55 py-24 sm:py-28"
    >
      {/* Bright Animated Blue, Purple & Cyan Ambient Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -left-24 h-[440px] w-[440px] rounded-full bg-[#3987FF]/15 blur-3xl animate-gradient-ambient"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 h-[460px] w-[460px] rounded-full bg-[#9B6DFF]/15 blur-3xl animate-gradient-ambient"
      />

      {/* Mouse-Following Soft Ambient Glow (Desktop) */}
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          style={{
            x: smoothX,
            y: smoothY,
            translateX: '-50%',
            translateY: '-50%',
          }}
          className="pointer-events-none hidden lg:block absolute left-0 top-0 h-80 w-80 rounded-full bg-[#35D9E8]/14 blur-3xl"
        />
      )}

      {/* Floating Geometric Shapes */}
      {!prefersReducedMotion && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-16 right-[10%] h-14 w-14 rounded-2xl border border-[#3987FF]/30 bg-white/40 backdrop-blur-xs rotate-12 animate-float-slow"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-20 left-[6%] h-10 w-10 rounded-full border-2 border-dashed border-[#9B6DFF]/35 animate-spin-slow"
          />
          <div
            aria-hidden="true"
            style={{ animationDelay: '1.2s' }}
            className="pointer-events-none absolute top-1/2 left-[46%] h-8 w-8 rounded-lg border border-[#35D9E8]/35 rotate-45 animate-float-gentle hidden xl:block"
          />
        </>
      )}

      {/* Subtle Moving Light Particles */}
      {!prefersReducedMotion &&
        CONTACT_PARTICLES.map((p) => (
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

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* LEFT SIDE: Heading & 4 Animated Contact Cards */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="text-sm font-semibold text-[#2563EB]">Get In Touch</p>
              <h2
                className="mt-2 font-extrabold tracking-tight text-[#17233D] [text-wrap:balance]"
                style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.55rem)' }}
              >
                Let&apos;s Create Something Amazing Together
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#17233D]/74">
                Have an idea or project in mind? Reach out through any channel below or send me a direct message.
              </p>
            </motion.div>

            {/* 4 Animated Contact Cards (Blue/Purple/Cyan default -> Emerald Hover) */}
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {/* 1. Email Card */}
              <motion.a
                data-interactive="true"
                href={`mailto:${PROFILE_INFO.email}`}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: 0.05 }}
                whileHover={
                  prefersReducedMotion
                    ? undefined
                    : { y: -4, rotateX: 2, rotateY: -2 }
                }
                style={{ perspective: 900 }}
                className="group relative flex items-center justify-between gap-4 rounded-2xl bg-white/90 backdrop-blur-md p-5 shadow-[0_12px_32px_rgba(23,35,61,0.06)] border-2 border-[#3987FF]/14 transition-all duration-300 hover:border-[#16C784] hover:shadow-[0_18px_42px_rgba(22,199,132,0.2)]"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#3987FF]/12 text-[#2563EB] transition-all duration-300 group-hover:bg-[#16C784] group-hover:text-[#05291B] group-hover:scale-105 group-hover:rotate-3">
                    <Mail className="h-6 w-6 animate-float-gentle" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-base font-bold text-[#17233D] group-hover:text-[#0F9D68] transition-colors duration-300">
                      Email
                    </h3>
                    <p className="mt-0.5 text-xs text-[#17233D]/68 truncate">
                      {PROFILE_INFO.email}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  title="Copy email"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF5FF] text-[#17233D]/75 transition-colors hover:bg-[#16C784] hover:text-[#05291B] cursor-pointer"
                >
                  {copiedEmail ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                </button>
              </motion.a>

              {/* 2. WhatsApp Card */}
              <motion.a
                data-interactive="true"
                href={buildWhatsAppHref()}
                target="_blank"
                rel="noopener noreferrer"
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: 0.1 }}
                whileHover={
                  prefersReducedMotion
                    ? undefined
                    : { y: -4, rotateX: 2, rotateY: -2 }
                }
                style={{ perspective: 900 }}
                className="group relative flex items-center justify-between gap-4 rounded-2xl bg-white/90 backdrop-blur-md p-5 shadow-[0_12px_32px_rgba(23,35,61,0.06)] border-2 border-[#9B6DFF]/14 transition-all duration-300 hover:border-[#16C784] hover:shadow-[0_18px_42px_rgba(22,199,132,0.2)]"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div
                    style={{ animationDelay: '0.4s' }}
                    className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#9B6DFF]/14 text-[#7C4DFF] transition-all duration-300 group-hover:bg-[#16C784] group-hover:text-[#05291B] group-hover:scale-105 group-hover:-rotate-3"
                  >
                    <MessageCircle className="h-6 w-6 animate-float-gentle" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-base font-bold text-[#17233D] group-hover:text-[#0F9D68] transition-colors duration-300">
                      WhatsApp
                    </h3>
                    <p className="mt-0.5 text-xs text-[#17233D]/68 truncate">
                      Start a quick project conversation
                    </p>
                  </div>
                </div>
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF5FF] text-[#17233D]/70 transition-colors group-hover:bg-[#16C784] group-hover:text-[#05291B]">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </motion.a>

              {/* 3. GitHub Card */}
              <motion.button
                data-interactive="true"
                type="button"
                onClick={handleGithubCardClick}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: 0.15 }}
                whileHover={
                  prefersReducedMotion
                    ? undefined
                    : { y: -4, rotateX: 2, rotateY: -2 }
                }
                style={{ perspective: 900 }}
                className="group relative flex w-full items-center justify-between gap-4 rounded-2xl bg-white/90 backdrop-blur-md p-5 text-left shadow-[0_12px_32px_rgba(23,35,61,0.06)] border-2 border-[#35D9E8]/20 transition-all duration-300 hover:border-[#16C784] hover:shadow-[0_18px_42px_rgba(22,199,132,0.2)] cursor-pointer"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div
                    style={{ animationDelay: '0.8s' }}
                    className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#35D9E8]/16 text-[#0891B2] transition-all duration-300 group-hover:bg-[#16C784] group-hover:text-[#05291B] group-hover:scale-105 group-hover:rotate-3"
                  >
                    <Github className="h-6 w-6 animate-float-gentle" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-base font-bold text-[#17233D] group-hover:text-[#0F9D68] transition-colors duration-300">
                      GitHub
                    </h3>
                    <p className="mt-0.5 text-xs text-[#17233D]/68 truncate">
                      Request repositories &amp; project code
                    </p>
                  </div>
                </div>
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF5FF] text-[#17233D]/70 transition-colors group-hover:bg-[#16C784] group-hover:text-[#05291B]">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </motion.button>

              {/* 4. Location Card */}
              <motion.button
                data-interactive="true"
                type="button"
                onClick={handleLocationCardClick}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: 0.2 }}
                whileHover={
                  prefersReducedMotion
                    ? undefined
                    : { y: -4, rotateX: 2, rotateY: -2 }
                }
                style={{ perspective: 900 }}
                className="group relative flex w-full items-center justify-between gap-4 rounded-2xl bg-white/90 backdrop-blur-md p-5 text-left shadow-[0_12px_32px_rgba(23,35,61,0.06)] border-2 border-[#3987FF]/14 transition-all duration-300 hover:border-[#16C784] hover:shadow-[0_18px_42px_rgba(22,199,132,0.2)] cursor-pointer"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div
                    style={{ animationDelay: '1.2s' }}
                    className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#3987FF]/12 text-[#2563EB] transition-all duration-300 group-hover:bg-[#16C784] group-hover:text-[#05291B] group-hover:scale-105 group-hover:-rotate-3"
                  >
                    <MapPin className="h-6 w-6 animate-float-gentle" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-base font-bold text-[#17233D] group-hover:text-[#0F9D68] transition-colors duration-300">
                      {PROFILE_INFO.location}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#17233D]/68 truncate">
                      {locationNotice
                        ? 'Available for local & remote work'
                        : 'Open to remote & local collaborations'}
                    </p>
                  </div>
                </div>
              </motion.button>
            </div>
          </div>

          {/* RIGHT SIDE: Bright White Glassmorphism Contact Form Card */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex"
          >
            <div className="relative flex w-full flex-col justify-between overflow-hidden rounded-3xl bg-white/90 backdrop-blur-xl p-7 sm:p-10 shadow-[0_24px_60px_rgba(23,35,61,0.08)] border-2 border-[#3987FF]/16 transition-colors duration-300 hover:border-[#16C784]/45">
              {/* Subtle top-right blue-purple glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none -top-16 -right-16 absolute h-48 w-48 rounded-full bg-gradient-to-br from-[#3987FF]/14 to-[#9B6DFF]/14 blur-2xl"
              />

              <div className="relative z-10">
                <h3 className="text-2xl font-bold text-[#17233D]">Send Me a Message</h3>
                <p className="mt-1.5 text-sm text-[#17233D]/68">
                  Fill out the form below to send your message directly to{' '}
                  <span className="font-medium text-[#2563EB]">{PROFILE_INFO.email}</span>.
                </p>

                <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-6">
                  {/* Anti-spam honeypot field (hidden from human visitors) */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="contact-website">Website</label>
                    <input
                      id="contact-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    {/* Full Name */}
                    <div className="relative">
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-semibold text-[#17233D]"
                      >
                        Full Name
                      </label>
                      <div className="relative mt-2">
                        <input
                          id="contact-name"
                          type="text"
                          value={formData.name}
                          onFocus={() => setFocusedField('name')}
                          onBlur={() => setFocusedField(null)}
                          onChange={(e) => {
                            setFormData((prev) => ({ ...prev, name: e.target.value }));
                            if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                            if (submitBanner === 'error' || submitBanner === 'failed') {
                              setSubmitBanner(null);
                            }
                          }}
                          placeholder="e.g. Ahmed Raza"
                          className={`w-full rounded-xl bg-[#EAF5FF]/65 px-4 py-3.5 text-sm text-[#17233D] placeholder:text-[#17233D]/40 border transition-all duration-200 focus:bg-white focus:outline-none ${
                            errors.name
                              ? 'border-red-500'
                              : 'border-[#3987FF]/18 focus:border-[#16C784]'
                          }`}
                        />
                        <span
                          aria-hidden="true"
                          className={`pointer-events-none absolute bottom-0 left-2 right-2 h-[2px] rounded-full bg-gradient-to-r from-[#3987FF] via-[#16C784] to-[#9B6DFF] transition-transform duration-300 origin-center ${
                            focusedField === 'name' ? 'scale-x-100' : 'scale-x-0'
                          }`}
                        />
                      </div>
                      {errors.name && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    {/* Email Address */}
                    <div className="relative">
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-semibold text-[#17233D]"
                      >
                        Email Address
                      </label>
                      <div className="relative mt-2">
                        <input
                          id="contact-email"
                          type="email"
                          value={formData.email}
                          onFocus={() => setFocusedField('email')}
                          onBlur={() => setFocusedField(null)}
                          onChange={(e) => {
                            setFormData((prev) => ({ ...prev, email: e.target.value }));
                            if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                            if (submitBanner === 'error' || submitBanner === 'failed') {
                              setSubmitBanner(null);
                            }
                          }}
                          placeholder="you@example.com"
                          className={`w-full rounded-xl bg-[#EAF5FF]/65 px-4 py-3.5 text-sm text-[#17233D] placeholder:text-[#17233D]/40 border transition-all duration-200 focus:bg-white focus:outline-none ${
                            errors.email
                              ? 'border-red-500'
                              : 'border-[#3987FF]/18 focus:border-[#16C784]'
                          }`}
                        />
                        <span
                          aria-hidden="true"
                          className={`pointer-events-none absolute bottom-0 left-2 right-2 h-[2px] rounded-full bg-gradient-to-r from-[#3987FF] via-[#16C784] to-[#9B6DFF] transition-transform duration-300 origin-center ${
                            focusedField === 'email' ? 'scale-x-100' : 'scale-x-0'
                          }`}
                        />
                      </div>
                      {errors.email && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="relative">
                    <label
                      htmlFor="contact-subject"
                      className="block text-sm font-semibold text-[#17233D]"
                    >
                      Subject
                    </label>
                    <div className="relative mt-2">
                      <input
                        ref={subjectInputRef}
                        id="contact-subject"
                        type="text"
                        value={formData.subject}
                        onFocus={() => setFocusedField('subject')}
                        onBlur={() => setFocusedField(null)}
                        onChange={(e) => {
                          setFormData((prev) => ({ ...prev, subject: e.target.value }));
                          if (errors.subject) setErrors((prev) => ({ ...prev, subject: undefined }));
                          if (submitBanner === 'error' || submitBanner === 'failed') {
                            setSubmitBanner(null);
                          }
                        }}
                        placeholder="Website build, AI integration, or collaboration"
                        className={`w-full rounded-xl bg-[#EAF5FF]/65 px-4 py-3.5 text-sm text-[#17233D] placeholder:text-[#17233D]/40 border transition-all duration-200 focus:bg-white focus:outline-none ${
                          errors.subject
                            ? 'border-red-500'
                            : 'border-[#3987FF]/18 focus:border-[#16C784]'
                        }`}
                      />
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none absolute bottom-0 left-2 right-2 h-[2px] rounded-full bg-gradient-to-r from-[#3987FF] via-[#16C784] to-[#9B6DFF] transition-transform duration-300 origin-center ${
                          focusedField === 'subject' ? 'scale-x-100' : 'scale-x-0'
                        }`}
                      />
                    </div>
                    {errors.subject && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.subject}</span>
                      </p>
                    )}
                  </div>

                  {/* Message */}
                  <div className="relative">
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-semibold text-[#17233D]"
                    >
                      Message
                    </label>
                    <div className="relative mt-2">
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={formData.message}
                        onFocus={() => setFocusedField('message')}
                        onBlur={() => setFocusedField(null)}
                        onChange={(e) => {
                          setFormData((prev) => ({ ...prev, message: e.target.value }));
                          if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                          if (submitBanner === 'error' || submitBanner === 'failed') {
                            setSubmitBanner(null);
                          }
                        }}
                        placeholder="Tell me about your project idea, timeline, or goals..."
                        className={`w-full resize-y rounded-xl bg-[#EAF5FF]/65 px-4 py-3.5 text-sm text-[#17233D] placeholder:text-[#17233D]/40 border transition-all duration-200 focus:bg-white focus:outline-none ${
                          errors.message
                            ? 'border-red-500'
                            : 'border-[#3987FF]/18 focus:border-[#16C784]'
                        }`}
                      />
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none absolute bottom-1.5 left-2 right-2 h-[2px] rounded-full bg-gradient-to-r from-[#3987FF] via-[#16C784] to-[#9B6DFF] transition-transform duration-300 origin-center ${
                          focusedField === 'message' ? 'scale-x-100' : 'scale-x-0'
                        }`}
                      />
                    </div>
                    {errors.message && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  {/* Submit Button (Blue-Purple Gradient -> Emerald Hover) */}
                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <motion.button
                      type="submit"
                      disabled={isSending}
                      whileHover={prefersReducedMotion || isSending ? undefined : { scale: 1.02, y: -1 }}
                      whileTap={prefersReducedMotion || isSending ? undefined : { scale: 0.98 }}
                      className="group inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#7C4DFF] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_rgba(57,135,255,0.28)] transition-all duration-300 hover:from-[#16C784] hover:to-[#0FA96E] hover:text-[#05291B] hover:shadow-[0_16px_34px_rgba(22,199,132,0.36)] disabled:opacity-75 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#17233D]"
                    >
                      {isSending ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>Sending Message...</span>
                        </>
                      ) : (
                        <>
                          <span>Send Message</span>
                          <Send className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                        </>
                      )}
                    </motion.button>

                    {(formData.name || formData.email || formData.subject || formData.message) && (
                      <button
                        type="button"
                        onClick={handleClearForm}
                        className="text-xs font-semibold text-[#17233D]/60 hover:text-[#0F9D68] transition-colors cursor-pointer"
                      >
                        Clear Draft
                      </button>
                    )}
                  </div>
                </form>

                {/* Honest Delivery Feedback */}
                <AnimatePresence mode="wait">
                  {submitBanner === 'error' && (
                    <motion.div
                      key="error-feedback"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      className="mt-6 flex items-start gap-3 rounded-2xl bg-red-50 p-4 border border-red-200 text-red-800"
                    >
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                      <div>
                        <p className="text-sm font-bold">Please review the highlighted fields</p>
                        <p className="mt-0.5 text-xs text-red-700">
                          {serverNote || 'All required fields must be valid before sending your message.'}
                        </p>
                      </div>
                    </motion.div>
                  )}

                  {submitBanner === 'sent' && (
                    <motion.div
                      key="sent-feedback"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      className="mt-6 flex items-start gap-3 rounded-2xl bg-[#EAF5FF] p-5 border border-[#16C784]/55"
                    >
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0F9D68]" />
                      <div>
                        <p className="text-sm font-bold text-[#17233D]">
                          Message sent successfully! I&apos;ll get back to you soon.
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#17233D]/75">
                          Delivered via mail service to{' '}
                          <span className="font-semibold text-[#0F9D68]">{PROFILE_INFO.email}</span>.
                        </p>
                      </div>
                    </motion.div>
                  )}

                  {submitBanner === 'failed' && activeFallbackPayload && (
                    <motion.div
                      key="failed-feedback"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      className="mt-6 rounded-2xl bg-red-50/90 p-5 border border-red-200"
                    >
                      <div className="flex items-start gap-3">
                        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                        <div>
                          <p className="text-sm font-bold text-red-900">
                            Message could not be sent. Please try again.
                          </p>
                          {serverNote && serverNote !== 'Message could not be sent. Please try again.' && (
                            <p className="mt-1 text-xs leading-relaxed text-red-800/85">
                              {serverNote}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="mt-4 flex flex-wrap items-center gap-3">
                        <a
                          href={buildMailtoHref(activeFallbackPayload)}
                          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#7C4DFF] px-4 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:from-[#16C784] hover:to-[#0FA96E] hover:text-[#05291B]"
                        >
                          <Mail className="h-4 w-4" />
                          <span>Open in Email App</span>
                        </a>

                          <a
                            href={buildWhatsAppHref(activeFallbackPayload)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#17233D] border border-[#3987FF]/20 transition-colors hover:border-[#16C784] hover:text-[#0F9D68]"
                          >
                            <MessageCircle className="h-4 w-4 text-[#0F9D68]" />
                            <span>Send via WhatsApp</span>
                          </a>

                          <button
                            type="button"
                            onClick={handleCopyFormatted}
                            className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#17233D] border border-[#3987FF]/20 transition-colors hover:border-[#16C784] hover:text-[#0F9D68] cursor-pointer"
                          >
                            {copiedMessage ? (
                              <>
                                <Check className="h-4 w-4 text-[#0F9D68]" />
                                <span>Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-4 w-4" />
                                <span>Copy Message</span>
                              </>
                            )}
                          </button>
                        </div>
                      </motion.div>
                    )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
