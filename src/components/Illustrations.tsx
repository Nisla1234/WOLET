export function RouteLineDivider({ className = '' }: { className?: string }) {
  return (
    <div
      className={`w-full h-1 bg-[#FDD207] ${className}`}
      aria-hidden="true"
    />
  );
}

export function CityRouteIllustration({ className = 'w-full h-auto' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 480 320"
      fill="none"
      className={className}
      role="img"
      aria-label="Urban transit network illustration linking Colombo, Gampaha, and Kalutara"
    >
      <rect width="480" height="320" rx="16" fill="#F7F6F2" />
      <path d="M40 80H440M40 160H440M40 240H440" stroke="#D6E4F5" strokeWidth="1.5" />
      <path d="M120 30V290M240 30V290M360 30V290" stroke="#D6E4F5" strokeWidth="1.5" />

      <rect x="64" y="48" width="44" height="24" rx="6" fill="#FFFFFF" stroke="#D6E4F5" />
      <rect x="140" y="96" width="56" height="44" rx="8" fill="#FFFFFF" stroke="#D6E4F5" />
      <rect x="266" y="52" width="74" height="38" rx="8" fill="#FFFFFF" stroke="#D6E4F5" />
      <rect x="282" y="186" width="66" height="44" rx="8" fill="#FFFFFF" stroke="#D6E4F5" />

      <path
        d="M112 212C146 154 202 184 242 148C282 112 316 136 368 106"
        stroke="#0152A7"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path
        d="M112 212C146 154 202 184 242 148C282 112 316 136 368 106"
        stroke="#FDD207"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="10 10"
      />

      <circle cx="112" cy="212" r="10" fill="#0152A7" />
      <circle cx="112" cy="212" r="4.5" fill="#FDD207" />
      <rect x="74" y="230" width="76" height="24" rx="6" fill="#0B2545" />
      <text x="112" y="246" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="600">
        Passenger
      </text>

      <circle cx="368" cy="106" r="10" fill="#0152A7" />
      <circle cx="368" cy="106" r="4.5" fill="#FDD207" />
      <rect x="316" y="124" width="104" height="24" rx="6" fill="#0152A7" />
      <text x="368" y="140" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="600">
        Driver-Partner
      </text>
    </svg>
  );
}

export function WesternCoastMapIllustration({ className = 'w-full h-auto' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 420 300"
      fill="none"
      className={className}
      role="img"
      aria-label="Western coast map of Colombo, Gampaha and Kalutara in Sri Lanka"
    >
      <rect width="420" height="300" rx="16" fill="#013D7D" />
      <path
        d="M170 0H420V300H194C185 268 176 232 162 195C148 158 144 126 154 90C162 60 165 30 170 0Z"
        fill="#0152A7"
        stroke="#D6E4F5"
        strokeOpacity="0.35"
        strokeWidth="2"
      />

      <path
        d="M236 82C210 112 184 138 174 162C166 184 178 215 198 242"
        stroke="#FDD207"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeDasharray="7 7"
      />

      <g>
        <circle cx="236" cy="82" r="7" fill="#FDD207" />
        <rect x="254" y="67" width="112" height="30" rx="8" fill="#0B2545" />
        <text x="310" y="87" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="600">
          Gampaha
        </text>
      </g>

      <g>
        <circle cx="174" cy="162" r="8" fill="#FDD207" />
        <rect x="196" y="147" width="112" height="30" rx="8" fill="#FDD207" />
        <text x="252" y="167" textAnchor="middle" fill="#0B2545" fontSize="13" fontWeight="700">
          Colombo
        </text>
      </g>

      <g>
        <circle cx="198" cy="242" r="7" fill="#FDD207" />
        <rect x="218" y="227" width="112" height="30" rx="8" fill="#0B2545" />
        <text x="274" y="247" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="600">
          Kalutara
        </text>
      </g>
    </svg>
  );
}
