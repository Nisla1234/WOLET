import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { HOME_SECTIONS } from '../data/site.js';
import FadeInSection from './FadeInSection';
import RouteMap from './RouteMap';

export default function WhoWeAre() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={sectionRef}
      className="py-16 lg:py-24 bg-[#F7F6F2] lg:min-h-[160vh]"
    >
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Welcome Text: Left on desktop, below map on mobile */}
          <FadeInSection
            delay={0.05}
            className="order-2 lg:order-1 lg:col-span-6 space-y-5 lg:pt-24 lg:pb-32"
          >
            <h2 className="section-heading text-[#0B2545]">
              {HOME_SECTIONS.whoWeAre.heading}
            </h2>

            <div className="space-y-4 text-sm sm:text-base text-[#0B2545]/85 leading-relaxed">
              {HOME_SECTIONS.whoWeAre.paragraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>

            <div className="pt-2">
              <Link
                to={HOME_SECTIONS.whoWeAre.ctaTo}
                className="inline-flex items-center justify-center bg-[#0152A7] hover:bg-[#013D7D] text-white font-display font-semibold text-sm px-6 py-3 rounded-[12px] transition-colors"
              >
                {HOME_SECTIONS.whoWeAre.ctaLabel}
              </Link>
            </div>
          </FadeInSection>

          {/* Scroll-Animated Route Map: Right & sticky on desktop, above text on mobile */}
          <div className="order-1 lg:order-2 lg:col-span-6 lg:sticky lg:top-[100px]">
            <RouteMap targetRef={sectionRef} />
          </div>
        </div>
      </div>
    </section>
  );
}
