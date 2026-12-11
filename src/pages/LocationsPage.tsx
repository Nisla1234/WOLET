import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { LOCATIONS_CONTENT, OPERATING_LOCATIONS } from '../data/site.js';
import { usePageSeo } from '../lib/seo';
import PageBanner from '../components/PageBanner';
import FadeInSection from '../components/FadeInSection';
import CtaBand from '../components/CtaBand';
import { WesternCoastMapIllustration } from '../components/Illustrations';

export default function LocationsPage() {
  usePageSeo('/locations');
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const target = document.getElementById(hash.replace('#', ''));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  }, [hash]);

  return (
    <>
      <PageBanner
        title={LOCATIONS_CONTENT.heading}
        subtitle={LOCATIONS_CONTENT.subheading}
      />

      <section className="py-16 lg:py-22 bg-white">
        <div className="section-container space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {OPERATING_LOCATIONS.map((loc, idx) => (
              <FadeInSection key={loc.id} delay={idx * 0.06}>
                <article
                  id={loc.id}
                  className="h-full rounded-[16px] bg-[#F7F6F2] border border-[#D6E4F5] p-7 space-y-3 shadow-xs"
                >
                  <span className="inline-block w-8 h-1 bg-[#FDD207]" aria-hidden="true" />
                  <h2 className="font-display font-bold text-2xl text-[#0B2545]">
                    {loc.name}
                  </h2>
                  <p className="text-sm sm:text-base text-[#0B2545]/85 leading-relaxed">
                    {loc.statement}
                  </p>
                </article>
              </FadeInSection>
            ))}
          </div>

          <FadeInSection className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-[16px] bg-[#0B2545] text-white p-6 sm:p-8">
            <div className="lg:col-span-6 space-y-3">
              <h2 className="font-display font-bold text-xl sm:text-2xl text-white">
                Confirmed Coverage Along the Western Coast
              </h2>
              <p className="text-sm text-[#FDD207] font-medium">
                {LOCATIONS_CONTENT.note}
              </p>
            </div>
            <div className="lg:col-span-6">
              <div className="rounded-[12px] overflow-hidden border border-white/15">
                <WesternCoastMapIllustration />
              </div>
            </div>
          </FadeInSection>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
