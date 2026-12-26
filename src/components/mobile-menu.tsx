"use client";

import { MenuIcon, XIcon } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const links = [
  ["/#why", "Why Formora"],
  ["/pricing", "Price"],
  ["/faq", "FAQ"],
] as const;

// The menu on phones: an icon that opens the header's links under it.
export default function MobileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden" onKeyDown={(event) => event.key === "Escape" && setOpen(false)}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-label={open ? "Close menu" : "Open menu"}
        className="flex size-9 cursor-pointer items-center justify-center rounded-full bg-white text-ink"
      >
        {open ? <XIcon className="size-5" /> : <MenuIcon className="size-5" />}
      </button>
      {open && (
        <>
          {/* A tap anywhere else closes it. */}
          <div className="fixed inset-0 z-30" onClick={() => setOpen(false)} />
          {/* Measured from the header, which is "relative". */}
          <nav aria-label="Main" className="absolute top-full right-4 z-40 w-48 rounded-2xl bg-white p-2 shadow-lg">
            {links.map(([href, name]) => (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-4 py-2.5 text-base font-medium text-ink hover:bg-cream"
              >
                {name}
              </Link>
            ))}
          </nav>
        </>
      )}
    </div>
  );
}
