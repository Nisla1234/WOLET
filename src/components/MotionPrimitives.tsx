import { ReactNode, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'motion/react';
import { ArrowRight, Compass } from 'lucide-react';

export const WOLET_EASE = [0.22, 1, 0.36, 1] as const;

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function Reveal({ children, className = '', delay = 0 }: RevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.6,
        delay,
        ease: WOLET_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface PillLinkProps {
  to: string;
  children: ReactNode;
  variant?: 'primary' | 'outline-blue' | 'outline-light' | 'blue';
  className?: string;
  showArrow?: boolean;
  onClick?: () => void;
}

export function PillLink({
  to,
  children,
  variant = 'primary',
  className = '',
  showArrow = true,
  onClick,
}: PillLinkProps) {
  const base =
    'group relative overflow-hidden inline-flex items-center justify-center gap-2.5 rounded-full font-semibold text-sm sm:text-base px-6 sm:px-7 min-h-[48px] active:scale-[0.98] transition-[color,border-color,transform] duration-300 whitespace-nowrap shrink-0';

  const variants: Record<NonNullable<PillLinkProps['variant']>, string> = {
    primary: 'bg-[var(--wolet-yellow)] text-[var(--navy)]',
    'outline-blue':
      'border border-white/45 text-white hover:border-[var(--wolet-yellow)] hover:text-[var(--navy)]',
    'outline-light':
      'border border-[var(--wolet-blue)] text-[var(--wolet-blue)] hover:text-white',
    blue: 'bg-[var(--wolet-blue)] text-white',
  };

  const slideFill: Record<NonNullable<PillLinkProps['variant']>, string> = {
    primary: 'bg-[var(--yellow-dark)]',
    'outline-blue': 'bg-[var(--wolet-yellow)]',
    'outline-light': 'bg-[var(--wolet-blue)]',
    blue: 'bg-[var(--blue-dark)]',
  };

  const content = (
    <>
      <span
        aria-hidden="true"
        className={`absolute inset-0 -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${slideFill[variant]}`}
      />
      <span className="relative z-10 inline-flex items-center gap-2.5">
        <span>{children}</span>
        {showArrow && (
          <ArrowRight
            strokeWidth={1.75}
            className="w-4 h-4 shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1"
          />
        )}
      </span>
    </>
  );

  if (to.startsWith('#')) {
    return (
      <a href={to} onClick={onClick} className={`${base} ${variants[variant]} ${className}`}>
        {content}
      </a>
    );
  }

  return (
    <Link to={to} onClick={onClick} className={`${base} ${variants[variant]} ${className}`}>
      {content}
    </Link>
  );
}

export function TopRunningBar() {
  const items = [
    'Rides across Sri Lanka',
    'Verified driver-partners',
    'Transparent fares',
    '24/7 support',
  ];

  const renderTrack = (hidden = false) => (
    <div className="flex items-center shrink-0" aria-hidden={hidden || undefined}>
      {items.map((text, idx) => (
        <div key={idx} className="flex items-center shrink-0">
          <span className="text-xs font-bold uppercase tracking-[0.08em] text-[var(--navy)] whitespace-nowrap px-4">
            {text}
          </span>
          <span
            aria-hidden="true"
            className="w-1.5 h-1.5 rounded-full bg-[var(--navy)]/60 shrink-0"
          />
        </div>
      ))}
    </div>
  );

  return (
    <div
      className="wolet-marquee-host bg-[var(--wolet-yellow)] text-[var(--navy)] overflow-hidden py-2 border-b border-[var(--yellow-dark)] select-none"
      aria-label="WOLET service highlights"
    >
      <div className="wolet-marquee-left">
        {renderTrack(false)}
        {renderTrack(true)}
        {renderTrack(true)}
        {renderTrack(true)}
      </div>
    </div>
  );
}

export function BigRunningBar() {
  const prefersReduced = useReducedMotion();
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 45, stiffness: 300 });
  const shiftTop = useTransform(smoothVelocity, [-1800, 1800], [-36, 36]);
  const shiftBottom = useTransform(smoothVelocity, [-1800, 1800], [36, -36]);

  const rowOne = ['RIDE', 'DRIVE', 'ARRIVE'];
  const rowTwo = ['COLOMBO', 'KANDY', 'GALLE', 'NEGOMBO', 'JAFFNA'];

  const renderRow = (items: string[], outline: boolean, hidden = false) => (
    <div className="flex items-center shrink-0" aria-hidden={hidden || undefined}>
      {items.map((word, idx) => (
        <div key={idx} className="flex items-center shrink-0">
          <span
            className={`font-display font-extrabold uppercase tracking-[-0.03em] text-4xl sm:text-6xl lg:text-7xl whitespace-nowrap px-5 sm:px-8 ${
              outline ? 'wolet-text-outline-blue' : 'text-[var(--wolet-blue)]'
            }`}
          >
            {word}
          </span>
          <span
            aria-hidden="true"
            className="w-2.5 h-2.5 rounded-full bg-[var(--wolet-blue)] shrink-0"
          />
        </div>
      ))}
    </div>
  );

  return (
    <section
      aria-label="Sri Lankan cities and movement"
      className="bg-[var(--paper)] border-b border-[rgba(11,37,69,0.10)] py-10 sm:py-14 overflow-hidden select-none wolet-marquee-host"
    >
      <motion.div
        style={prefersReduced ? undefined : { x: shiftTop }}
        className="mb-4 sm:mb-6"
      >
        <div className="wolet-marquee-left">
          {renderRow(rowOne, false, false)}
          {renderRow(rowOne, false, true)}
          {renderRow(rowOne, false, true)}
          {renderRow(rowOne, false, true)}
        </div>
      </motion.div>

      <motion.div style={prefersReduced ? undefined : { x: shiftBottom }}>
        <div className="wolet-marquee-right">
          {renderRow(rowTwo, true, false)}
          {renderRow(rowTwo, true, true)}
          {renderRow(rowTwo, true, true)}
        </div>
      </motion.div>
    </section>
  );
}

interface AnimatedCounterProps {
  value?: number;
  placeholder: string;
  suffix?: string;
}

export function AnimatedCounter({ value, placeholder, suffix = '' }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.35 });
  const prefersReduced = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (typeof value !== 'number') return;
    if (prefersReduced) {
      setDisplay(value);
      return;
    }
    if (!isInView) return;

    let frame = 0;
    const duration = 2000;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [isInView, value, prefersReduced]);

  if (typeof value !== 'number') {
    return (
      <motion.span
        ref={ref}
        initial={prefersReduced ? false : { opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: WOLET_EASE }}
        className="tabular-nums inline-block"
      >
        {placeholder}
      </motion.span>
    );
  }

  return (
    <span ref={ref} className="tabular-nums">
      {display.toLocaleString('en-US')}
      {suffix}
    </span>
  );
}

interface SafeImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  loading?: 'lazy' | 'eager';
  fetchPriority?: 'high' | 'low' | 'auto';
  fallbackTitle?: string;
}

export function SafeImage({
  src,
  alt,
  width,
  height,
  className = '',
  loading = 'lazy',
  fetchPriority,
  fallbackTitle = 'WOLET Sri Lanka',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full bg-[var(--wolet-blue)] flex flex-col items-center justify-center p-6 text-center text-white"
      >
        <Compass strokeWidth={1.75} className="w-7 h-7 text-[var(--wolet-yellow)] mb-2" />
        <span className="text-sm font-medium">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={loading}
      decoding="async"
      fetchPriority={fetchPriority}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
