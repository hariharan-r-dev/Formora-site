// Hand-drawn people for the footer, the pricing page and the share section. Decoration only.
// Same style as sitting-person.tsx: white jumper, blue crayon strokes, one dot eye, one mouth line.

const black = "#111111";
const blue = "var(--color-accent)";

type Props = { className: string };

function Person({ id, width, height, className, children, show = "hidden lg:block" }: Props & {
  id: string;
  /** The screen widths it is drawn on. */
  show?: string;
  width: number;
  height: number;
  children: React.ReactNode;
}) {
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      className={`pointer-events-none absolute ${show} ${className}`}
      fill="none"
      stroke={black}
      strokeWidth="3.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* Roughens the lines, so they look drawn with a crayon. */}
      <filter id={id} filterUnits="userSpaceOnUse" x="0" y="0" width={width} height={height}>
        <feTurbulence type="fractalNoise" baseFrequency="0.14" numOctaves="2" seed="7" />
        <feDisplacementMap in="SourceGraphic" scale="2.5" />
      </filter>
      <g filter={`url(#${id})`}>{children}</g>
    </svg>
  );
}

// Curly hair and a smooth face looking right, centred on x and y.
function Head({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x - 70} ${y - 108})`}>
      <path d="M52 93c-9-9 7-21 10-9s-9 8-5-4 20-12 19-1-13 9-7 0 18-1 13 9" />
      <path d="M54 96c-6 12 0 27 16 28 9 0 15-5 17-12 5 0 9-3 7-6l-7-5c0-5-2-9-6-11" />
      <path d="M78 101h1M75 114c3 3 7 3 10 0M58 108c-6-4-9 4-2 7" />
    </g>
  );
}

// Lies on their front, chin in one hand, and waves with the other. The floor is at y=120.
export function LyingPerson({ className }: Props) {
  return (
    <Person id="crayon-lying" width={230} height={124} className={className}>
      <path d="M94 119c-6-13 4-23 22-25 14-2 28-17 46-18 14 0 19 14 10 25-12 15-40 20-78 18z" fill="#ffffff" />
      <path d="M114 122c24 0 44-6 56-18" stroke={blue} strokeWidth="6" />
      {/* Legs bent, feet in the air. */}
      <path d="M97 101c-14 3-24 8-34 9-6-14-12-27-23-39M96 119c-16 1-32 3-43 0-5-15-14-29-25-41" />
      <path d="M40 71c-8-9 2-19 8-11s2 13-8 11M28 78c-10-5-5-18 4-13s5 13-4 13" />
      <path d="M33 62c4-4 9-4 12-1" stroke={blue} strokeWidth="6" />
      {/* The waving arm. */}
      <path d="M142 87c-12-15-17-34-15-54M153 80c-9-12-13-28-13-47" />
      <path d="M127 33c-9-7-10-16-3-15 0-10 8-11 9-3 2-9 11-7 8 3 8-3 9 5-1 15" />
      <path d="M110 18c-5 5-7 11-6 17M119 5c-6 3-9 6-11 9" stroke={blue} strokeWidth="4" />
      {/* The elbow on the floor, and the hand under the chin. */}
      <path d="M161 101c9 11 21 19 33 18 8-12 6-30-2-41M171 90c6 8 12 14 18 16 1-9-1-18-5-27" />
      <path d="M181 80c1-9 15-9 13 0" />
      <Head x={184} y={52} />
    </Person>
  );
}

// Peeks over the top edge of a card, holding a sign. The edge is at y=100.
export function PeekingPerson({ className }: Props) {
  return (
    <Person id="crayon-peek" width={190} height={120} className={className}>
      <path d="M46 101c2-9 13-13 25-13s22 4 24 13" fill="#ffffff" />
      <Head x={70} y={66} />
      {/* The sign. */}
      <path d="M142 100V56" />
      <path d="M110 14c22-3 44-2 66 0 2 14 2 28 0 42-22 2-44 2-66 0-2-14-2-28 0-42z" fill="#ffffff" />
      <text x="143" textAnchor="middle" fontSize="17" fontWeight="700" fill="var(--color-ink)" stroke="none">
        <tspan x="143" y="32">Waitlist</tspan>
        <tspan x="143" y="51">open</tspan>
      </text>
      <path d="M91 92c14 2 28-2 45-12M94 101c18 1 34-4 49-13" />
      <path d="M135 80c-1-9 14-12 15-3s-7 13-13 9" />
      {/* Fingers holding the edge. */}
      <path d="M20 101c-3-13 25-13 23 0" />
      <path d="M23 99v10c0 5 6 5 6 0v-9M31 100v12c0 5 6 5 6 0v-11" />
      <path d="M83 90c6 2 10 5 12 9" stroke={blue} strokeWidth="6" />
    </Person>
  );
}

// Has just thrown a paper plane to the right. The floor is at y=176.
export function ThrowingPerson({ className }: Props) {
  return (
    <Person id="crayon-throw" width={140} height={180} className={className}>
      <path d="M44 78c-8 14-10 32-4 46 10 4 22 4 32-1 7-15 6-33-5-45-7 4-16 4-23 0z" fill="#ffffff" />
      <path d="M76 88c6 12 5 25 0 36" stroke={blue} strokeWidth="6" />
      {/* Lunging legs. */}
      <path d="M47 125c-6 18-20 34-35 44M57 126c-6 18-19 35-33 46" />
      <path d="M62 126c10 14 20 28 21 46M72 123c10 14 21 28 23 47" />
      <path d="M12 169c-8 4-5 10 2 8l10-5M83 172c0 7 12 7 20 3s1-9-8-5" />
      <path d="M14 178c5 1 9-1 12-4M86 178c6 1 12-1 16-4" stroke={blue} strokeWidth="5" />
      {/* The arm swung back. */}
      <path d="M45 84c-14 6-26 16-33 28M48 97c-11 4-21 13-28 23" />
      <path d="M12 112c-8 4-9 13-2 12M20 120c-2 8-9 10-10 4" />
      {/* The throwing arm. */}
      <path d="M68 80c16-7 32-20 46-39M73 94c20-8 37-26 50-48" />
      <path d="M114 41c0-11 4-17 7-12 3-10 10-7 6 3 8-7 12-1 3 8 8-2 8 6-7 6" />
      <Head x={56} y={52} />
    </Person>
  );
}

// Jumps for joy, a star in one hand and a ticked form in the other. For phones. The floor is at y=206.
export function CheeringPerson({ className }: Props) {
  return (
    <Person id="crayon-cheer" width={220} height={212} show="block sm:hidden" className={className}>
      <path d="M86 92c-7 16-9 36-3 52 11 4 23 4 32-1 5-17 3-36-7-51-7 4-15 4-22 0z" fill="#ffffff" />
      <path d="M118 104c5 12 5 24 1 36" stroke={blue} strokeWidth="6" />
      {/* One leg down, one kicked back up. */}
      <path d="M90 146c-4 18-7 34-8 51M106 146c8 14 20 22 34 22" />
      <path d="M82 197c-9 0-13 8-3 8l13-2M140 168c4-8 12-5 9 4" />
      <path d="M74 209c8 1 16-1 22-3M128 180c6 1 14-1 19-4" stroke={blue} strokeWidth="5" />
      {/* The star, held high. */}
      <path d="M87 100c-16-8-27-24-31-43" />
      <path d="M50 12l7 14 15 2-11 10 3 15-14-8-13 8 3-15-11-10 15-2z" fill="#ffffff" />
      <path d="M56 57c-9 0-12-10-4-11 7-1 10 7 4 11" />
      {/* The form, ticked off. */}
      <path d="M113 100c17-2 30-10 38-22" />
      <path d="M140 22c18-3 34-2 49 1 3 18 3 37 0 55-17 3-33 3-49 0-3-18-3-37 0-56z" fill="#ffffff" />
      <path d="M150 37l4 4 7-8M169 38h11M150 53l4 4 7-8M169 54h11" />
      <path d="M151 67h28" stroke={blue} strokeWidth="5" />
      <path d="M146 79c1-9 13-8 11 1" />
      {/* Bits of joy. */}
      <path d="M22 84l11 5M24 126l12-3M188 104l12-5M180 140l10 7" stroke={blue} strokeWidth="5" />
      <Head x={100} y={66} />
    </Person>
  );
}
