import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Reveal, SafeImage } from '../MotionPrimitives';
// REPLACE WITH REAL WOLET PHOTO
import tukStreetImg from '../../assets/images/colombo_tuktuk_street_1796928485898.jpg';
// REPLACE WITH REAL WOLET PHOTO
import miniCarImg from '../../assets/images/colombo_mini_car_1796928485773.jpg';
// REPLACE WITH REAL WOLET PHOTO
import sedanCarImg from '../../assets/images/colombo_sedan_car_1796928486242.jpg';
// REPLACE WITH REAL WOLET PHOTO
import passengerVanImg from '../../assets/images/colombo_passenger_van_1796928487712.jpg';

interface VehicleOption {
  id: string;
  name: string;
  capacity: string;
  desc: string;
  image: string;
  to: string;
}

export default function RideOptionsSection() {
  const options: VehicleOption[] = [
    {
      id: 'tuk',
      name: 'Tuk',
      capacity: 'Up to 3 passengers',
      desc: 'Quick neighborhood hops and nimble rides through busy Sri Lankan junctions.',
      image: tukStreetImg,
      to: '/services/tuktuk',
    },
    {
      id: 'mini',
      name: 'Mini car',
      capacity: 'Up to 3 passengers',
      desc: 'Compact air-conditioned hatchbacks built for everyday Colombo errands.',
      image: miniCarImg,
      to: '/ride?category=sedan',
    },
    {
      id: 'car',
      name: 'Car',
      capacity: 'Up to 4 passengers',
      desc: 'Comfortable sedans for work commutes, coastal runs, and longer city trips.',
      image: sedanCarImg,
      to: '/ride?category=sedan',
    },
    {
      id: 'van',
      name: 'Van',
      capacity: 'Group travel',
      desc: 'Spacious vans for families, luggage, and group airport transfers.',
      image: passengerVanImg,
      to: '/ride?category=sedan',
    },
  ];

  return (
    <section className="bg-white text-[var(--navy)] wolet-section-pad">
      <div className="wolet-container space-y-12">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-3 max-w-xl">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--wolet-blue)]">
                Ride options
              </p>
              <h2 className="wolet-section-h2 text-[var(--navy)]">
                A vehicle for every trip.
              </h2>
            </div>
            <Link
              to="/services"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-[var(--wolet-blue)] hover:text-[var(--blue-dark)] transition-colors whitespace-nowrap"
            >
              <span>Compare all rides</span>
              <ArrowRight
                strokeWidth={1.75}
                className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </Reveal>

        {/* Horizontal scroll with snap on mobile, 4-column grid on desktop */}
        <div className="flex lg:grid lg:grid-cols-4 gap-5 overflow-x-auto lg:overflow-visible snap-x snap-mandatory pb-3 lg:pb-0 -mx-5 px-5 sm:mx-0 sm:px-0">
          {options.map((item, idx) => (
            <Reveal
              key={item.id}
              delay={idx * 0.06}
              className="snap-start shrink-0 w-[82vw] sm:w-[46vw] lg:w-auto flex"
            >
              <Link
                to={item.to}
                className="group relative w-full bg-[var(--paper)] rounded-[20px] border border-[rgba(11,37,69,0.10)] overflow-hidden flex flex-col justify-between transition-[transform,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-[var(--wolet-blue)]"
              >
                <div>
                  <div className="aspect-[4/3] bg-[var(--wolet-blue)] overflow-hidden rounded-t-[20px]">
                    {/* REPLACE WITH REAL WOLET PHOTO */}
                    <SafeImage
                      src={item.image}
                      alt={`${item.name} option on Sri Lankan road`}
                      width={800}
                      height={600}
                      loading="lazy"
                      className="w-full h-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                      fallbackTitle={item.name}
                    />
                  </div>

                  <div className="p-5 sm:p-6 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center px-3 py-1 rounded-full bg-[var(--wolet-yellow)] text-[var(--navy)] text-xs font-bold">
                        {item.name}
                      </span>
                      <span className="text-xs font-medium text-[var(--muted-light)]">
                        {item.capacity}
                      </span>
                    </div>
                    <p className="text-sm text-[var(--muted-light)] leading-relaxed pt-1">
                      {item.desc}
                    </p>
                  </div>
                </div>

                <div className="px-5 sm:px-6 pb-5 pt-1 flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-[0.08em] text-[var(--wolet-blue)]">
                    Book {item.name}
                  </span>
                  <span className="w-9 h-9 rounded-full bg-[var(--wolet-yellow)] text-[var(--navy)] inline-flex items-center justify-center opacity-100 lg:opacity-0 lg:translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]">
                    <ArrowRight
                      strokeWidth={1.75}
                      className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5"
                    />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
