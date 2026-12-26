"use client";

import { useRef, useState } from "react";

const round =
  "flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-ink text-white hover:bg-[color-mix(in_srgb,var(--color-ink),black_20%)]";

function Icon({ path, className = "size-5" }: { path: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`fill-current ${className}`} aria-hidden="true">
      <path d={path} />
    </svg>
  );
}

const PLAY = "M7 4v16l13-8z";
const PAUSE = "M6 4h4v16H6zM14 4h4v16h-4z";
const REPLAY = "M12 5V2L7 6l5 4V7a5 5 0 1 1-5 5H5a7 7 0 1 0 7-7z";

// The video opens with a title card that looks like the poster, so playing from 0 seems stuck.
// Start just after it (INTRO in demo/make_video.py).
const START = 2.7;

// Built by demo/make_video.py. It has captions and no sound, and only loads when played.
export default function DemoVideo() {
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);

  function toggle() {
    const v = video.current;
    if (!v) return;
    if (!started || v.ended) v.currentTime = START;
    if (v.paused) v.play().catch(() => setPlaying(false));
    else v.pause();
  }

  function replay() {
    const v = video.current;
    if (!v) return;
    v.currentTime = START;
    v.play().catch(() => setPlaying(false));
  }

  return (
    <div className="overflow-hidden rounded-3xl border border-ink/15 bg-white">
      <div className="relative bg-sky">
        <video
          ref={video}
          src="/formora-demo.mp4"
          poster="/formora-demo-poster.jpg"
          preload="none"
          muted
          playsInline
          onClick={toggle}
          onPlay={() => {
            setStarted(true);
            setPlaying(true);
          }}
          onPause={() => setPlaying(false)}
          aria-label="How to make a form in Formora: start from a template, add questions, pick a theme, share it and read the answers."
          className="block aspect-video w-full cursor-pointer"
        />
        {/* On phones the button sits in the middle, over a plain cover: the poster's words are
            too small to read there, and the button would cross them. */}
        {!started && (
          <button
            type="button"
            onClick={toggle}
            aria-label="Play the demo video"
            className="group absolute inset-0 flex cursor-pointer items-center justify-center bg-sky sm:items-end sm:bg-transparent sm:pb-[6%]"
          >
            <span className="flex size-16 items-center justify-center rounded-full bg-ink text-white group-hover:bg-[color-mix(in_srgb,var(--color-ink),black_20%)] sm:size-20">
              <Icon path={PLAY} className="size-7 translate-x-0.5 sm:size-9" />
            </span>
          </button>
        )}
      </div>

      {started && (
        <div className="flex justify-center gap-4 py-3">
          <button type="button" onClick={toggle} aria-label={playing ? "Pause" : "Play"} className={round}>
            <Icon path={playing ? PAUSE : PLAY} />
          </button>
          <button type="button" onClick={replay} aria-label="Replay" className={round}>
            <Icon path={REPLAY} />
          </button>
        </div>
      )}
    </div>
  );
}
