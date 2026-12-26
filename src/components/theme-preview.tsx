"use client";

import { useState } from "react";

// Colours copied from the app's themes, so the preview shows what a form really looks like.
const themes = [
  { name: "Harbour", bg: "#a3bdff", text: "#142d6f", button: "#142d6f", onButton: "#ffffff" },
  { name: "Paper", bg: "#ffffff", text: "#1c1917", button: "#1c1917", onButton: "#ffffff" },
  { name: "Midnight", bg: "#0f172a", text: "#f1f5f9", button: "#818cf8", onButton: "#0f172a" },
  { name: "Ocean", bg: "#ecfeff", text: "#083344", button: "#0e7490", onButton: "#ffffff" },
  { name: "Forest", bg: "#14291f", text: "#ecfdf5", button: "#6ee7b7", onButton: "#052e1b" },
  { name: "Sunset", bg: "#fff7ed", text: "#431407", button: "#c2410c", onButton: "#ffffff" },
  { name: "Rose", bg: "#fffafb", text: "#500724", button: "#be185d", onButton: "#ffffff" },
  { name: "Marigold", bg: "#ffd451", text: "#2a1c00", button: "#2a1c00", onButton: "#ffffff" },
];

export default function ThemePreview() {
  const [theme, setTheme] = useState(themes[0]);

  return (
    <div className="overflow-hidden rounded-3xl border border-ink/15 bg-white">
      <p className="border-b border-ink/10 px-6 py-4 text-sm text-soft">Welcome screen preview</p>
      <div
        className="flex min-h-72 flex-col items-center justify-center px-6 py-10 text-center transition-colors"
        style={{ background: theme.bg, color: theme.text }}
      >
        <p className="text-2xl font-semibold tracking-tight">Join our next event</p>
        <p className="mt-3">It takes about a minute.</p>
        <span
          className="mt-6 rounded-lg px-6 py-2.5 font-medium"
          style={{ background: theme.button, color: theme.onButton }}
        >
          Start
        </span>
      </div>
      <div className="border-t border-ink/10 px-6 py-5">
        <p id="theme-label" className="text-sm font-semibold">
          Theme: {theme.name}
        </p>
        <div role="group" aria-labelledby="theme-label" className="mt-3 flex flex-wrap gap-3">
          {themes.map((t) => (
            <button
              key={t.name}
              type="button"
              aria-label={t.name}
              aria-pressed={theme.name === t.name}
              onClick={() => setTheme(t)}
              className={`size-10 cursor-pointer rounded-full border border-ink/20 ${
                theme.name === t.name ? "ring-2 ring-ink ring-offset-2" : ""
              }`}
              style={{ background: `linear-gradient(135deg, ${t.bg} 50%, ${t.button} 50%)` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
