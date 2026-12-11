import { HOME_SECTIONS } from '../data/site.js';
import FadeInSection from './FadeInSection';

export default function HowItWorks() {
  return (
    <section className="py-16 lg:py-22 bg-white">
      <div className="section-container space-y-12">
        <FadeInSection className="text-center max-w-2xl mx-auto space-y-2.5">
          <h2 className="section-heading text-[#0B2545]">
            {HOME_SECTIONS.howItWorks.heading}
          </h2>
          <p className="text-sm sm:text-base text-[#0B2545]/80">
            {HOME_SECTIONS.howItWorks.subheading}
          </p>
        </FadeInSection>

        <div className="relative">
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-11 left-[16%] right-[16%] h-0.5 bg-[#FDD207] pointer-events-none"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
            {HOME_SECTIONS.howItWorks.steps.map((step, idx) => (
              <FadeInSection key={step.number} delay={idx * 0.08}>
                <div className="h-full bg-[#F7F6F2] rounded-[16px] border border-[#D6E4F5] p-6 flex flex-col items-center text-center space-y-4">
                  <span className="w-14 h-14 rounded-[14px] bg-[#0152A7] text-[#FDD207] font-display font-bold text-lg flex items-center justify-center tabular-nums shadow-sm">
                    {step.number}
                  </span>

                  <h3 className="font-display font-semibold text-lg text-[#0B2545]">
                    {step.title}
                  </h3>

                  <p className="text-sm text-[#0B2545]/80 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
