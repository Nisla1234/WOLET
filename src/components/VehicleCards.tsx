import { Link } from 'react-router-dom';
import { HOME_SECTIONS, VEHICLE_CATEGORIES } from '../data/site.js';
import FadeInSection from './FadeInSection';

export default function VehicleCards() {
  return (
    <section className="py-16 lg:py-20 bg-white">
      <div className="section-container space-y-10">
        <FadeInSection className="max-w-2xl space-y-2.5">
          <h2 className="section-heading text-[#0B2545]">
            {HOME_SECTIONS.vehiclesHeading}
          </h2>
          <p className="text-sm sm:text-base text-[#0B2545]/80">
            {HOME_SECTIONS.vehiclesSubheading}
          </p>
        </FadeInSection>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {VEHICLE_CATEGORIES.map((vehicle, idx) => (
            <FadeInSection key={vehicle.id} delay={idx * 0.06}>
              <article className="group h-full bg-[#F7F6F2] rounded-[16px] border border-[#D6E4F5] overflow-hidden shadow-xs hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
                <div>
                  <div className="aspect-[4/3] overflow-hidden bg-[#0152A7]">
                    <img
                      src={vehicle.image}
                      alt={vehicle.alt}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="p-6 space-y-2.5">
                    <h3 className="font-display font-semibold text-xl text-[#0B2545]">
                      {vehicle.name}
                    </h3>
                    <p className="text-sm text-[#0B2545]/80 leading-relaxed">
                      {vehicle.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-4 border-t border-[#D6E4F5]">
                  <Link
                    to={vehicle.href}
                    className="inline-block text-sm font-semibold text-[#0152A7] hover:text-[#013D7D] underline transition-colors"
                  >
                    Learn more
                  </Link>
                </div>
              </article>
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  );
}
