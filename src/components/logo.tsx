// The Formora logo: nine choices where the picked ones spell F, and the name.
// app/icon.svg draws the same mark for the browser tab, so change both together.
const places = [16, 50, 84];
// The picked dots in each row, top to bottom, counted from the left.
const picked = [3, 2, 1];

export default function Logo() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg viewBox="0 0 100 100" className="size-[1.4em] shrink-0" aria-hidden="true">
        {places.map((y, row) =>
          places.map((x, column) => (
            <circle
              key={`${x}-${y}`}
              cx={x}
              cy={y}
              r="13"
              fill="var(--color-ink)"
              // A faint dot still shows on both the blue panel and the cream page.
              opacity={column < picked[row] ? 1 : 0.25}
            />
          )),
        )}
      </svg>
      Formora
    </span>
  );
}
