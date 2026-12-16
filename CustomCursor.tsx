import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';

const INTERACTIVE_SELECTOR =
  'a, button, input, textarea, select, [role="tab"], [data-interactive="true"]';

export default function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const smoothX = useSpring(cursorX, { stiffness: 420, damping: 32, mass: 0.4 });
  const smoothY = useSpring(cursorY, { stiffness: 420, damping: 32, mass: 0.4 });

  useEffect(() => {
    if (prefersReducedMotion || typeof window === 'undefined') {
      setEnabled(false);
      return;
    }

    const mediaQuery = window.matchMedia('(pointer: fine)');
    const updateEnabled = () => setEnabled(mediaQuery.matches);
    updateEnabled();

    mediaQuery.addEventListener('change', updateEnabled);
    return () => mediaQuery.removeEventListener('change', updateEnabled);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!enabled) return;

    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setVisible((prev) => (prev ? prev : true));

      const target = e.target as HTMLElement | null;
      const interactive = Boolean(target?.closest(INTERACTIVE_SELECTOR));
      setIsHoveringInteractive((prev) => (prev === interactive ? prev : interactive));
    };

    const handleMouseLeave = () => {
      setVisible(false);
      setIsHoveringInteractive(false);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [enabled, cursorX, cursorY]);

  if (!enabled || !visible) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x: smoothX,
        y: smoothY,
        translateX: '-50%',
        translateY: '-50%',
      }}
      animate={{
        scale: isHoveringInteractive ? 1.55 : 1,
      }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className={`pointer-events-none fixed left-0 top-0 z-[90] flex h-8 w-8 items-center justify-center rounded-full border transition-colors duration-200 ${
        isHoveringInteractive
          ? 'border-[#16C784] bg-[#16C784]/14 shadow-[0_0_22px_rgba(22,199,132,0.45)]'
          : 'border-[#3987FF]/65 bg-[#3987FF]/8 shadow-[0_0_16px_rgba(57,135,255,0.22)]'
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full transition-colors duration-200 ${
          isHoveringInteractive ? 'bg-[#16C784]' : 'bg-[#3987FF]'
        }`}
      />
    </motion.div>
  );
}
