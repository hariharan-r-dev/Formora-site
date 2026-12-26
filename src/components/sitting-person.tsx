// A hand-drawn person who sits on the statement card and looks up. Decoration only.
// The seat is at y = 150 in the drawing; the legs hang below it, over the card's edge.

const blue = "var(--color-accent)";

export default function SittingPerson({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 200 220"
      className={`pointer-events-none absolute ${className}`}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* Roughens the lines, so they look drawn with a crayon. */}
      <filter id="crayon" x="-10%" y="-10%" width="120%" height="120%">
        <feTurbulence type="fractalNoise" baseFrequency="0.14" numOctaves="2" seed="4" />
        <feDisplacementMap in="SourceGraphic" scale="2.5" />
      </filter>
      <g filter="url(#crayon)">
        {/* A white body, so the card's edge doesn't show through. */}
        <path
          d="M113 90C101 106 98 126 103 146L66 150 54 205 68 207 84 164 92 165 101 200 113 197 105 160 142 156C152 130 154 108 146 96Z"
          fill="#ffffff"
        />

        {/* Blue strokes, set a little off the black ones. */}
        <g stroke={blue} strokeWidth="7">
          <path d="M150 99c7 16 6 36-2 54" />
          <path d="M122 29c14-3 20 6 17 16" />
          <path d="M160 152c7-4 15-3 21 1" />
          <path d="M45 214c8 3 18 1 24-5M105 214c7 2 14-1 13-9" />
          <path d="M70 153c-4 16-7 30-10 45" />
          <path d="M36 118c-12-10 12-17 1-29s9-15 6-27" strokeWidth="5" />
        </g>

        <g stroke="#111111" strokeWidth="3.6">
          <path d="M129 42c7 11 4 26-8 33" />
          <path d="M119 56c5-5 11 1 6 7" />
          {/* Curly hair. */}
          <path d="M103 34c-5-12 12-17 12-6s-9 6-3-5 22-9 18 2-14 7-6-1 20 2 13 11-12 2-6-2 12 5 6 12" />
          {/* Neck and jumper. */}
          <path d="M113 78l1 13M126 73l9 17M113 90c10 7 18 6 24-1" />
          <path d="M113 90c-12 16-15 36-10 57 14 6 30 8 43 2 6-20 7-38-9-59" />
          {/* One arm props them up from behind. */}
          <path d="M140 101c14 9 21 26 29 44M134 115c9 10 16 22 22 34M157 149c4-7 14-7 21-1" />
          {/* The other rests in their lap. */}
          <path d="M120 101c-6 17-13 30-31 39M130 112c-6 17-15 29-32 37M89 140c-10 1-13 8-6 11s12 0 15-2" />
          {/* Legs over the edge. */}
          <path d="M104 146c-14 1-27-3-38 4M142 156c-20 6-38 6-50 9" />
          <path d="M66 150c-3 19-8 37-12 55M84 163c-6 15-11 30-16 44" />
          <path d="M92 165c1 13 5 25 9 35M105 160c0 13 4 26 8 37" />
          <path d="M54 205c-10-1-19 6-14 9s21 2 28-7M101 200c-3 8 2 14 13 12s7-11-1-15" />
          {/* A cup beside them, with the steam drawn in blue above. */}
          <path d="M26 128l4 21h14l4-21c-7 3-15 3-22 0zM47 133c10-2 9 10-2 10" />
        </g>
      </g>
      {/* The face is left smooth: the crayon effect would make the small nose jagged. */}
      <path
        d="M111 33C104 34 100 37 97 42C93 40 87 41 88 46C89 49 92 50 94 51C92 54 92 56 95 58C91 68 100 79 116 78"
        stroke="#111111"
        strokeWidth="3.6"
      />
      <path d="M97 59c3 2 5 2 7 0M103 47h1" stroke="#111111" strokeWidth="3.6" />
    </svg>
  );
}
