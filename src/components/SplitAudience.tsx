import { Link } from 'react-router-dom';
import { HOME_SECTIONS } from '../data/site.js';
import FadeInSection from './FadeInSection';

export default function SplitAudience() {
  const { passengers, driverPartners } = HOME_SECTIONS.splitAudience;

  return (
    <section className="py-16 lg:py-22 bg-[#F7F6F2]">
      <div className="section-container">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {/* Passengers Card */}
          <FadeInSection>
            <div className="h-full rounded-[16px] bg-[#0152A7] text-white p-8 lg:p-10 shadow-sm flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-white">
                  {passengers.heading}
                </h2>
                <p className="text-sm sm:text-base text-white/95 leading-relaxed">
                  {passengers.description}
                </p>
              </div>

              <div>
                <Link
                  to={passengers.to}
                  className="inline-flex items-center justify-center bg-[#FDD207] hover:bg-[#eab900] text-[#0B2545] font-display font-semibold text-sm px-6 py-3 rounded-[12px] transition-colors"
                >
                  {passengers.buttonLabel}
                </Link>
              </div>
            </div>
          </FadeInSection>

          {/* Driver-Partners Card */}
          <FadeInSection delay={0.08}>
            <div className="h-full rounded-[16px] bg-[#FDD207] text-[#0B2545] p-8 lg:p-10 shadow-sm flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#0B2545]">
                  {driverPartners.heading}
                </h2>
                <p className="text-sm sm:text-base text-[#0B2545]/90 font-medium leading-relaxed">
                  {driverPartners.description}
                </p>
              </div>

              <div>
                <Link
                  to={driverPartners.to}
                  className="inline-flex items-center justify-center bg-[#0B2545] hover:bg-[#013D7D] text-white font-display font-semibold text-sm px-6 py-3 rounded-[12px] transition-colors"
                >
                  {driverPartners.buttonLabel}
                </Link>
              </div>
            </div>
          </FadeInSection>
        </div>
      </div>
    </section>
  );
}
