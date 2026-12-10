import { ShieldCheck, Share2, PhoneCall, Star } from 'lucide-react';
import { Reveal } from '../MotionPrimitives';

export default function SafetySection() {
  const items = [
    {
      icon: ShieldCheck,
      title: 'Verified drivers',
      desc: 'Every driver-partner submits a valid Sri Lankan driving licence, National Identity Card, vehicle registration, and insurance before going active.',
    },
    {
      icon: Share2,
      title: 'Live trip sharing',
      desc: 'Share your pickup location, active route, and arrival status with family or friends during any trip.',
    },
    {
      icon: PhoneCall,
      title: 'SOS button',
      desc: 'Reach emergency contacts and WOLET local support in one tap whenever you need immediate help.',
    },
    {
      icon: Star,
      title: 'Two-way ratings',
      desc: 'Passengers and driver-partners rate every completed ride so standards stay dependable on every street.',
    },
  ];

  return (
    <section
      id="safety"
      className="bg-[var(--paper)] text-[var(--navy)] wolet-section-pad"
    >
      <div className="wolet-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Sticky Left Title */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-4">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--wolet-blue)]">
              Safety
            </p>
            <h2 className="wolet-section-h2 text-[var(--navy)]">
              Fair fares. Verified drivers.
            </h2>
            <p className="text-base text-[var(--muted-light)] leading-relaxed max-w-md">
              Built around practical protections for passengers and driver-partners across every Sri Lankan road we cover.
            </p>
          </div>

          {/* Right Column Safety Features */}
          <div className="lg:col-span-7 space-y-5">
            {items.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 0.08}>
                  <div className="bg-white rounded-[20px] border border-[rgba(11,37,69,0.10)] p-6 sm:p-7 flex items-start gap-5">
                    <div className="w-12 h-12 rounded-full bg-[#0152A7]/10 text-[var(--wolet-blue)] flex items-center justify-center shrink-0">
                      <Icon strokeWidth={1.75} className="w-5 h-5" />
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="font-display font-extrabold text-lg sm:text-xl text-[var(--navy)]">
                        {item.title}
                      </h3>
                      <p className="text-sm sm:text-base text-[var(--muted-light)] leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
