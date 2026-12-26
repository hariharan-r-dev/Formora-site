// A hand-drawn person hanging from a rope who reaches for a button. Decoration only.
// Drawn at 1px per unit: the rope starts at the top and is tied to the button at the bottom right.

const black = "#111111";
const blue = "var(--color-accent)";
// The head and body are drawn once, then shrunk and moved under the rope.
const place = "translate(107 144) scale(0.8)";

export default function ReachingPerson({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 400 360"
      width="400"
      height="360"
      className={`pointer-events-none absolute ${className}`}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* Roughens the lines, so they look drawn with a crayon. */}
      <filter id="crayon-reach" filterUnits="userSpaceOnUse" x="0" y="0" width="400" height="360">
        <feTurbulence type="fractalNoise" baseFrequency="0.14" numOctaves="2" seed="7" />
        <feDisplacementMap in="SourceGraphic" scale="2.5" />
      </filter>
      <g filter="url(#crayon-reach)">
        {/* The rope, with a knot round the button's edge. */}
        <g stroke={black} strokeWidth="3.6">
          <path d="M40 0C60 150 180 235 388 243" />
          <path d="M388 243c10-9 12 6 2 7s-7-9 3-9M389 250c-2 8 0 14 5 19" />
        </g>

        {/* White jumper and legs. */}
        <g transform={place}>
          <path d="M54 124C44 142 44 164 52 182L84 182C92 160 90 140 76 126Z" fill="#ffffff" />
          <g stroke={blue} strokeWidth="7">
            <path d="M87 135c8 15 7 32 0 46" />
            <path d="M26 232c8 4 18 2 23-4M94 232c8 4 17 1 20-6" />
          </g>
          <g stroke={black} strokeWidth="4.5">
            <path d="M54 124c-10 18-11 40-2 58 10 4 22 4 32 0 8-20 8-41-8-56-7 5-15 4-22-2z" />
            {/* Kicking legs. */}
            <path d="M56 182c-4 18-14 30-22 44M68 184c-4 17-12 32-18 45" />
            <path d="M70 184c6 18 18 26 30 40M82 182c6 16 18 26 28 38" />
            <path d="M34 226c-10 2-16 10-9 12s19-2 25-9M100 224c-1 9 6 15 14 11s4-12-4-15" />
            {/* Curly hair. */}
            <path transform="translate(14 0)" d="M52 93c-9-9 7-21 10-9s-9 8-5-4 20-12 19-1-13 9-7 0 18-1 13 9" />
          </g>
        </g>

        <g stroke={blue} strokeWidth="5">
          <path d="M184 270c26 6 52 2 74-10" />
        </g>
        <g stroke={black} strokeWidth="3.6">
          {/* The raised arm, and the hand holding the rope. */}
          <path d="M149 252c-15-20-18-48-8-75M157 250c-10-22-11-46-3-70" />
          <path d="M141 177c2-10 15-10 16-1s-9 12-14 6" />
          {/* The other arm, reaching for the button. */}
          <path d="M175 251c28 10 60 6 94-13M172 265c32 12 70 6 101-14" />
          <path d="M269 238c6-9 15-10 15-3M273 243c10-7 18-4 13 2M273 251c9-4 15 1 8 6" />
        </g>
      </g>
      {/* The face is left smooth, looking towards the button. */}
      <g transform={place} stroke={black} strokeWidth="4.5">
        <path transform="translate(14 0)" d="M54 96c-6 12 0 27 16 28 9 0 15-5 17-12 5 0 9-3 7-6l-7-5c0-5-2-9-6-11" />
        <path transform="translate(14 0)" d="M78 101h1M75 114c3 3 7 3 10 0M58 108c-6-4-9 4-2 7" />
      </g>
    </svg>
  );
}
