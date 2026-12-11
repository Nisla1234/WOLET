import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  OPERATING_LOCATIONS,
  SERVICES_CONTENT,
  VEHICLE_CATEGORIES,
} from '../data/site.js';
import { usePageSeo } from '../lib/seo';
import PageBanner from '../components/PageBanner';
import FadeInSection from '../components/FadeInSection';
import CtaBand from '../components/CtaBand';

export default function ServicesPage() {
  usePageSeo('/services');
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const target = document.getElementById(hash.replace('#', ''));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  }, [hash]);

  return (
    <>
      <PageBanner
        title={SERVICES_CONTENT.heading}
        subtitle={SERVICES_CONTENT.subheading}
      />

      <section className="py-16 lg:py-22 bg-white">
        <div className="section-container space-y-8">
          <div className="space-y-8">
            {VEHICLE_CATEGORIES.map((vehicle, idx) => (
              <FadeInSection key={vehicle.id} delay={idx * 0.05}>
                <article
                  id={vehicle.id}
                  className="rounded-[16px] bg-[#F7F6F2] border border-[#D6E4F5] p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
                >
                  <div className="lg:col-span-5 rounded-[14px] overflow-hidden border border-[#D6E4F5] bg-[#0152A7]">
                    <img
                      src={vehicle.image}
                      alt={vehicle.alt}
                      loading="lazy"
                      className="w-full h-56 sm:h-64 object-cover"
                    />
                  </div>

                  <div className="lg:col-span-7 space-y-4">
                    <h2 className="section-heading text-[#0B2545]">
                      {vehicle.name}
                    </h2>

                    <p className="text-base text-[#0B2545]/85 leading-relaxed">
                      {vehicle.description}
                    </p>

                    <p className="text-xs sm:text-sm font-medium text-[#0152A7]">
                      Operating in {OPERATING_LOCATIONS.map((loc) => loc.name).join(' · ')}
                    </p>

                    <div className="pt-2">
                      <Link
                        to="/contact"
                        className="inline-block text-sm font-semibold text-[#0152A7] hover:text-[#013D7D] underline"
                      >
                        Contact WOLET team
                      </Link>
                    </div>
                  </div>
                </article>
              </FadeInSection>
            ))}
          </div>

          <div className="rounded-[12px] bg-[#D6E4F5]/45 border border-[#D6E4F5] p-4 text-sm text-[#0B2545]">
            <span className="font-medium">{SERVICES_CONTENT.availabilityNote}</span>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
