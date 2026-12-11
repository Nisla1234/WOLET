import {
  DRIVER_PARTNERS_CONTENT,
  OPERATING_LOCATIONS,
  VEHICLE_CATEGORIES,
} from '../data/site.js';
import { usePageSeo } from '../lib/seo';
import PageBanner from '../components/PageBanner';
import DriverInterestForm from '../components/DriverInterestForm';
import Placeholder from '../components/Placeholder';
import FadeInSection from '../components/FadeInSection';
import CtaBand from '../components/CtaBand';

export default function DriverPartnersPage() {
  usePageSeo('/driver-partners');

  return (
    <>
      <PageBanner
        title={DRIVER_PARTNERS_CONTENT.heading}
        subtitle={DRIVER_PARTNERS_CONTENT.intro}
      />

      <section className="py-16 lg:py-22 bg-white">
        <div className="section-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Info Column */}
          <FadeInSection className="lg:col-span-6 space-y-6">
            <div className="space-y-3">
              <h2 className="section-heading text-[#0B2545]">
                Independent Driver-Partners
              </h2>
              <p className="text-sm sm:text-base text-[#0B2545]/85 leading-relaxed">
                {DRIVER_PARTNERS_CONTENT.intro}
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-display font-semibold text-base text-[#0B2545]">
                Vehicle Categories
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {VEHICLE_CATEGORIES.map((v) => (
                  <div
                    key={v.id}
                    className="rounded-[12px] bg-[#F7F6F2] border border-[#D6E4F5] overflow-hidden"
                  >
                    <img
                      src={v.image}
                      alt={v.alt}
                      loading="lazy"
                      className="w-full h-24 object-cover"
                    />
                    <p className="p-3 font-display font-semibold text-sm text-[#0B2545]">
                      {v.name}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="font-display font-semibold text-base text-[#0B2545]">
                Operating Areas
              </h3>
              <ul className="space-y-2 text-sm text-[#0B2545]/85">
                {OPERATING_LOCATIONS.map((loc) => (
                  <li key={loc.id} className="border-b border-[#D6E4F5] pb-2">
                    {loc.statement}
                  </li>
                ))}
              </ul>
            </div>

            <Placeholder text={DRIVER_PARTNERS_CONTENT.placeholder} />
          </FadeInSection>

          {/* Right Form Column */}
          <FadeInSection delay={0.08} className="lg:col-span-6">
            <div className="rounded-[16px] bg-[#F7F6F2] border border-[#D6E4F5] p-6 sm:p-8 space-y-5 shadow-xs">
              <div className="space-y-1.5">
                <h2 className="font-display font-bold text-xl sm:text-2xl text-[#0B2545]">
                  {DRIVER_PARTNERS_CONTENT.formHeading}
                </h2>
                <p className="text-xs sm:text-sm text-[#0B2545]/80">
                  {DRIVER_PARTNERS_CONTENT.formSubheading}
                </p>
              </div>
              <DriverInterestForm />
            </div>
          </FadeInSection>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
