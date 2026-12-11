import { Link } from 'react-router-dom';
import { VEHICLE_CATEGORIES } from '../data/site.js';

interface MegaMenuProps {
  onNavigate: () => void;
}

export default function MegaMenu({ onNavigate }: MegaMenuProps) {
  return (
    <div className="absolute left-0 right-0 top-full pt-1.5 z-50">
      <div className="section-container">
        <div className="bg-white rounded-[14px] border border-[#D6E4F5] shadow-xl p-6">
          <div className="grid grid-cols-3 gap-5">
            {VEHICLE_CATEGORIES.map((vehicle) => (
              <Link
                key={vehicle.id}
                to={vehicle.href}
                onClick={onNavigate}
                className="group p-4 rounded-[12px] bg-[#F7F6F2] hover:bg-[#D6E4F5]/45 border border-transparent hover:border-[#0152A7]/25 transition-all flex flex-col justify-between gap-3"
              >
                <div className="space-y-3">
                  <img
                    src={vehicle.image}
                    alt={vehicle.alt}
                    className="w-full h-28 object-cover rounded-[8px]"
                  />
                  <div className="space-y-1">
                    <p className="font-display font-semibold text-base text-[#0B2545] group-hover:text-[#0152A7] transition-colors">
                      {vehicle.name}
                    </p>
                    <p className="text-xs text-[#0B2545]/80 leading-relaxed">
                      {vehicle.description}
                    </p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-[#0152A7] underline">
                  View {vehicle.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
