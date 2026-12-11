import { useState } from 'react';

interface Landmark {
  name: string;
  x: number;
  y: number;
}

interface CityData {
  id: string;
  name: string;
  cityCode: string;
  landmarks: Landmark[];
}

interface PassengerCityMapProps {
  city: CityData;
  pickupLocation: string;
  dropoffLocation: string;
  activeTarget: 'pickup' | 'dropoff';
  onSelectLandmark: (landmarkName: string) => void;
}

export default function PassengerCityMap({
  city,
  pickupLocation,
  dropoffLocation,
  activeTarget,
  onSelectLandmark,
}: PassengerCityMapProps) {
  const [zoom, setZoom] = useState(1);

  const pickupMatch = city.landmarks.find(
    (l) => l.name.toLowerCase() === pickupLocation.trim().toLowerCase()
  );
  const dropoffMatch = city.landmarks.find(
    (l) => l.name.toLowerCase() === dropoffLocation.trim().toLowerCase()
  );

  const startPoint = pickupMatch || (pickupLocation.trim() ? city.landmarks[0] : null);
  const endPoint = dropoffMatch || (dropoffLocation.trim() ? city.landmarks[city.landmarks.length - 1] : null);

  return (
    <div className="h-full min-h-[420px] rounded-[16px] border border-[#D6E4F5] bg-[#F7F6F2] overflow-hidden flex flex-col">
      {/* Map Top Bar */}
      <div className="px-4 py-3 bg-white border-b border-[#D6E4F5] flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="font-display font-semibold text-sm text-[#0B2545]">
            {city.cityCode} Map
          </p>
          <p className="text-xs text-[#0B2545]/70">
            Click a location on the map to set {activeTarget === 'pickup' ? 'Pickup location' : 'Dropoff location'}
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.9, Number((z - 0.15).toFixed(2))))}
            aria-label="Zoom out map"
            className="w-8 h-8 rounded-[8px] border border-[#D6E4F5] bg-[#F7F6F2] hover:bg-[#D6E4F5] text-[#0B2545] font-semibold text-sm cursor-pointer"
          >
            -
          </button>
          <button
            type="button"
            onClick={() => setZoom(1)}
            className="px-2.5 h-8 rounded-[8px] border border-[#D6E4F5] bg-[#F7F6F2] hover:bg-[#D6E4F5] text-[#0B2545] font-medium text-xs cursor-pointer"
          >
            Reset
          </button>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(1.35, Number((z + 0.15).toFixed(2))))}
            aria-label="Zoom in map"
            className="w-8 h-8 rounded-[8px] border border-[#D6E4F5] bg-[#F7F6F2] hover:bg-[#D6E4F5] text-[#0B2545] font-semibold text-sm cursor-pointer"
          >
            +
          </button>
        </div>
      </div>

      {/* Interactive Cartographic SVG Canvas */}
      <div className="relative flex-grow overflow-hidden bg-[#D6E4F5]/40">
        <svg
          viewBox="0 0 420 350"
          className="w-full h-full min-h-[340px] transition-transform duration-300"
          style={{ transform: `scale(${zoom})`, transformOrigin: 'center center' }}
          role="img"
          aria-label={`Interactive transit map of ${city.cityCode}`}
        >
          {/* Coastal Indian Ocean west boundary */}
          <rect width="420" height="350" fill="#EAECEF" />
          <path
            d="M0 0H118C108 75 114 145 128 215C138 265 144 310 150 350H0V0Z"
            fill="#0152A7"
            fillOpacity="0.18"
          />
          <path
            d="M118 0C108 75 114 145 128 215C138 265 144 310 150 350"
            stroke="#0152A7"
            strokeOpacity="0.35"
            strokeWidth="2.5"
            fill="none"
          />

          {/* Secondary street grid */}
          <g stroke="#FFFFFF" strokeWidth="4">
            <path d="M125 75H400" />
            <path d="M125 140H400" />
            <path d="M135 205H400" />
            <path d="M145 270H400" />
            <path d="M180 20V330" />
            <path d="M255 20V330" />
            <path d="M335 20V330" />
          </g>

          {/* Major arterial roads */}
          <g stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round">
            <path d="M136 40C156 130 168 220 198 330" />
            <path d="M148 112L360 168" />
            <path d="M162 175L350 260" />
            <path d="M225 45L295 315" />
          </g>

          {/* Subtle green parks / urban blocks */}
          <rect x="200" y="92" width="38" height="28" rx="6" fill="#D6E4F5" fillOpacity="0.7" />
          <rect x="275" y="190" width="44" height="34" rx="6" fill="#D6E4F5" fillOpacity="0.7" />

          {/* Dynamic route line connecting Pickup and Dropoff */}
          {startPoint && endPoint && (startPoint.x !== endPoint.x || startPoint.y !== endPoint.y) && (
            <g>
              <path
                d={`M${startPoint.x} ${startPoint.y} Q ${(startPoint.x + endPoint.x) / 2 + 24} ${
                  (startPoint.y + endPoint.y) / 2 - 22
                } ${endPoint.x} ${endPoint.y}`}
                stroke="#0152A7"
                strokeWidth="5"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d={`M${startPoint.x} ${startPoint.y} Q ${(startPoint.x + endPoint.x) / 2 + 24} ${
                  (startPoint.y + endPoint.y) / 2 - 22
                } ${endPoint.x} ${endPoint.y}`}
                stroke="#FDD207"
                strokeWidth="2.5"
                strokeDasharray="7 6"
                strokeLinecap="round"
                fill="none"
              />
            </g>
          )}

          {/* Landmark markers */}
          {city.landmarks.map((lm) => {
            const isPickup = startPoint?.name === lm.name && Boolean(pickupLocation.trim());
            const isDropoff = endPoint?.name === lm.name && Boolean(dropoffLocation.trim());

            return (
              <g
                key={lm.name}
                onClick={() => onSelectLandmark(lm.name)}
                className="cursor-pointer"
              >
                <circle
                  cx={lm.x}
                  cy={lm.y}
                  r={isPickup || isDropoff ? 10 : 7}
                  fill={isPickup ? '#0152A7' : isDropoff ? '#FDD207' : '#FFFFFF'}
                  stroke="#0B2545"
                  strokeWidth={isPickup || isDropoff ? 3 : 2}
                />
                <rect
                  x={lm.x + 12}
                  y={lm.y - 11}
                  width={lm.name.length * 6.5 + 16}
                  height="22"
                  rx="6"
                  fill={isPickup ? '#0152A7' : isDropoff ? '#FDD207' : '#FFFFFF'}
                  stroke={isPickup || isDropoff ? '#0B2545' : '#D6E4F5'}
                  strokeWidth="1"
                />
                <text
                  x={lm.x + 20}
                  y={lm.y + 4}
                  fontSize="10.5"
                  fontWeight={isPickup || isDropoff ? '700' : '600'}
                  fill={isPickup ? '#FFFFFF' : '#0B2545'}
                >
                  {lm.name}
                </text>
              </g>
            );
          })}

          {/* Ocean label */}
          <text x="58" y="175" textAnchor="middle" fill="#0152A7" fillOpacity="0.65" fontSize="11" fontWeight="600">
            Indian Ocean
          </text>
        </svg>

        {/* Legend bar */}
        <div className="absolute bottom-3 left-3 right-3 bg-white/95 backdrop-blur-xs rounded-[10px] border border-[#D6E4F5] px-3.5 py-2 flex flex-wrap items-center justify-between gap-2 text-xs text-[#0B2545]">
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <span className="w-3 h-3 rounded-full bg-[#0152A7] border border-[#0B2545]" />
              <span>Pickup{pickupLocation ? `: ${pickupLocation}` : ''}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 font-medium">
              <span className="w-3 h-3 rounded-full bg-[#FDD207] border border-[#0B2545]" />
              <span>Dropoff{dropoffLocation ? `: ${dropoffLocation}` : ''}</span>
            </span>
          </div>
          <span className="text-[#0B2545]/70 font-medium">{city.cityCode}</span>
        </div>
      </div>
    </div>
  );
}
