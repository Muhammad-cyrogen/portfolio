'use client';

import {
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion';
import * as Icons from 'lucide-react';
import { useEffect, useRef, useState, type ReactNode } from 'react';

export function DynamicIcon({
  name,
  className = 'w-5 h-5',
}: {
  name: string;
  className?: string;
}) {
  const IconComp = (
    Icons as unknown as Record<string, React.ComponentType<{ className?: string }>>
  )[name];
  if (!IconComp) return <Icons.Sparkles className={className} />;
  return <IconComp className={className} />;
}

/** 2px Emerald top scroll reading progress bar */
export function ReadingProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2px] z-[60] origin-left pointer-events-none"
      style={{
        scaleX,
        background:
          'linear-gradient(90deg, var(--accent-primary), var(--accent-bright), var(--accent-tertiary))',
      }}
    />
  );
}

/** Glassmorphic card with Desktop Cursor Spotlight 1px emerald border glow */
export function SpotlightCard({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);
  const reduced = useReducedMotion();

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (reduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  }

  const spotlightBg = useMotionTemplate`radial-gradient(280px circle at ${mouseX}px ${mouseY}px, var(--accent-glow), transparent 75%)`;

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        mouseX.set(-300);
        mouseY.set(-300);
      }}
      className={`group relative overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-color)] bg-[var(--bg-card)] backdrop-blur-md transition-all duration-300 hover:border-[var(--border-strong)] ${className}`}
      style={{ boxShadow: 'var(--shadow-card)' }}
    >
      {!reduced && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ background: spotlightBg }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

/** Subtle 3-4px magnetic pull CTA button (desktop only) */
export function MagneticButton({
  children,
  className = '',
  href,
  onClick,
  target,
  rel,
}: {
  children: ReactNode;
  className?: string;
  href?: string;
  onClick?: () => void;
  target?: string;
  rel?: string;
}) {
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 18 });
  const springY = useSpring(y, { stiffness: 260, damping: 18 });

  function onMouseMove(e: React.MouseEvent<HTMLElement>) {
    if (reduced || window.innerWidth < 768) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const dy = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    x.set(dx * 4);
    y.set(dy * 4);
  }

  function onMouseLeave() {
    x.set(0);
    y.set(0);
  }

  if (href) {
    return (
      <motion.a
        href={href}
        target={target}
        rel={rel}
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        style={reduced ? undefined : { x: springX, y: springY }}
        className={className}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      type="button"
      onClick={onClick}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={reduced ? undefined : { x: springX, y: springY }}
      className={className}
    >
      {children}
    </motion.button>
  );
}

/** GPU-accelerated scroll reveal wrapper */
export function ScrollReveal({
  children,
  delay = 0,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();
  if (reduced) return <div className={className}>{children}</div>;

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** CountUp stat display (e.g. "15+" -> animates 0..15 + "+") */
export function CountUpValue({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduced = useReducedMotion();
  const match = value.match(/^(\d+)(.*)$/);
  const target = match ? parseInt(match[1], 10) : null;
  const suffix = match ? match[2] : '';

  const [display, setDisplay] = useState<string>(value);

  useEffect(() => {
    if (!inView || target === null || reduced) return;
    let frame = 0;
    const totalFrames = 28;
    const timer = setInterval(() => {
      frame++;
      const progress = Math.min(1, frame / totalFrames);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * target);
      setDisplay(`${current}${suffix}`);
      if (frame >= totalFrames) clearInterval(timer);
    }, 24);
    return () => clearInterval(timer);
  }, [inView, target, suffix, reduced]);

  return (
    <span ref={ref} className="font-mono tabular-nums">
      {display}
    </span>
  );
}
