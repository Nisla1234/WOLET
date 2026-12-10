import { motion, useReducedMotion } from 'motion/react';
import { PillLink, WOLET_EASE } from '../MotionPrimitives';
import PhoneMockup from '../PhoneMockup';
import AppStoreBadges from '../AppStoreBadges';

export default function HeroSection() {
  const prefersReduced = useReducedMotion();
  const words = [
    { text: 'Get', highlight: false },
    { text: 'a', highlight: false },
    { text: 'ride', highlight: true },
    { text: 'in', highlight: false },
    { text: 'minutes.', highlight: false },
  ];

  return (
    <section className="wolet-blue-surface relative bg-[var(--wolet-blue)] text-white pt-10 pb-20 sm:pt-14 sm:pb-24 lg:pt-20 lg:pb-28 overflow-hidden">
      <div className="wolet-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8">
            <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.12em] text-[var(--wolet-yellow)]">
              Your Smart Transit Partner
            </p>

            <h1 className="wolet-hero-h1 text-white max-w-2xl">
              {words.map((word, idx) => (
                <motion.span
                  key={idx}
                  initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.08,
                    ease: WOLET_EASE,
                  }}
                  className={`inline-block mr-[0.26em] ${
                    word.highlight ? 'text-[var(--wolet-yellow)]' : ''
                  }`}
                >
                  {word.text}
                </motion.span>
              ))}
            </h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.42, ease: WOLET_EASE }}
              className="text-base sm:text-lg text-[var(--muted-blue)] max-w-xl leading-relaxed"
            >
              Wherever you&apos;re going in Sri Lanka—fair fares and verified driver-partners across Colombo, Gampaha, and Kalutara.
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5, ease: WOLET_EASE }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1"
            >
              <PillLink to="/ride" variant="primary">
                Book a ride
              </PillLink>
              <PillLink to="/drive" variant="outline-blue">
                Become a driver
              </PillLink>
            </motion.div>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.58, ease: WOLET_EASE }}
              className="pt-2"
            >
              <AppStoreBadges tone="blue" />
            </motion.div>
          </div>

          {/* Right Phone Mockup + Yellow Graphic Block + Dashed Drawing Route */}
          <div className="lg:col-span-5">
            <PhoneMockup animateRoute float />
          </div>
        </div>
      </div>
    </section>
  );
}
