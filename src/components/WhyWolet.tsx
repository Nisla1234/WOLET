import { HOME_SECTIONS } from '../data/site.js';
import FadeInSection from './FadeInSection';

export default function WhyWolet() {
  return (
    <section className="py-16 lg:py-22 bg-white">
      <div className="section-container space-y-10">
        <FadeInSection className="max-w-2xl">
          <h2 className="section-heading text-[#0B2545]">
            {HOME_SECTIONS.whyWolet.heading}
          </h2>
        </FadeInSection>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {HOME_SECTIONS.whyWolet.cards.map((card, idx) => (
            <FadeInSection key={card.id} delay={idx * 0.06}>
              <article className="h-full rounded-[16px] bg-[#F7F6F2] border border-[#D6E4F5] p-6 sm:p-7 space-y-3">
                <span className="inline-block w-8 h-1 bg-[#0152A7]" aria-hidden="true" />
                <h3 className="font-display font-semibold text-lg text-[#0B2545]">
                  {card.title}
                </h3>
                <p className="text-sm text-[#0B2545]/80 leading-relaxed">
                  {card.description}
                </p>
              </article>
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  );
}
