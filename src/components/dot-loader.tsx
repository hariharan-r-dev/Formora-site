// The Formora loader: single dots of the logo light up, as if someone is picking, then settle into the F.
// CSS only and self-contained, so it also runs before any script and can be copied into another app.
// With reduced motion switched on, it shows a still F.

const faint = 0.18;

// A frame has one character per dot, row by row: "1" is lit.
const F = "111110100";
const only = (dot: number) => Array.from({ length: 9 }, (_, i) => (i === dot ? "1" : "0")).join("");
const frames = [...[4, 2, 6, 1, 8, 3, 5].map(only), F, F, F];
const seconds = 2.4;

const step = 100 / frames.length;
const css =
  Array.from({ length: 9 }, (_, dot) => {
    const at = (frame: string) => (frame[dot] === "1" ? 1 : faint);
    const stops = frames.map(
      (frame, i) => `${(i * step).toFixed(2)}%,${((i + 0.55) * step).toFixed(2)}%{opacity:${at(frame)}}`,
    );
    return `@keyframes formora-pick-${dot}{${stops.join("")}100%{opacity:${at(frames[0])}}}`;
  }).join("") + "@media (prefers-reduced-motion:reduce){.dot-loader circle{animation:none!important}}";

export default function DotLoader({ className, size = 48 }: { className?: string; size?: number }) {
  return (
    <span role="status" aria-label="Loading" className={`dot-loader ${className ?? ""}`}>
      <style href="formora-loader" precedence="default">
        {css}
      </style>
      <svg viewBox="0 0 100 100" width={size} height={size} style={{ display: "block" }} aria-hidden="true">
        {Array.from({ length: 9 }, (_, i) => (
          <circle
            key={i}
            cx={(i % 3) * 33.33 + 16.67}
            cy={Math.floor(i / 3) * 33.33 + 16.67}
            r="12.7"
            fill="var(--color-ink, #142d6f)"
            style={{
              opacity: F[i] === "1" ? 1 : faint,
              animation: `formora-pick-${i} ${seconds}s infinite`,
            }}
          />
        ))}
      </svg>
    </span>
  );
}
