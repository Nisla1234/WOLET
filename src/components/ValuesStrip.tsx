import { HOME_SECTIONS } from '../data/site.js';
import FadeInSection from './FadeInSection';

export default function ValuesStrip() {
  return (
    <section className="py-12 lg:py-14 bg-[#0152A7] text-white">
      <div className="section-container">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {HOME_SECTIONS.brandValues.map((item, idx) => (
            <FadeInSection
              key={item.id}
              delay={idx * 0.05}
              className="space-y-2 border-t-2 border-[#FDD207] pt-3"
            >
              <h3 className="font-display font-semibold text-base text-[#FDD207]">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
                {item.description}
              </p>
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  );
}
