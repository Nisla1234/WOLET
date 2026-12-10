import { CheckCircle2 } from 'lucide-react';
import { usePageMetadata } from '../hooks/usePageMetadata';
import { Reveal, SafeImage, PillLink } from '../components/MotionPrimitives';
// REPLACE WITH REAL WOLET PHOTO
import sedanCarImg from '../assets/images/colombo_sedan_car_1796928486242.jpg';
// REPLACE WITH REAL WOLET PHOTO
import miniCarImg from '../assets/images/colombo_mini_car_1796928485773.jpg';
// REPLACE WITH REAL WOLET PHOTO
import tukStreetImg from '../assets/images/colombo_tuktuk_street_1796928485898.jpg';
// REPLACE WITH REAL WOLET PHOTO
import passengerVanImg from '../assets/images/colombo_passenger_van_1796928487712.jpg';
// REPLACE WITH REAL WOLET PHOTO
import bikeRidesImg from '../assets/images/bike-rides.png';

export default function Services() {
  usePageMetadata({
    title: 'Services – Tuk, Mini Car, Car, Van & Bike Rides | WOLET',
    description:
      'Explore WOLET mobility categories in Sri Lanka: Passenger Rides, Mini Cars, Tuk Tuk Rides, Vans, and Bike Rides across urban and suburban routes.',
  });

  const servicesList = [
    {
      id: 'tuk',
      num: '01',
      title: 'Tuk Tuk Rides',
      subtitle: 'Local Three-Wheeler Transit',
      capacity: 'Up to 3 Passengers',
      bestFor: 'Neighborhood lanes, markets & short city hops',
      description:
        'A convenient local ride built for busy Sri Lankan city streets and daily errands.',
      image: tukStreetImg,
      features: [
        'Ideal for city traffic',
        'Local area driver-partners',
        'Clear route guidance',
      ],
      link: '/services/tuktuk',
      cta: 'Explore Tuk Rides',
    },
    {
      id: 'mini',
      num: '02',
      title: 'Mini Car Rides',
      subtitle: 'Compact City Hatchback',
      capacity: 'Up to 3 Passengers',
      bestFor: 'Everyday errands & solo or pair commutes',
      description:
        'Air-conditioned compact cars designed for practical everyday travel across town.',
      image: miniCarImg,
      features: [
        'Air-conditioned comfort',
        'Easy urban parking & pickup',
        'Verified driver-partners',
      ],
      link: '/ride?category=sedan',
      cta: 'Plan Mini Car Ride',
    },
    {
      id: 'passenger',
      num: '03',
      title: 'Passenger Rides (Car)',
      subtitle: 'Sedan Comfort Transit',
      capacity: 'Up to 4 Passengers',
      bestFor: 'Family trips, coastal runs & office commutes',
      description:
        'Travel comfortably across Sri Lanka with verified independent driver-partners.',
      image: sedanCarImg,
      features: [
        'Spacious trunk & seating',
        'Verified driver-partners',
        'Urban and suburban travel',
      ],
      link: '/ride?category=sedan',
      cta: 'Plan Car Ride',
    },
    {
      id: 'van',
      num: '04',
      title: 'Van Rides',
      subtitle: 'Group & Airport Travel',
      capacity: 'Group Travel',
      bestFor: 'Family outings, luggage & airport transfers',
      description:
        'Comfortable vans with extra luggage capacity for group commutes and long routes.',
      image: passengerVanImg,
      features: [
        'Group & family capacity',
        'Extra luggage room',
        'Colombo & Katunayake routes',
      ],
      link: '/ride?category=sedan',
      cta: 'Plan Van Ride',
    },
    {
      id: 'bike',
      num: '05',
      title: 'Bike Rides',
      subtitle: 'Fast Solo Commuting',
      capacity: '1 Passenger',
      bestFor: 'Solo peak-hour commutes & quick errands',
      description:
        'Quick and flexible solo travel to get through traffic and arrive on time.',
      image: bikeRidesImg,
      features: [
        'Quick transit times',
        'Nimble urban navigation',
        'Built for solo commuting',
      ],
      link: '/ride?category=bike',
      cta: 'Plan Bike Ride',
    },
  ];

  return (
    <div className="bg-[var(--paper)] text-[var(--navy)]">
      {/* Page Hero (--wolet-blue) */}
      <section className="bg-[var(--wolet-blue)] text-white py-14 sm:py-20 lg:py-24">
        <div className="wolet-container">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--wolet-yellow)]">
              Mobility Categories
            </p>
            <h1 className="wolet-page-h1 text-white">
              Vehicle options for <span className="text-[var(--wolet-yellow)]">every trip.</span>
            </h1>
            <p className="text-sm sm:text-lg text-[var(--muted-blue)] max-w-2xl leading-relaxed">
              Connecting passengers with independent driver-partners across Sri Lanka through dedicated local transport categories.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid (--paper) */}
      <section className="wolet-section-pad bg-[var(--paper)]">
        <div className="wolet-container space-y-12">
          <Reveal>
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--wolet-blue)]">
                Ride Categories
              </p>
              <h2 className="wolet-section-h2 text-[var(--navy)]">
                Choose your ride category.
              </h2>
              <p className="text-[var(--muted-light)] text-sm sm:text-base leading-relaxed">
                Whether you need a tuk-tuk for short errands, a car or van for family trips, or a bike during rush hour, pick the vehicle that fits your route.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
            {servicesList.map((service, idx) => (
              <Reveal key={service.id} delay={idx * 0.05} className="flex">
                <article className="w-full bg-white rounded-[20px] border border-[var(--line-light)] overflow-hidden flex flex-col justify-between group hover:-translate-y-1.5 hover:border-[var(--wolet-blue)] transition-all duration-300">
                  <div>
                    <div className="relative aspect-[16/10] overflow-hidden bg-[var(--wolet-blue)]">
                      {/* REPLACE WITH REAL WOLET PHOTO */}
                      <SafeImage
                        src={service.image}
                        alt={service.title}
                        width={640}
                        height={400}
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                        fallbackTitle={service.title}
                      />
                    </div>
                    <div className="p-6 sm:p-7 space-y-4">
                      <div className="space-y-1.5">
                        <p className="text-xs font-bold text-[var(--wolet-blue)] tabular-nums">
                          {service.num} · {service.capacity}
                        </p>
                        <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[var(--navy)]">
                          {service.title}
                        </h3>
                        <p className="text-xs font-medium text-[var(--muted-light)]">
                          {service.subtitle}
                        </p>
                      </div>

                      <p className="text-[var(--muted-light)] text-sm leading-relaxed">
                        {service.description}
                      </p>

                      <ul className="space-y-2 pt-4 border-t border-[var(--line-light)]">
                        {service.features.map((feat) => (
                          <li
                            key={feat}
                            className="flex items-center gap-2.5 text-xs sm:text-sm text-[var(--navy)]"
                          >
                            <CheckCircle2
                              strokeWidth={1.75}
                              className="w-4 h-4 text-[var(--wolet-blue)] shrink-0"
                            />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="px-6 sm:px-7 pb-6 sm:pb-7">
                    <PillLink to={service.link} variant="primary" className="w-full">
                      {service.cta}
                    </PillLink>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Comparison Table */}
          <Reveal delay={0.1}>
            <div className="bg-white rounded-[20px] border border-[var(--line-light)] overflow-hidden">
              <div className="px-6 py-5 border-b border-[var(--line-light)]">
                <h3 className="font-display font-extrabold text-lg text-[var(--navy)]">
                  Category Overview
                </h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-[var(--line-light)] bg-[var(--paper)] text-xs uppercase tracking-[0.08em] text-[var(--wolet-blue)]">
                      <th className="py-3.5 px-6 font-bold">Category</th>
                      <th className="py-3.5 px-6 font-bold">Capacity</th>
                      <th className="py-3.5 px-6 font-bold">Best Suited For</th>
                      <th className="py-3.5 px-6 font-bold">Focus Areas</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--line-light)] bg-white">
                    {servicesList.map((item) => (
                      <tr key={item.id} className="hover:bg-[var(--paper)]/70 transition-colors">
                        <td className="py-4 px-6 font-bold text-[var(--navy)] whitespace-nowrap">
                          {item.title}
                        </td>
                        <td className="py-4 px-6 text-[var(--navy)] tabular-nums whitespace-nowrap">
                          {item.capacity}
                        </td>
                        <td className="py-4 px-6 text-[var(--muted-light)]">{item.bestFor}</td>
                        <td className="py-4 px-6 text-[var(--muted-light)] whitespace-nowrap">
                          Colombo, Gampaha, Kalutara
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Conversion Callout (--wolet-blue) */}
      <section className="wolet-section-pad bg-[var(--wolet-blue)] text-white">
        <div className="wolet-container max-w-4xl text-center space-y-6">
          <h2 className="wolet-section-h2 text-white">
            Ready to ride or drive with <span className="text-[var(--wolet-yellow)]">WOLET</span>?
          </h2>
          <p className="text-[var(--muted-blue)] max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
            Plan your Sri Lankan route on the interactive map or apply to join our independent driver-partner network.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3.5 pt-2">
            <PillLink to="/ride" variant="primary">
              Book a Ride
            </PillLink>
            <PillLink to="/drive" variant="outline-blue">
              Become a Driver
            </PillLink>
          </div>
        </div>
      </section>
    </div>
  );
}
