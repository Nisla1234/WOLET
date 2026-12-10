import { motion, useReducedMotion } from 'motion/react';
import { MapPin, Navigation, ShieldCheck, Clock } from 'lucide-react';
import { WOLET_EASE } from './MotionPrimitives';
import WoletBrandMark from './WoletBrandMark';

interface PhoneMockupProps {
  animateRoute?: boolean;
  float?: boolean;
}

export default function PhoneMockup({
  animateRoute = false,
  float = true,
}: PhoneMockupProps) {
  const prefersReduced = useReducedMotion();

  return (
    <div className="relative flex items-center justify-center py-6 sm:py-8">
      {/* Simplified Flat Colombo Map Backdrop + Drawing Dashed Route */}
      {animateRoute && (
        <svg
          aria-hidden="true"
          viewBox="0 0 480 440"
          className="absolute inset-0 w-full h-full pointer-events-none"
          fill="none"
        >
          {/* Minimal flat city road grid */}
          <path
            d="M16 96H464M16 198H464M16 302H464M106 16V424M240 16V424M374 16V424"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="1"
          />
          <circle cx="106" cy="198" r="14" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
          <circle cx="374" cy="302" r="18" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />

          {/* Self-drawing dashed yellow route line */}
          <motion.path
            d="M36 356C106 320 132 230 226 218C316 206 346 130 434 78"
            stroke="#FDD207"
            strokeWidth="3"
            strokeDasharray="8 8"
            strokeLinecap="round"
            initial={prefersReduced ? { pathLength: 1 } : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.8, delay: 0.25, ease: WOLET_EASE }}
          />
          <circle cx="36" cy="356" r="6" fill="#FDD207" />
          <circle cx="434" cy="78" r="7" fill="#0152A7" stroke="#FDD207" strokeWidth="3" />
        </svg>
      )}

      {/* Bold Yellow Circular / Pin Graphic Block behind device */}
      <div
        aria-hidden="true"
        className="absolute w-[280px] h-[280px] sm:w-[320px] sm:h-[320px] rounded-full bg-[var(--wolet-yellow)] -translate-y-2 translate-x-3"
      />

      {/* Floating Phone Frame */}
      <div
        className={`relative z-10 w-[274px] sm:w-[298px] rounded-[34px] bg-[var(--navy)] p-2.5 border border-white/20 ${
          float ? 'wolet-phone-float' : ''
        }`}
      >
        <div className="rounded-[26px] bg-white text-[var(--navy)] overflow-hidden">
          {/* App Blue Header */}
          <div className="bg-[var(--wolet-blue)] text-white px-4 pt-4 pb-5">
            <div className="flex items-center justify-between mb-3.5">
              <WoletBrandMark tone="yellow" size="sm" />
              <span className="text-[11px] font-semibold text-[var(--muted-blue)]">
                Colombo 03
              </span>
            </div>

            {/* Simplified in-app map panel with yellow pickup pin & blue route */}
            <div className="rounded-[14px] bg-[var(--paper)] p-3 text-[var(--navy)]">
              <svg
                aria-hidden="true"
                viewBox="0 0 220 72"
                className="w-full h-[64px]"
                fill="none"
              >
                <path
                  d="M0 24H220M0 50H220M54 0V72M138 0V72"
                  stroke="rgba(11,37,69,0.08)"
                  strokeWidth="1"
                />
                <path
                  d="M28 52C76 50 102 22 184 20"
                  stroke="#0152A7"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                {/* Yellow pickup pin */}
                <path
                  d="M28 32C22.4772 32 18 36.4772 18 42C18 49.2 28 57 28 57C28 57 38 49.2 38 42C38 36.4772 33.5228 32 28 32Z"
                  fill="#FDD207"
                  stroke="#0B2545"
                  strokeWidth="1.5"
                />
                <circle cx="28" cy="41.5" r="3.5" fill="#0B2545" />
                {/* Destination dot */}
                <circle cx="184" cy="20" r="5" fill="#0152A7" />
              </svg>
            </div>
          </div>

          {/* Route Details & Options */}
          <div className="p-4 space-y-3 bg-white">
            <div className="rounded-[14px] bg-[var(--paper)] border border-[rgba(11,37,69,0.10)] p-3 space-y-2">
              <div className="flex items-center gap-2.5 text-xs">
                <MapPin strokeWidth={1.75} className="w-4 h-4 text-[var(--wolet-blue)] shrink-0" />
                <span className="font-semibold truncate">Galle Face Green, Colombo 03</span>
              </div>
              <div className="h-px bg-[rgba(11,37,69,0.10)]" />
              <div className="flex items-center gap-2.5 text-xs">
                <Navigation strokeWidth={1.75} className="w-4 h-4 text-[var(--navy)] shrink-0" />
                <span className="font-medium truncate">Fort Station, Colombo 01</span>
              </div>
            </div>

            <div className="space-y-2">
              <div className="rounded-[14px] bg-[var(--paper)] border-2 border-[var(--wolet-blue)] p-2.5 flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-[var(--navy)]">Tuk Tuk</p>
                  <p className="text-[11px] text-[var(--muted-light)]">Quick local ride</p>
                </div>
                <span className="text-[11px] font-bold text-[var(--wolet-blue)] inline-flex items-center gap-1">
                  <Clock strokeWidth={1.75} className="w-3.5 h-3.5" />
                  3 min
                </span>
              </div>

              <div className="rounded-[14px] bg-white border border-[rgba(11,37,69,0.10)] p-2.5 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-[var(--navy)]">Mini Car</p>
                  <p className="text-[11px] text-[var(--muted-light)]">Air-conditioned</p>
                </div>
                <span className="text-[11px] font-medium text-[var(--muted-light)]">Up to 4</span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-0.5 text-[11px] text-[var(--muted-light)]">
              <span className="inline-flex items-center gap-1">
                <ShieldCheck strokeWidth={1.75} className="w-3.5 h-3.5 text-[var(--wolet-blue)]" />
                Verified partner
              </span>
              <span className="font-semibold text-[var(--navy)]">Cash · Card</span>
            </div>

            <div className="rounded-full bg-[var(--wolet-yellow)] text-[var(--navy)] text-center py-2.5 text-xs font-bold">
              Book ride
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
