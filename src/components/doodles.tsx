// Small hand-drawn marks used across the site. Decoration only, in the surrounding text colour.
// The loose ones show from 1024px width up, so they never crowd the text on small screens.
// Give them a position with className, inside a parent that has `relative`.

const pen = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

function Mark({ box, className, children }: { box: string; className: string; children: React.ReactNode }) {
  return (
    <svg viewBox={box} className={`pointer-events-none absolute hidden lg:block ${className}`} aria-hidden="true">
      {children}
    </svg>
  );
}

// Sits under a word. The word's wrapper needs `relative inline-block`.
export function Underline() {
  return (
    <svg
      viewBox="0 0 260 18"
      className="absolute -bottom-2 left-0 h-3 w-full"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path d="M4 11c50-6 118-8 190-5 24 1 44 2 62 1M38 15c46-4 100-4 150-2" {...pen} />
    </svg>
  );
}

// A paper plane with a looping trail.
export function Plane({ className }: { className: string }) {
  return (
    <Mark box="0 0 200 120" className={`w-40 ${className}`}>
      <path d="M6 108c30 4 62-6 66-28 3-17-18-22-22-8-5 18 26 28 62 6 12-7 22-16 30-26" {...pen} strokeDasharray="2 9" />
      <path d="M140 40l52-30-20 54-11-19-21-5ZM161 45l31-35" {...pen} />
    </Mark>
  );
}

// Doodles of what Formora does. Lines take the text colour; the touch of accent is the "answer".
// On a coloured panel, set --doodle-answer or --doodle-paper (the pen's fill) in className.
const answer = { ...pen, stroke: "var(--doodle-answer, var(--color-accent))", strokeWidth: 3 } as const;

type MarkProps = { className: string };

// A form being filled in with a pen.
export function FormFill({ className }: MarkProps) {
  return (
    <Mark box="0 0 120 110" className={`w-28 ${className}`}>
      <path d="M14 8c22-3 44-2 66 0 2 32 2 62 0 94-22 2-44 2-66 0-2-32-2-62 0-94Z" {...pen} />
      <path d="M26 24h38M26 44h9v9h-9zM43 49h24M26 63h9v9h-9zM43 68h18M26 88h12" {...pen} />
      <path d="m27 47 4 4 9-11M38 89c5-7 7 3 12-2s6 2 11-1" {...answer} />
      <path d="M64 90l5-17 33-34c5-3 14 6 11 11L80 84l-16 6Z" {...pen} fill="var(--doodle-paper, var(--color-cream))" />
      <path d="M95 47l11 11M69 73l11 11" {...pen} />
    </Mark>
  );
}

// An infinity sign drawn in one go, for unlimited responses.
export function Endless({ className }: MarkProps) {
  return (
    <Mark box="0 0 120 70" className={`w-28 ${className}`}>
      <path d="M60 36C46 14 12 10 10 34s34 26 50 2 52-22 50 2-36 20-50-2" {...pen} />
      <path d="M30 62c18 6 42 5 58-1" {...answer} />
    </Mark>
  );
}

// A question and its answer, as a conversation.
export function Chat({ className }: MarkProps) {
  return (
    <Mark box="0 0 120 100" className={`w-28 ${className}`}>
      <path d="M8 12c24-4 46-4 66 0 4 12 4 24 0 34-14 3-28 3-40 2L18 60l4-14c-6-1-11-2-14-4-3-10-3-20 0-30Z" {...pen} />
      <path d="M31 24c2-9 18-7 14 2-2 4-7 4-7 9M38 41h.5" {...pen} />
      <path d="M50 62c18-4 42-4 60 0 3 8 3 17 0 25l-12 2 3 10-17-9c-12 1-23 0-34-2-3-9-3-18 0-26Z" {...answer} />
      <path d="m68 76 7 7 15-15" {...answer} />
    </Mark>
  );
}

// A signature being written.
export function Signing({ className }: MarkProps) {
  return (
    <Mark box="0 0 130 90" className={`w-32 ${className}`}>
      <path d="M8 76c30-3 70-3 114 0M12 54l12 12M24 54 12 66" {...pen} />
      <path d="M32 66c8-20 18-34 20-24s-10 30-2 28 14-22 20-18-4 18 4 16 8-10 14-8" {...answer} />
      <path d="m88 60 3-13 24-32c5-3 13 3 10 9L101 56l-13 4ZM108 24l10 8" {...pen} />
    </Mark>
  );
}

// An opinion scale with one number circled.
export function Scale({ className }: MarkProps) {
  return (
    <Mark box="0 0 130 60" className={`w-32 ${className}`}>
      <path d="M8 24h18v18H8zM34 24h18v18H34zM60 24h18v18H60zM86 24h18v18H86zM112 24h10v18h-10" {...pen} />
      <path d="M95 12c-18 0-20 40 1 42s22-36 3-41c-6-2-12 1-15 4" {...answer} />
    </Mark>
  );
}

// One question leading to two, for logic.
export function Branch({ className }: MarkProps) {
  return (
    <Mark box="0 0 120 100" className={`w-24 ${className}`}>
      <path d="M38 8h44v22H38zM8 70h40v22H8zM72 70h40v22H72z" {...pen} />
      <path d="M60 30c0 22-30 14-32 38m-7-8 7 9 8-8" {...pen} />
      <path d="M60 30c0 22 30 14 32 38m-8-8 8 9 7-8" {...answer} />
    </Mark>
  );
}

// Responses going up.
export function Results({ className }: MarkProps) {
  return (
    <Mark box="0 0 120 100" className={`w-24 ${className}`}>
      <path d="M10 8c-2 30-2 56 0 82 34 2 70 2 102 0M24 90V66h14v24M50 90V50h14v40M76 90V36h14v54" {...pen} />
      <path d="M20 48c24-6 52-18 80-34m-15 0 16-1-5 15" {...answer} />
    </Mark>
  );
}

// An answer flying out in an envelope, for the email embed.
export function Mail({ className }: MarkProps) {
  return (
    <Mark box="0 0 130 90" className={`w-28 ${className}`}>
      <path d="M40 18c28-3 54-3 80 0 2 20 2 40 0 58-28 3-54 3-80 0-2-20-2-38 0-58ZM41 20l39 32 39-32" {...pen} />
      <path d="M6 32h22M12 47h18M4 62h22" {...answer} />
    </Mark>
  );
}

// A brush painting a stroke, for themes.
export function Paint({ className }: MarkProps) {
  return (
    <Mark box="0 0 120 100" className={`w-28 ${className}`}>
      <path d="M10 82c18-14 30 8 48-4s22-6 28-2" {...answer} strokeWidth={9} />
      <path d="M58 66c-2-12 4-20 14-22l12 11c0 12-10 18-26 11ZM72 44l6-8 14 12-8 7M80 37l24-28c6-5 14 2 10 8L91 46" {...pen} />
      <path d="M16 24h.5M34 14h.5M38 36h.5" {...pen} strokeWidth={9} />
    </Mark>
  );
}
