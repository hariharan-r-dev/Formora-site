"use client";

import { useRef, useState } from "react";
import DotLoader from "@/components/dot-loader";

// The "Formora waitlist" form in the app. Entries show in its Results tab.
const FORM_URL = "https://formorahq.vercel.app/f/ab9c26ff-478d-4912-ad64-0b72a40d5b58";

const primaryInk = "bg-ink text-white hover:bg-[color-mix(in_srgb,var(--color-ink),black_20%)]";

// "Join waitlist": a button, or an email box with the button. Either slides the form in from
// the right, with the typed email already filled in.
export default function Waitlist({ field = false, className }: { field?: boolean; className?: string }) {
  const panel = useRef<HTMLDialogElement>(null);
  const [email, setEmail] = useState("");
  // Set while the panel is open, so the form only loads when asked for.
  const [src, setSrc] = useState("");

  function open() {
    setSrc(email ? `${FORM_URL}?${new URLSearchParams({ "contact.email": email })}` : FORM_URL);
    panel.current?.showModal();
  }

  return (
    <>
      {field ? (
        <form
          onSubmit={(event) => {
            event.preventDefault();
            open();
          }}
          className="flex w-full max-w-md items-center gap-1 rounded-full bg-white p-1.5"
        >
          <input
            type="email"
            required
            autoComplete="email"
            aria-label="Your email"
            placeholder="Your email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="h-10 min-w-0 flex-1 rounded-full bg-transparent px-4 text-base text-ink"
          />
          <button type="submit" className={`h-10 shrink-0 cursor-pointer rounded-full px-5 text-sm font-semibold ${primaryInk}`}>
            Join waitlist
          </button>
        </form>
      ) : (
        <button type="button" onClick={open} className={`cursor-pointer ${className ?? ""}`}>
          Join waitlist
        </button>
      )}

      <dialog
        ref={panel}
        aria-label="Join waitlist"
        onClose={() => setSrc("")}
        // A click on the dimmed page beside the panel closes it.
        onClick={(event) => event.target === panel.current && panel.current?.close()}
        className="waitlist-panel m-0 ml-auto h-dvh max-h-none w-full max-w-lg bg-white text-base text-ink backdrop:bg-ink/40 open:flex open:flex-col"
      >
        <div className="flex items-center justify-between gap-4 border-b border-ink/15 px-5 py-3">
          <p className="text-lg font-semibold">Join waitlist</p>
          <button
            type="button"
            aria-label="Close"
            onClick={() => panel.current?.close()}
            className="size-9 cursor-pointer rounded-full text-2xl leading-none hover:bg-cream"
          >
            &times;
          </button>
        </div>
        <div className="relative flex-1">
          <div className="absolute inset-0 flex items-center justify-center">
            <DotLoader />
          </div>
          {src && <iframe src={src} title="Join waitlist" className="relative block size-full border-0" />}
        </div>
      </dialog>
    </>
  );
}
