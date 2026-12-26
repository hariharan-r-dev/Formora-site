import Link from "next/link";
import DemoVideo from "@/components/demo-video";
import { CheeringPerson } from "@/components/doodle-people";
import { Chat, Endless, FormFill, Mail, Plane, Scale, Signing, Underline } from "@/components/doodles";
import FeatureSections from "@/components/feature-sections";
import ShareTabs from "@/components/share-tabs";
import ReachingPerson from "@/components/reaching-person";
import SittingPerson from "@/components/sitting-person";
import { SiteFooter, SiteHeader, outline, primary } from "@/components/site-chrome";
import Waitlist from "@/components/waitlist";

/* For the hidden "What you can collect" section.
const uses = [
  {
    title: "Startups: interview calls",
    text: "Collect details, resumes and short video answers before you call candidates.",
  },
  {
    title: "Freelancers: product feedback",
    text: "Start from the product review template and hear what your customers think.",
  },
  {
    title: "One-question reviews",
    text: "Ask \"How would you rate us?\" with stars, then see the answers in one summary.",
  },
  {
    title: "Colleges: student data",
    text: "Collect student details and documents, and set a closing date for submissions.",
  },
];
*/

export default function Home() {
  return (
    <>
      <div className="p-2 sm:p-3">
        <div className="rounded-4xl bg-sky lg:min-h-150">
          <SiteHeader />

          <div className="relative mx-auto max-w-6xl px-4 pt-6 pb-44 lg:pt-8 lg:pb-24">
            <Plane className="top-[12%] left-[41%]" />
            <Chat className="top-[2%] right-[5%]" />
            <FormFill className="right-0 bottom-[10%] scale-75 rotate-6 [--doodle-paper:var(--color-sky)]" />
            <div className="grid items-end gap-6 lg:grid-cols-[3fr_2fr] lg:gap-16">
              <h1 className="text-5xl leading-[1.05] font-semibold tracking-tight sm:text-7xl">
                <span className="block">Everyone,</span>
                <span className="block">ask with</span>
                <span className="relative block w-fit pb-2">
                  Formora
                  <Underline />
                </span>
              </h1>
              <p className="max-w-md text-xl font-medium sm:text-2xl lg:pb-1">
                Free forms with unlimited responses, for interview calls, product feedback and star
                ratings.
              </p>
            </div>
            <div className="mt-6 flex flex-col items-start gap-2">
              <Waitlist field />
              <p className="px-4 text-sm font-medium">Early access. Nothing to pay now.</p>
            </div>
          </div>
        </div>
      </div>

      <main>
        <div className="relative mx-auto -mt-16 max-w-3xl px-5">
          <p className="-rotate-1 rounded-3xl bg-white px-8 py-14 text-center text-3xl font-semibold tracking-tight text-balance text-ink sm:px-10 sm:py-20 sm:text-4xl">
            <span className="block">Forms that feel like a conversation.</span>
            <span className="block">One question, then the next.</span>
          </p>
          {/* Placed so the seat (150 of 220 units down) rests on the card's top edge. */}
          <SittingPerson className="-top-24 right-6 w-32 sm:-top-[8.1rem] sm:right-8 sm:w-44" />
        </div>

        <section id="demo" aria-labelledby="demo-title" className="relative mx-auto max-w-6xl px-5 pt-14 lg:pt-20">
          <Signing className="top-16 left-[12%] -rotate-6 text-ink" />
          <Scale className="top-20 right-[12%] rotate-6 text-ink" />
          <h2
            id="demo-title"
            className="mb-8 text-center text-4xl font-semibold tracking-tight text-balance sm:text-5xl"
          >
            See how <span className="text-accent">easy it is</span>
          </h2>
          <DemoVideo />
        </section>

        <section id="why" className="mx-auto max-w-6xl px-5 py-14 lg:py-20">
          <div className="relative mx-auto max-w-2xl text-center">
            <FormFill className="-top-4 -left-40 -rotate-6" />
            <Endless className="top-6 -right-40 rotate-6" />
            <h2 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
              Everything you need to <span className="text-accent">ask and follow up</span>
            </h2>
            <p className="mt-5 text-soft">
              A long page of fields feels like paperwork. Give people one clear question, in your own
              style.
            </p>
          </div>

          <FeatureSections />
        </section>

        <ShareTabs />

        <div className="px-2 pb-2 sm:px-3 sm:pb-3">
          {/* "What you can collect" is hidden for now. Restore the "uses" list above too.
          <section id="uses" className="mt-10 rounded-3xl bg-white px-5 py-14">
            <div className="mx-auto max-w-6xl">
              <div className="text-center">
                <h2 className="text-4xl font-semibold tracking-tight">What you can collect</h2>
                <p className="mt-4 text-soft">
                  Share each form as a link or QR code, or embed it on your site.
                </p>
              </div>
              <div className="mt-10 grid gap-x-12 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
                {uses.map((use) => (
                  <article key={use.title} className="border-t-2 border-ink pt-4">
                    <h3 className="text-lg font-semibold">{use.title}</h3>
                    <p className="mt-2 text-soft">{use.text}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>
          */}
        </div>

        <section id="free" aria-labelledby="free-title" className="px-2 py-14 sm:px-3 lg:py-20">
          <div className="relative overflow-hidden rounded-4xl bg-sky px-5 pt-14 text-center lg:pt-20">
            <Mail className="top-14 left-[1%] scale-75 -rotate-6" />
            <Endless className="top-32 right-[5%] rotate-6" />
            <h2 id="free-title" className="text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
              Unlimited responses, free to start
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg font-medium">
              Ask as many people as you like. The free plan needs no card.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {/* The wrapper keeps the rope tied to the button. The rope runs from the panel's top to the button. */}
              <span className="relative inline-flex">
                <ReachingPerson className="right-[calc(100%-14px)] -top-[13.75rem] hidden xl:block" />
                <Waitlist className={`${primary} h-12 px-7`} />
              </span>
              <Link href="/pricing" className={`${outline} h-12 px-7`}>
                See Free and Pro
              </Link>
            </div>
            <p className="mt-5 text-sm">
              Files up to 4 MB each, with a storage limit per account. Pro, at $15 a month, is coming
              soon.
            </p>

            {/* Phones get a doodle in place of the example answers. */}
            <div className="relative mt-6 h-58 sm:hidden">
              <CheeringPerson className="bottom-3 left-1/2 -translate-x-1/2" />
            </div>

            {/* Example answers rising out of the panel. Decoration only. */}
            <div
              className="mx-auto mt-12 hidden max-w-4xl translate-y-4 items-end gap-4 text-left sm:grid sm:grid-cols-3"
              aria-hidden="true"
            >
              <div className="-rotate-3 rounded-t-3xl bg-white p-6 pb-10">
                <p className="text-sm font-semibold">How was your visit?</p>
                <p className="mt-3 text-3xl tracking-wide">★★★★★</p>
              </div>
              <div className="rounded-t-3xl bg-white p-6 pb-14">
                <p className="text-sm font-semibold">Which food would you like?</p>
                <p className="mt-3 rounded-lg bg-ink px-4 py-2.5 text-sm font-medium text-white">
                  Vegetarian
                </p>
                <p className="mt-2 rounded-lg border-2 border-ink px-4 py-2 text-sm font-medium">Vegan</p>
              </div>
              <div className="hidden rotate-3 rounded-t-3xl bg-white p-6 pb-10 sm:block">
                <p className="text-sm font-semibold">Sign here</p>
                <svg viewBox="0 0 160 50" className="mt-3 w-full" fill="none">
                  <path
                    d="M8 36c12-22 22-30 24-22s-12 32-4 30 18-24 26-22-4 20 6 18 16-18 24-14 0 16 12 12 20-12 30-10 14 4 24-2"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
