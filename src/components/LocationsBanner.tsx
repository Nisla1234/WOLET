import { Link } from 'react-router-dom';
import { HOME_SECTIONS, OPERATING_LOCATIONS } from '../data/site.js';
import { WesternCoastMapIllustration } from './Illustrations';
import FadeInSection from './FadeInSection';

export default function LocationsBanner() {
  return (
    <section className="py-16 lg:py-20 bg-[#0B2545] text-white">
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <FadeInSection className="lg:col-span-6 space-y-6">
            <h2 className="section-heading text-white">
              {HOME_SECTIONS.locationsBanner.heading}
            </h2>

            <p className="text-sm sm:text-base text-[#FDD207] font-medium">
              {OPERATING_LOCATIONS.map((loc) => loc.name).join(' · ')}
            </p>

            <div>
              <Link
                to={HOME_SECTIONS.locationsBanner.buttonTo}
                className="inline-flex items-center justify-center bg-[#FDD207] hover:bg-[#eab900] text-[#0B2545] font-display font-semibold text-sm px-6 py-3.5 rounded-[12px] transition-colors"
              >
                {HOME_SECTIONS.locationsBanner.buttonLabel}
              </Link>
            </div>
          </FadeInSection>

          <FadeInSection delay={0.08} className="lg:col-span-6">
            <div className="rounded-[16px] overflow-hidden border border-white/15 shadow-lg">
              <WesternCoastMapIllustration />
            </div>
          </FadeInSection>
        </div>
      </div>
    </section>
  );
}
