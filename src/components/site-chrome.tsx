import Link from "next/link";
import Logo from "@/components/logo";
import { LyingPerson } from "@/components/doodle-people";

export const APP_URL = "https://formorahq.vercel.app";

const button =
  "inline-flex items-center justify-center rounded-full text-sm font-semibold";
// Hover is the ink colour mixed 20% with black.
export const primary = `${button} bg-ink text-white hover:bg-[color-mix(in_srgb,var(--color-ink),black_20%)]`;
export const outline = `${button} border border-ink bg-transparent hover:bg-ink hover:text-white`;

// Menu links turn the hover colour (#3461D6) on hover. "Log in" underlines.
const menuLink = "text-base font-medium text-ink transition-colors hover:text-hover";
const navLink = "text-base font-medium text-ink hover:underline";

export function Check() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-4 shrink-0 text-accent"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export function SiteHeader() {
  return (
    <header className="flex items-center justify-between gap-3 px-4 py-5 md:px-12">
      <Link href="/" className="text-xl font-semibold">
        <Logo />
      </Link>
      <nav aria-label="Main" className="hidden h-11 items-center gap-7 rounded-full bg-white px-7 md:flex">
        <Link href="/#why" className={menuLink}>
          Why Formora
        </Link>
        {/* Hidden while the "What you can collect" section is commented out on the home page.
        <Link href="/#uses" className={menuLink}>
          Uses
        </Link>
        */}
        <Link href="/pricing" className={menuLink}>
          Price
        </Link>
      </nav>
      <div className="flex items-center gap-4">
        <a href={APP_URL} className={navLink}>
          Log in
        </a>
        <a href={APP_URL} className={`${primary} h-9 px-4`}>
          Create a form
        </a>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-ink/15 lg:mt-28">
      <div className="relative mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between">
        {/* Lies on the footer's top line, facing into the page. */}
        <LyingPerson className="right-6 -top-[7.6rem] -scale-x-100" />
        <div>
          <p className="text-lg font-semibold">
            <Logo />
          </p>
          <p className="mt-1 text-sm text-soft">Forms that feel like a conversation.</p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-soft">
          <Link href="/#why" className="hover:text-ink">
            Why Formora
          </Link>
          <Link href="/pricing" className="hover:text-ink">
            Price
          </Link>
          <Link href="/faq" className="hover:text-ink">
            FAQ
          </Link>
          <Link href="/privacy" className="hover:text-ink">
            Privacy
          </Link>
          <Link href="/terms" className="hover:text-ink">
            Terms
          </Link>
          <a href={APP_URL} className="hover:text-ink">
            Log in
          </a>
          <a href={APP_URL} className="hover:text-ink">
            Create a form
          </a>
        </nav>
        <p className="text-sm text-soft">&copy; 2026 Formora</p>
      </div>
    </footer>
  );
}
