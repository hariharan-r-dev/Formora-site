import type { Metadata } from "next";
import { PeekingPerson } from "@/components/doodle-people";
import { Branch, Chat, Endless, FormFill, Mail, Plane, Results, Underline } from "@/components/doodles";
import { APP_URL, SiteFooter, SiteHeader, outline, primary } from "@/components/site-chrome";

export const metadata: Metadata = {
  title: "Formora price: free plan with unlimited responses, and Pro",
  description:
    "Start free with unlimited responses, logic, scoring and signatures. Pro at $19 a month adds your own branding and drop-off per question. Pro is coming soon.",
};

const free = [
  "Unlimited responses",
  "All 25 kinds of question and screen",
  "Logic, scoring and calculations",
  "Signatures and file uploads up to 4 MB",
  "About two dozen themes and your logo",
  "Link, QR code and embed code",
  "Views, starts and completion rate",
  "CSV export and Google Sheets",
];

const pro = [
  "Remove the Formora badge",
  "Drop-off for each question",
  "More storage for files",
  "A higher video and audio allowance (coming soon)",
  "Your own domain for forms (coming soon)",
];

// Yes = included, a string = a note, null = not included.
// Every row marked yes must be a built feature (MARKETING_BRIEF.md, section 3).
// "Coming soon" rows are planned and not built.
type Cell = true | string | null;
const groups: { name: string; rows: [string, Cell, Cell][] }[] = [
  {
    name: "Build",
    rows: [
      ["Responses", "Unlimited", "Unlimited"],
      ["25 kinds of question and screen", true, true],
      ["Topic templates and your own saved templates", true, true],
      ["About two dozen themes, your logo, pictures and video", true, true],
      ["Phone, tablet and desktop preview", true, true],
      ["File uploads", "4 MB per file", "4 MB per file"],
      ["Storage for files", "Limit per account", "Larger limit"],
      ["Video and audio answers", "Monthly allowance, coming soon", "Higher allowance, coming soon"],
    ],
  },
  {
    name: "Make it smart",
    rows: [
      ["Show, hide or skip questions", true, true],
      ["Scoring, variables and calculations", true, true],
      ["Earlier answers inside later questions", true, true],
      ["Signatures", true, true],
      ["Thank-you page that depends on the result", true, true],
      ["Send people to a web address at the end", true, true],
      ["Hidden fields filled from the link", true, true],
    ],
  },
  {
    name: "Share and brand",
    rows: [
      ["Link, QR code and social buttons", true, true],
      ["Website embed, popup, slider and email embed", true, true],
      ["Closing date, response limit, one response per browser", true, true],
      ["Your own preview picture, title and icon", true, true],
      ["Buttons and messages in six languages", "One language per form", "One language per form"],
      ["Formora badge on your forms", "Shown", "Removed"],
      ["Your own domain for forms", null, "Coming soon"],
    ],
  },
  {
    name: "Understand",
    rows: [
      ["Views, starts and completion rate", true, true],
      ["Where people dropped off, question by question", null, true],
      ["Summary of each question and table of responses", true, true],
      ["File downloads and CSV export", true, true],
      ["Copy responses to a Google Sheet", true, true],
      ["Email for each new response", "Coming soon", "Coming soon"],
    ],
  },
];

const questions = [
  {
    q: "Is Formora free?",
    a: "Yes. The Free plan has unlimited responses, logic, scoring and signatures, with no card needed.",
  },
  {
    q: "What does Pro add?",
    a: "Pro removes the Formora badge, shows where people dropped off on each question, and gives you more file storage. An own domain and a higher video allowance are planned.",
  },
  {
    q: "When can I buy Pro?",
    a: "Not yet. Pro is coming soon and the price may change before launch. We will list it here before anyone is asked to pay.",
  },
  {
    q: "Are there any limits?",
    a: "File uploads are limited to 4 MB each, and each account has a storage limit. Each form uses one language for its buttons and messages.",
  },
  {
    q: "Can I collect payments or get an email for each response?",
    a: "Payments are not available. Email for each new response is coming soon. Today you can see responses in the app, export them as CSV or copy them to a Google Sheet.",
  },
  {
    q: "Can my team share one account?",
    a: "Not yet. Each account is for one person.",
  },
];

function Check() {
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

function Value({ value }: { value: Cell }) {
  if (value === true) {
    return (
      <td className="py-3 pr-4">
        <span className="flex items-center gap-2">
          <Check />
          <span className="sr-only">Included</span>
        </span>
      </td>
    );
  }
  if (value === null) {
    return (
      <td className="py-3 pr-4 text-soft">
        <span aria-hidden="true">&ndash;</span>
        <span className="sr-only">Not included</span>
      </td>
    );
  }
  return <td className="py-3 pr-4">{value}</td>;
}

export default function Pricing() {
  return (
    <>
      <div className="p-2 sm:p-3">
        <div className="rounded-4xl bg-sky lg:min-h-150">
          <SiteHeader />
          <div className="relative mx-auto max-w-6xl px-4 pt-8 pb-12 lg:pt-12 lg:pb-16">
            <Plane className="top-[34%] right-[8%]" />
            <Results className="top-[2%] right-[26%]" />
            <Endless className="right-[3%] bottom-[14%] rotate-6" />
            <h1 className="max-w-3xl text-5xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-7xl">
              Start free. Pay when you{" "}
              <span className="relative inline-block">
                grow.
                <Underline />
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-2xl font-medium">
              Unlimited responses on the free plan. Pro, at $19 a month, is coming soon.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href={APP_URL} className={`${primary} h-12 px-7`}>
                Create your first form
              </a>
              <a href="#compare" className={`${outline} h-12 px-7`}>
                See what is included
              </a>
            </div>
            <p className="mt-4 text-sm font-medium">No card needed.</p>
          </div>
        </div>
      </div>

      <main>
        <section aria-labelledby="plans" className="mx-auto max-w-5xl px-5 py-14 lg:pt-28">
          <h2 id="plans" className="sr-only">
            Plans
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            <article className="rounded-3xl bg-white p-8 ring-2 ring-ink">
              <h3 className="text-2xl font-semibold">Free</h3>
              <p className="mt-2 text-soft">Everything you need to ask and follow up.</p>
              <p className="mt-6 text-5xl font-semibold tracking-tight">$0</p>
              <p className="mt-1 text-sm text-soft">No card needed.</p>
              <a href={APP_URL} className={`${primary} mt-6 h-12 w-full`}>
                Create a form
              </a>
              <ul className="mt-8 space-y-3">
                {free.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <Check />
                    {item}
                  </li>
                ))}
              </ul>
            </article>

            <article className="relative rounded-3xl border-2 border-dashed border-ink/30 p-8">
              <PeekingPerson className="right-8 -top-[6.3rem]" />
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-2xl font-semibold">Pro</h3>
                <span className="rounded-full bg-sky px-3 py-1 text-xs font-semibold">
                  Coming soon
                </span>
              </div>
              <p className="mt-2 text-soft">Your brand, and more room.</p>
              <p className="mt-6 text-5xl font-semibold tracking-tight">
                $19<span className="text-lg font-medium text-soft"> / month</span>
              </p>
              <p className="mt-1 text-sm text-soft">
                Or $15 a month, billed yearly ($180). Planned price, not on sale yet.
              </p>
              <span
                aria-disabled="true"
                className="mt-6 inline-flex h-12 w-full items-center justify-center rounded-full border border-ink/30 text-sm font-semibold text-soft"
              >
                Not available yet
              </span>
              <p className="mt-8 font-medium">Everything in Free, plus:</p>
              <ul className="mt-3 space-y-3">
                {pro.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <Check />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm text-soft">
                The price and list may change before launch.
              </p>
            </article>
          </div>
        </section>

        <section id="compare" className="scroll-mt-6 bg-white px-5 py-14">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-center text-4xl font-semibold tracking-tight">
              What is{" "}
              <span className="relative inline-block text-accent">
                included
                <Underline />
              </span>
            </h2>
            <p className="mt-4 text-center text-soft">
              Compare Free and Pro. Items marked coming soon are planned and not built yet.
            </p>
            <div className="mt-10 overflow-x-auto">
              <table className="w-full min-w-170 text-left text-sm">
                <thead>
                  <tr className="border-b-2 border-ink">
                    <th scope="col" className="py-3 pr-4 font-semibold">
                      Feature
                    </th>
                    <th scope="col" className="w-52 py-3 pr-4 font-semibold">
                      Free
                    </th>
                    <th scope="col" className="w-52 py-3 pr-4 font-semibold">
                      Pro
                    </th>
                  </tr>
                </thead>
                {groups.map((group) => (
                  <tbody key={group.name}>
                    <tr>
                      <th
                        scope="rowgroup"
                        colSpan={3}
                        className="pt-8 pb-2 text-left text-base font-semibold text-accent"
                      >
                        {group.name}
                      </th>
                    </tr>
                    {group.rows.map(([feature, freeValue, proValue]) => (
                      <tr key={feature} className="border-b border-ink/10">
                        <th scope="row" className="py-3 pr-4 font-normal">
                          {feature}
                        </th>
                        <Value value={freeValue} />
                        <Value value={proValue} />
                      </tr>
                    ))}
                  </tbody>
                ))}
              </table>
            </div>
          </div>
        </section>

        <section id="faq" className="relative mx-auto max-w-3xl px-5 py-14">
          <Chat className="top-6 left-6 -rotate-6" />
          <Branch className="top-8 right-6 rotate-6" />
          <h2 className="text-center text-4xl font-semibold tracking-tight">Questions</h2>
          <div className="mt-10 divide-y divide-ink/15 border-y border-ink/15">
            {questions.map((item) => (
              <details key={item.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold">
                  {item.q}
                  <span
                    className="text-2xl leading-none text-accent group-open:rotate-45"
                    aria-hidden="true"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 text-soft">{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="px-2 pb-2 sm:px-3 sm:pb-3">
          <div className="relative mx-auto max-w-6xl rounded-3xl bg-ink px-6 py-12 text-center text-white">
            <FormFill className="top-4 left-4 scale-75 -rotate-6 text-sky [--doodle-answer:white] [--doodle-paper:var(--color-ink)]" />
            <Mail className="right-4 bottom-4 scale-75 rotate-6 text-sky [--doodle-answer:white]" />
            <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
              Your first form is free. Upgrade when you need more.
            </h2>
            <a
              href={APP_URL}
              className="mt-8 inline-flex h-12 items-center justify-center rounded-full bg-white px-7 text-sm font-semibold text-ink hover:bg-sky"
            >
              Create your first form
            </a>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
