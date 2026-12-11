import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { ABOUT_CONTENT } from '../data/site.js';
import { usePageSeo } from '../lib/seo';
import PageBanner from '../components/PageBanner';
import FadeInSection from '../components/FadeInSection';
import CtaBand from '../components/CtaBand';
import { CityRouteIllustration } from '../components/Illustrations';

export default function AboutPage() {
  usePageSeo('/about');
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const target = document.getElementById(hash.replace('#', ''));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  }, [hash]);

  return (
    <>
      <PageBanner
        title={ABOUT_CONTENT.title}
        subtitle={ABOUT_CONTENT.whoWeAreBody}
      />

      {/* Who We Are + Our Goal */}
      <section id="who-we-are" className="py-16 lg:py-22 bg-white">
        <div className="section-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <FadeInSection className="lg:col-span-6 space-y-8">
            <div className="space-y-3">
              <h2 className="section-heading text-[#0B2545]">
                {ABOUT_CONTENT.whoWeAreHeading}
              </h2>
              <p className="text-sm sm:text-base text-[#0B2545]/85 leading-relaxed">
                {ABOUT_CONTENT.whoWeAreBody}
              </p>
            </div>

            <div className="space-y-3 pt-4 border-t border-[#D6E4F5]">
              <h2 className="font-display font-bold text-xl sm:text-2xl text-[#0B2545]">
                {ABOUT_CONTENT.goalHeading}
              </h2>
              <p className="text-sm sm:text-base text-[#0B2545]/85 leading-relaxed">
                {ABOUT_CONTENT.goalBody}
              </p>
            </div>
          </FadeInSection>

          <FadeInSection delay={0.08} className="lg:col-span-6">
            <div className="rounded-[16px] border border-[#D6E4F5] bg-[#F7F6F2] p-4">
              <CityRouteIllustration />
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* What We Believe */}
      <section className="py-14 bg-[#0B2545] text-white">
        <div className="section-container text-center max-w-3xl mx-auto space-y-3">
          <p className="text-sm font-semibold text-[#FDD207]">
            {ABOUT_CONTENT.beliefHeading}
          </p>
          <h2 className="section-heading text-white">
            &ldquo;{ABOUT_CONTENT.beliefStatement}&rdquo;
          </h2>
        </div>
      </section>

      {/* Brand Personality */}
      <section id="brand-values" className="py-16 lg:py-22 bg-[#F7F6F2]">
        <div className="section-container space-y-8">
          <FadeInSection className="max-w-2xl">
            <h2 className="section-heading text-[#0B2545]">
              {ABOUT_CONTENT.personalityHeading}
            </h2>
          </FadeInSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ABOUT_CONTENT.personalityTraits.map((trait, idx) => (
              <FadeInSection key={trait} delay={idx * 0.04}>
                <div className="bg-white rounded-[14px] border border-[#D6E4F5] p-5 shadow-xs space-y-2">
                  <span className="inline-block w-6 h-1 bg-[#FDD207]" aria-hidden="true" />
                  <p className="font-display font-semibold text-base text-[#0B2545]">
                    {trait}
                  </p>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
