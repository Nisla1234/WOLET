interface WoletBrandMarkProps {
  tone?: 'yellow' | 'blue';
  size?: 'sm' | 'md' | 'lg';
}

export function WoletPinMark({
  className = 'w-8 h-8',
  color = 'currentColor',
  innerColor = '#0152A7',
}: {
  className?: string;
  color?: string;
  innerColor?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 40 48"
      fill="none"
      className={className}
    >
      <path
        d="M20 2C10.0589 2 2 10.0589 2 20C2 32.5 20 46 20 46C20 46 38 32.5 38 20C38 10.0589 29.9411 2 20 2Z"
        fill={color}
      />
      <circle cx="20" cy="19.5" r="7.5" fill={innerColor} />
    </svg>
  );
}

export default function WoletBrandMark({
  tone = 'yellow',
  size = 'md',
}: WoletBrandMarkProps) {
  const fill = tone === 'yellow' ? '#FDD207' : '#0152A7';
  const pinHole = tone === 'yellow' ? '#0152A7' : '#FFFFFF';
  const heightClass =
    size === 'sm' ? 'h-6' : size === 'lg' ? 'h-9 sm:h-10' : 'h-7 sm:h-8';

  return (
    <svg
      role="img"
      aria-label="WOLET"
      viewBox="0 0 218 52"
      fill="none"
      className={`${heightClass} w-auto shrink-0 select-none`}
    >
      {/* W */}
      <path
        d="M6 10.5C5.2 7.8 7.2 5 10 5H11.6C13.6 5 15.3 6.3 15.8 8.2L20.5 27.6L26 8.5C26.5 6.4 28.4 5 30.6 5C32.8 5 34.7 6.4 35.2 8.5L40.7 27.6L45.4 8.2C45.9 6.3 47.6 5 49.6 5H51.2C54 5 56 7.8 55.2 10.5L46.4 40.8C45.8 42.9 43.9 44.3 41.7 44.3C39.6 44.3 37.7 42.9 37.1 40.9L30.6 19.3L24.1 40.9C23.5 42.9 21.6 44.3 19.5 44.3C17.3 44.3 15.4 42.9 14.8 40.8L6 10.5Z"
        fill={fill}
      />
      {/* Pin "O" */}
      <path
        d="M78.5 3.5C67.4543 3.5 58.5 12.4543 58.5 23.5C58.5 36.8 78.5 49 78.5 49C78.5 49 98.5 36.8 98.5 23.5C98.5 12.4543 89.5457 3.5 78.5 3.5Z"
        fill={fill}
      />
      <circle cx="78.5" cy="23" r="8.5" fill={pinHole} />
      {/* L */}
      <path
        d="M107.5 9.5C107.5 6.8 109.7 4.6 112.4 4.6C115.1 4.6 117.3 6.8 117.3 9.5V34.7H131.5C134.1 34.7 136.2 36.8 136.2 39.4C136.2 42 134.1 44.1 131.5 44.1H112.4C109.7 44.1 107.5 41.9 107.5 39.2V9.5Z"
        fill={fill}
      />
      {/* E */}
      <path
        d="M142.5 9.5C142.5 6.8 144.7 4.6 147.4 4.6H168.8C171.4 4.6 173.5 6.7 173.5 9.3C173.5 11.9 171.4 14 168.8 14H152.3V19.6H165.8C168.4 19.6 170.5 21.7 170.5 24.3C170.5 26.9 168.4 29 165.8 29H152.3V34.7H169.3C171.9 34.7 174 36.8 174 39.4C174 42 171.9 44.1 169.3 44.1H147.4C144.7 44.1 142.5 41.9 142.5 39.2V9.5Z"
        fill={fill}
      />
      {/* T */}
      <path
        d="M180.5 9.3C180.5 6.7 182.6 4.6 185.2 4.6H211.3C213.9 4.6 216 6.7 216 9.3C216 11.9 213.9 14 211.3 14H203.1V39.2C203.1 41.9 200.9 44.1 198.2 44.1C195.5 44.1 193.3 41.9 193.3 39.2V14H185.2C182.6 14 180.5 11.9 180.5 9.3Z"
        fill={fill}
      />
    </svg>
  );
}
