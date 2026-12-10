import { motion, useReducedMotion } from 'motion/react';
import { Reveal, WOLET_EASE } from '../MotionPrimitives';

export default function HowItWorksSection() {
  const prefersReduced = useReducedMotion();

  const steps = [
    {
      num: '01',
      title: 'Set your pickup',
      desc: 'Enter where you are in Colombo, Gampaha, or Kalutara, or tap to locate yourself.',
    },
    {
      num: '02',
      title: 'Choose your ride',
      desc: 'Pick a Tuk for short lanes, a Mini car or Car for comfort, or a Van for your group.',
    },
    {
      num: '03',
      title: 'Meet your driver',
      desc: 'Follow your verified driver-partner in real time and pay with cash, card, or wallet.',
    },
  ];

  return (
    <section className="bg-[var(--paper)] text-[var(--navy)] wolet-section-pad">
      <div className="wolet-container space-y-14 sm:space-y-16">
        <Reveal>
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--wolet-blue)]">
              How it works
            </p>
            <h2 className="wolet-section-h2 text-[var(--navy)]">
              Three quick steps to your ride.
            </h2>
          </div>
        </Reveal>

        <div className="relative">
          {/* Dashed Blue SVG Line drawing itself on scroll (Desktop) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 40"
            preserveAspectRatio="none"
            className="hidden md:block w-full h-10 mb-6 pointer-events-none"
            fill="none"
          >
            <motion.path
              d="M24 20H976"
              stroke="#0152A7"
              strokeWidth="2.5"
              strokeDasharray="8 8"
              strokeLinecap="round"
              initial={prefersReduced ? { pathLength: 1 } : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.85, ease: WOLET_EASE }}
            />
            <circle cx="24" cy="20" r="5" fill="#0152A7" />
            <circle cx="355" cy="20" r="5" fill="#0152A7" />
            <circle cx="688" cy="20" r="5" fill="#0152A7" />
          </svg>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
            {steps.map((step, idx) => (
              <Reveal key={step.num} delay={idx * 0.08}>
                <div className="space-y-3">
                  <p className="font-display font-extrabold text-6xl sm:text-7xl leading-none tracking-[-0.04em] text-[var(--wolet-blue)] tabular-nums">
                    {step.num}
                  </p>
                  <h3 className="font-display font-extrabold text-xl sm:text-2xl text-[var(--navy)]">
                    {step.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[var(--muted-light)] leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
