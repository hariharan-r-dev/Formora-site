"use client";

import { useRef, useState } from "react";

// The "Formora waitlist" form in the app. Entries show in its Results tab.
export const FORM_URL = "https://formorahq.vercel.app/f/ab9c26ff-478d-4912-ad64-0b72a40d5b58";

// The app's embed script opens its slider for anything with this class (see formora-embeds.tsx).
export const OPEN = "formora-open";

const primaryInk = "bg-ink text-white hover:bg-[color-mix(in_srgb,var(--color-ink),black_20%)]";

// "Join waitlist": a button, or an email box with the button, which fills the email into the form.
export default function Waitlist({ field = false, className }: { field?: boolean; className?: string }) {
  const [email, setEmail] = useState("");
  const opener = useRef<HTMLButtonElement>(null);

  if (!field) {
    return (
      <button type="button" className={`${OPEN} cursor-pointer ${className ?? ""}`}>
        Join waitlist
      </button>
    );
  }

  return (
    <form
      onSubmit={(event) => {
        // The browser has checked the email by now.
        event.preventDefault();
        const button = opener.current;
        if (!button) return;
        button.dataset.form = `${FORM_URL}?${new URLSearchParams({ "contact.email": email })}`;
        button.click();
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
      <button type="button" ref={opener} hidden className={OPEN} />
    </form>
  );
}
