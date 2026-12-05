import { useEffect, useRef, useState } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useMotionValue,
  useInView,
} from 'motion/react';
import { Dumbbell } from 'lucide-react';

export function ResilientImage({ src, alt, className = '', fallbackTitle = '' }) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-zinc-900 via-zinc-950 to-orange-950/30 border border-white/10 p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Dumbbell className="w-8 h-8 text-orange-500/70 mb-2" />
        <span className="text-xs font-medium text-zinc-400">{fallbackTitle || alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[3px] origin-left z-[70] bg-gradient-to-r from-orange-600 via-orange-400 to-amber-300 shadow-[0_0_12px_rgba(249,115,22,0.8)]"
    />
  );
}

export function CursorGlow() {
  const [enabled, setEnabled] = useState(false);
  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);
  const smoothX = useSpring(mouseX, { stiffness: 280, damping: 28 });
  const smoothY = useSpring(mouseY, { stiffness: 280, damping: 28 });

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!mq.matches || reduce.matches) return undefined;

    setEnabled(true);
    const onMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x: smoothX,
        y: smoothY,
        translateX: '-50%',
        translateY: '-50%',
      }}
      className="pointer-events-none fixed top-0 left-0 z-[60] hidden lg:block"
    >
      <div className="w-72 h-72 rounded-full bg-orange-500/[0.08] blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5 rounded-full border border-orange-400/50 bg-orange-500/10" />
    </motion.div>
  );
}

export function IntroLoader({ onComplete }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = setTimeout(() => {
      setVisible(false);
      if (onComplete) onComplete();
    }, reduce ? 150 : 1050);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#08080A] px-6"
          aria-label="Loading Power House Gym"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center gap-5"
          >
            {/* Animated Barbell Pulse Emblem */}
            <div className="relative flex items-center justify-center">
              <motion.div
                animate={{ scale: [1, 1.3, 1], opacity: [0.45, 0.1, 0.45] }}
                transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute w-24 h-24 rounded-full bg-orange-500/20 blur-xl"
              />
              <motion.svg
                width="84"
                height="40"
                viewBox="0 0 84 40"
                fill="none"
                animate={{ scale: [1, 1.06, 1] }}
                transition={{ duration: 0.85, repeat: Infinity, ease: 'easeInOut' }}
                aria-hidden="true"
              >
                <rect x="4" y="8" width="7" height="24" rx="2" fill="#F97316" />
                <rect x="13" y="4" width="8" height="32" rx="2" fill="#F59E0B" />
                <rect x="21" y="18" width="42" height="4" rx="2" fill="#FAFAFA" />
                <rect x="63" y="4" width="8" height="32" rx="2" fill="#F59E0B" />
                <rect x="73" y="8" width="7" height="24" rx="2" fill="#F97316" />
              </motion.svg>
            </div>

            <div className="text-center">
              <p className="font-display text-4xl sm:text-5xl tracking-wider text-white">
                POWER HOUSE <span className="text-orange-500">GYM</span>
              </p>
              <p className="text-xs tracking-[0.22em] uppercase text-zinc-400 mt-1">
                KPHB · Kukatpally · Hyderabad
              </p>
            </div>

            <div className="w-44 h-[2px] bg-zinc-800 overflow-hidden rounded-full">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="h-full bg-gradient-to-r from-orange-500 to-amber-400"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function MagneticButton({
  children,
  onClick,
  href,
  target,
  rel,
  className = '',
  type = 'button',
  ariaLabel,
}) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 320, damping: 22 });
  const springY = useSpring(y, { stiffness: 320, damping: 22 });

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
    const offsetY = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
    x.set(offsetX);
    y.set(offsetY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const motionProps = {
    ref,
    style: { x: springX, y: springY },
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    whileTap: { scale: 0.97 },
    className: `inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 transition-shadow duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#08080A] ${className}`,
  };

  if (href) {
    return (
      <motion.a {...motionProps} href={href} target={target} rel={rel} aria-label={ariaLabel} onClick={onClick}>
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button {...motionProps} type={type} onClick={onClick} aria-label={ariaLabel}>
      {children}
    </motion.button>
  );
}

export function TiltCard({ children, className = '', onClick }) {
  const ref = useRef(null);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useSpring(rotateX, { stiffness: 260, damping: 22 });
  const springY = useSpring(rotateY, { stiffness: 260, damping: 22 });

  const handleMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rotateX.set(-py * 7);
    rotateY.set(px * 7);
  };

  const handleLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={onClick}
      style={{
        rotateX: springX,
        rotateY: springY,
        transformPerspective: 900,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function AnimatedCounter({ value, decimals = 0, suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return undefined;
    const duration = 1100;
    const start = performance.now();
    let frameId;

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(value * eased);
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, value]);

  const formatted = decimals > 0 ? display.toFixed(decimals) : Math.round(display).toLocaleString('en-IN');

  return (
    <span ref={ref} className="tabular-nums">
      {formatted}
      {suffix}
    </span>
  );
}

export function DiagonalDivider({
  flip = false,
  fromSurface = 'bg-[#08080A]',
  toSurface = 'bg-[#0C0C10]',
}) {
  return (
    <div aria-hidden="true" className={`relative w-full h-10 sm:h-14 overflow-hidden pointer-events-none ${toSurface}`}>
      <div
        className={`absolute inset-0 ${fromSurface} ${
          flip
            ? '[clip-path:polygon(0_0,100%_0,100%_30%,0_100%)]'
            : '[clip-path:polygon(0_0,100%_0,100%_100%,0_30%)]'
        }`}
      />
      <div
        className={`absolute inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-orange-500/40 to-transparent ${
          flip ? 'top-1/2 -rotate-[1.2deg]' : 'top-1/2 rotate-[1.2deg]'
        }`}
      />
    </div>
  );
}

export function MarqueeStrip({ words }) {
  const items = [...words, ...words, ...words, ...words];
  return (
    <div className="relative w-full overflow-hidden border-y border-white/10 bg-[#0E0E12] py-4 select-none">
      <div className="animate-marquee items-center gap-10">
        {items.map((word, idx) => (
          <div key={`${word}-${idx}`} className="flex items-center gap-10 shrink-0">
            <span
              className={`font-display text-3xl sm:text-5xl tracking-wider ${
                idx % 2 === 0 ? 'text-white' : 'text-outline-amber'
              }`}
            >
              {word}
            </span>
            <span className="text-orange-500 text-xl" aria-hidden="true">
              •
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
