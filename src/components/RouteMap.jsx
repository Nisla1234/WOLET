import { useEffect, useMemo, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { locations } from '../data/site.js';

const ROUTE_PATH =
  'M 242 110 C 204 148, 152 178, 148 218 C 144 268, 168 318, 186 368';

const PIN_COORDS = {
  gampaha: { x: 242, y: 110, labelSide: 'right' },
  colombo: { x: 148, y: 218, labelSide: 'left' },
  kalutara: { x: 186, y: 368, labelSide: 'right' },
};

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : true
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = (e) => setIsDesktop(e.matches);
    setIsDesktop(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return isDesktop;
}

export default function RouteMap({ targetRef }) {
  const shouldReduceMotion = useReducedMotion();
  const isDesktop = useIsDesktop();
  const localRef = useRef(null);
  const pathRef = useRef(null);

  const gampaha = useMemo(
    () => locations.find((l) => l.id === 'gampaha') || locations[1] || { id: 'gampaha', name: '' },
    []
  );
  const colombo = useMemo(
    () => locations.find((l) => l.id === 'colombo') || locations[0] || { id: 'colombo', name: '' },
    []
  );
  const kalutara = useMemo(
    () => locations.find((l) => l.id === 'kalutara') || locations[2] || { id: 'kalutara', name: '' },
    []
  );

  const scrollTarget = targetRef || localRef;
  const scrollOffset = isDesktop ? ['start 80%', 'end 30%'] : ['start 90%', 'end 60%'];

  const { scrollYProgress } = useScroll({
    target: scrollTarget,
    offset: scrollOffset,
  });

  const animatedPathLength = useTransform(scrollYProgress, [0.05, 0.88], [0, 1]);

  const gampahaScale = useTransform(animatedPathLength, [0, 0.08, 0.14], [0, 1.16, 1]);
  const colomboScale = useTransform(animatedPathLength, [0.42, 0.5, 0.56], [0, 1.16, 1]);
  const kalutaraScale = useTransform(animatedPathLength, [0.9, 0.97, 1], [0, 1.16, 1]);
  const captionOpacity = useTransform(animatedPathLength, [0.94, 1], [0, 1]);

  const markerX = useMotionValue(PIN_COORDS.gampaha.x);
  const markerY = useMotionValue(PIN_COORDS.gampaha.y);
  const markerRotate = useMotionValue(135);

  const [reached, setReached] = useState(() => ({
    gampaha: Boolean(shouldReduceMotion),
    colombo: Boolean(shouldReduceMotion),
    kalutara: Boolean(shouldReduceMotion),
  }));

  useEffect(() => {
    if (shouldReduceMotion) {
      setReached({ gampaha: true, colombo: true, kalutara: true });
      markerX.set(PIN_COORDS.kalutara.x);
      markerY.set(PIN_COORDS.kalutara.y);
      markerRotate.set(74);
    }
  }, [shouldReduceMotion, markerX, markerY, markerRotate]);

  const updateMarkerFromProgress = (progress) => {
    const pathEl = pathRef.current;
    if (!pathEl) return;
    const total = pathEl.getTotalLength();
    if (!total) return;

    const clamped = Math.max(0, Math.min(1, progress));
    const currentLen = clamped * total;
    const pt = pathEl.getPointAtLength(currentLen);
    const ahead = pathEl.getPointAtLength(Math.min(total, currentLen + 2));
    const behind = pathEl.getPointAtLength(Math.max(0, currentLen - 2));

    const dx = ahead.x - behind.x;
    const dy = ahead.y - behind.y;
    const angleDeg = (Math.atan2(dy, dx) * 180) / Math.PI;

    markerX.set(pt.x);
    markerY.set(pt.y);
    markerRotate.set(angleDeg);
  };

  useEffect(() => {
    updateMarkerFromProgress(shouldReduceMotion ? 1 : 0);
  }, [shouldReduceMotion]);

  useMotionValueEvent(animatedPathLength, 'change', (latest) => {
    if (shouldReduceMotion) return;
    updateMarkerFromProgress(latest);

    setReached((prev) => {
      const next = {
        gampaha: latest >= 0.01,
        colombo: latest >= 0.48,
        kalutara: latest >= 0.96,
      };
      if (
        prev.gampaha === next.gampaha &&
        prev.colombo === next.colombo &&
        prev.kalutara === next.kalutara
      ) {
        return prev;
      }
      return next;
    });
  });

  const pins = [
    { data: gampaha, ...PIN_COORDS.gampaha, scale: shouldReduceMotion ? 1 : gampahaScale, active: reached.gampaha },
    { data: colombo, ...PIN_COORDS.colombo, scale: shouldReduceMotion ? 1 : colomboScale, active: reached.colombo },
    { data: kalutara, ...PIN_COORDS.kalutara, scale: shouldReduceMotion ? 1 : kalutaraScale, active: reached.kalutara },
  ];

  const ariaLabel = `Map showing WOLET operating areas: ${gampaha.name}, ${colombo.name} and ${kalutara.name}`;

  return (
    <div ref={localRef} className="w-full space-y-3">
      <div className="bg-white rounded-[16px] border border-[#D6E4F5] p-3 sm:p-4 shadow-xs">
        <svg
          viewBox="0 0 440 460"
          className="w-full h-auto block rounded-[12px]"
          role="img"
          aria-label={ariaLabel}
        >
          <defs>
            <filter id="wolet-pill-shadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#0B2545" floodOpacity="0.14" />
            </filter>
          </defs>

          {/* White / paper sea */}
          <rect width="440" height="460" rx="12" fill="#F7F6F2" />

          {/* Stylised Western Province coastline land (#D6E4F5) with thin #0152A7 outline */}
          <path
            d="M 164 0 L 440 0 L 440 460 L 204 460 C 194 428, 186 398, 180 368 C 171 322, 152 280, 144 236 C 138 202, 142 162, 149 122 C 155 82, 160 40, 164 0 Z"
            fill="#D6E4F5"
            stroke="#0152A7"
            strokeWidth="1.5"
          />

          {/* Subtle dark-blue shadow line underneath for contrast */}
          <motion.path
            d={ROUTE_PATH}
            fill="none"
            stroke="#0B2545"
            strokeOpacity="0.28"
            strokeWidth="6.5"
            strokeLinecap="round"
            style={{ pathLength: shouldReduceMotion ? 1 : animatedPathLength }}
          />

          {/* Animated yellow route line (#FDD207) */}
          <motion.path
            ref={pathRef}
            d={ROUTE_PATH}
            fill="none"
            stroke="#FDD207"
            strokeWidth="4"
            strokeLinecap="round"
            style={{ pathLength: shouldReduceMotion ? 1 : animatedPathLength }}
          />

          {/* Travelling Tuk Tuk vehicle badge */}
          <motion.g
            style={{
              x: markerX,
              y: markerY,
            }}
          >
            <motion.g style={{ rotate: markerRotate }}>
              <circle r="15" fill="#FDD207" stroke="#0B2545" strokeWidth="2" />
              {/* Top-down directional tuk-tuk silhouette pointing along +X (direction of travel) */}
              <path
                d="M -7 -5.5 L 3 -5.5 C 6.5 -5.5 8.5 -2.8 9 0 C 8.5 2.8 6.5 5.5 3 5.5 L -7 5.5 Z"
                fill="#0B2545"
              />
              <path d="M 1 -3.8 L 4.8 -3.2 C 6.5 -2 6.5 2 4.8 3.2 L 1 3.8 Z" fill="#FDD207" />
              <circle cx="9.2" cy="0" r="1.4" fill="#0B2545" />
            </motion.g>
          </motion.g>

          {/* 3 Location Pins + Non-overlapping Poppins 600 Pills */}
          {pins.map((pin) => {
            const labelWidth = Math.max(88, pin.data.name.length * 9 + 26);
            const pillX =
              pin.labelSide === 'left' ? pin.x - 16 - labelWidth : pin.x + 16;
            const textX = pillX + labelWidth / 2;

            return (
              <g key={pin.data.id} transform={`translate(${pin.x}, ${pin.y})`}>
                {/* Soft pulsing blue ring once reached */}
                {pin.active && !shouldReduceMotion && (
                  <motion.circle
                    r="10"
                    fill="none"
                    stroke="#0152A7"
                    strokeWidth="2.5"
                    initial={{ scale: 1, opacity: 0.55 }}
                    animate={{ scale: 2.3, opacity: 0 }}
                    transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
                  />
                )}
                {pin.active && shouldReduceMotion && (
                  <circle
                    r="16"
                    fill="none"
                    stroke="#0152A7"
                    strokeOpacity="0.35"
                    strokeWidth="2"
                  />
                )}

                {/* Popping Pin + Pill Label */}
                <motion.g style={{ scale: pin.scale }}>
                  <circle r="8.5" fill="#0152A7" stroke="#FFFFFF" strokeWidth="2.5" />
                  <circle r="3.2" fill="#FDD207" />

                  <g
                    transform={`translate(${pillX - pin.x}, -14)`}
                    filter="url(#wolet-pill-shadow)"
                  >
                    <rect
                      width={labelWidth}
                      height="28"
                      rx="14"
                      fill="#FFFFFF"
                      stroke="#D6E4F5"
                      strokeWidth="1"
                    />
                    <text
                      x={textX - pillX}
                      y="18.5"
                      textAnchor="middle"
                      fill="#0B2545"
                      fontFamily="Poppins, sans-serif"
                      fontSize="13"
                      fontWeight="600"
                    >
                      {pin.data.name}
                    </text>
                  </g>
                </motion.g>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Fade-in caption when route completes */}
      <motion.p
        style={{ opacity: shouldReduceMotion ? 1 : captionOpacity }}
        className="text-xs sm:text-sm font-medium text-[#0B2545]/85 text-center"
      >
        Currently serving {colombo.name}, {gampaha.name} and {kalutara.name}.
      </motion.p>
    </div>
  );
}
