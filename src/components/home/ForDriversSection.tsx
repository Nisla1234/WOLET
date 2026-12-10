import { Check } from 'lucide-react';
import { Reveal, PillLink, SafeImage } from '../MotionPrimitives';
// REPLACE WITH REAL WOLET PHOTO
import driverPartnerImg from '../../assets/images/driver-partner.png';

export default function ForDriversSection() {
  const benefits = [
    'Drive on your own schedule, full-time or part-time',
    'Clear daily, weekly, and monthly subscription plans',
    'Keep control of your vehicle and preferred areas',
    'Direct driver-partner support in Colombo',
  ];

  return (
    <section className="wolet-blue-surface bg-[var(--wolet-blue)] text-white wolet-section-pad">
      <div className="wolet-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Driver photo inside a solid yellow offset frame */}
          <Reveal className="lg:col-span-6">
            <div className="relative pr-3 pb-3 sm:pr-5 sm:pb-5">
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-3 translate-y-3 sm:translate-x-4 sm:translate-y-4 rounded-[20px] bg-[var(--wolet-yellow)]"
              />
              <div className="relative rounded-[20px] overflow-hidden aspect-[4/3] bg-[var(--blue-dark)] border border-white/15">
                {/* REPLACE WITH REAL WOLET PHOTO */}
                <SafeImage
                  src={driverPartnerImg}
                  alt="Smiling Sri Lankan driver-partner standing beside vehicle in Colombo"
                  width={800}
                  height={600}
                  loading="lazy"
                  className="w-full h-full object-cover object-[50%_20%]"
                  fallbackTitle="WOLET Driver Partners"
                />
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-6 space-y-6">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--wolet-yellow)]">
              For drivers
            </p>
            <h2 className="wolet-section-h2 text-white">
              Drive on your <span className="text-[var(--wolet-yellow)]">own schedule.</span>
            </h2>
            <p className="text-base text-[var(--muted-blue)] leading-relaxed max-w-lg">
              Join independent driver-partners across Colombo, Gampaha, and Kalutara with straightforward subscription tiers starting at Rs. 99 per day.
            </p>

            <ul className="space-y-3.5 pt-1">
              {benefits.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-white">
                  <span className="w-6 h-6 rounded-full bg-[var(--wolet-yellow)] text-[var(--navy)] inline-flex items-center justify-center shrink-0 mt-0.5">
                    <Check strokeWidth={1.75} className="w-3.5 h-3.5" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="pt-3">
              <PillLink to="/drive" variant="primary">
                Start driving with WOLET
              </PillLink>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
