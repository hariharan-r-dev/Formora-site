import RatingDemo from "@/components/rating-demo";

const APP_URL = "https://formorahq.vercel.app";

const button =
  "inline-flex items-center justify-center rounded-full text-sm font-semibold";
const primary = `${button} bg-ink text-white hover:bg-ink/90`;
const outline = `${button} border border-ink bg-transparent hover:bg-ink hover:text-white`;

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

const included = [
  "Unlimited responses",
  "25 kinds of question and screen",
  "Logic, scoring and calculations",
  "About two dozen themes and your logo",
  "Link, QR code and embed code",
  "Views, completion rate and drop-off",
  "CSV export and Google Sheets",
  "Closing date and response limit",
  "Switch off the Formora badge",
];

const themes = [
  { name: "Paper", bg: "#ffffff", text: "#1c1917" },
  { name: "Midnight", bg: "#0f172a", text: "#f1f5f9" },
  { name: "Ocean", bg: "#ecfeff", text: "#083344" },
  { name: "Forest", bg: "#14291f", text: "#ecfdf5" },
  { name: "Sunset", bg: "#fff7ed", text: "#431407" },
  { name: "Marigold", bg: "#ffd451", text: "#2a1c00" },
];

const dropOff = [
  { label: "Started", value: 100 },
  { label: "Question 2", value: 84 },
  { label: "Question 3", value: 71 },
  { label: "Finished", value: 66 },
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

function Feature({
  label,
  title,
  text,
  flip,
  children,
}: {
  label: string;
  title: string;
  text: string;
  flip?: boolean;
  children: React.ReactNode;
}) {
  return (
    <article className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
      <div className={flip ? "lg:order-2" : ""}>
        <p className="flex items-center gap-2 text-sm font-medium text-accent">
          <span className="size-2 rounded-full bg-accent" aria-hidden="true" />
          {label}
        </p>
        <h3 className="mt-4 text-3xl font-semibold tracking-tight text-balance">{title}</h3>
        <p className="mt-4 max-w-md text-soft">{text}</p>
        <a href={APP_URL} className={`${outline} mt-6 h-11 px-6`}>
          Create a form
        </a>
      </div>
      <div
        className="flex min-h-72 items-center justify-center rounded-3xl bg-sky p-6 sm:p-10"
        aria-hidden="true"
      >
        <div className="w-full max-w-sm rounded-3xl bg-white p-6">
          {children}
        </div>
      </div>
    </article>
  );
}

const navLink = "text-sm font-medium text-ink hover:underline";

export default function Home() {
  return (
    <>
      <div className="p-2 sm:p-3">
        <div className="rounded-3xl bg-sky">
          <header className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-4">
            <a href="#" className="text-xl font-semibold">
              Formora
            </a>
            <nav aria-label="Page sections" className="hidden gap-7 rounded-full bg-white px-7 py-3 md:flex">
              <a href="#why" className={navLink}>
                Why Formora
              </a>
              <a href="#uses" className={navLink}>
                Uses
              </a>
              <a href="#free" className={navLink}>
                Price
              </a>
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

          <div className="mx-auto max-w-6xl px-4 pt-12 pb-40 lg:pt-20">
            <p className="text-sm font-semibold">
              Forms for startups, freelancers and colleges
            </p>
            <div className="mt-4 grid items-end gap-6 lg:grid-cols-[3fr_2fr] lg:gap-16">
              <h1 className="text-6xl leading-[1.05] font-semibold tracking-tight sm:text-8xl">
                <span className="block">Startups,</span>
                <span className="block">build on</span>
                <span className="block">Formora</span>
              </h1>
              <p className="max-w-md text-2xl font-medium lg:pb-2">
                Free forms with unlimited responses, for interview calls, product feedback and star
                ratings.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3">
              <a href={APP_URL} className={`${primary} h-12 px-7`}>
                Create your first form
              </a>
              <p className="text-sm font-medium">Every feature is included</p>
            </div>
          </div>
        </div>
      </div>

      <main>
        <div id="example" className="mx-auto -mt-32 max-w-3xl -rotate-1 scroll-mt-6 px-5">
          <RatingDemo />
          <p className="mt-3 text-center text-sm text-soft">An example question. Nothing is saved.</p>
        </div>

        <section id="why" className="mx-auto max-w-6xl px-5 py-20 lg:py-28">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
              Everything you need to <span className="text-accent">ask and follow up</span>
            </h2>
            <p className="mt-5 text-soft">
              A long page of fields feels like paperwork. Give people one clear question, in your own
              style.
            </p>
          </div>

          <div className="mt-20 space-y-24">
            <Feature
              label="Answering"
              title="Easy to answer"
              text="One question in the middle of the screen, on phone or computer. Or group questions into pages."
            >
              <p className="font-semibold">What is your name?</p>
              <div className="mt-3 rounded-lg border-2 border-sky px-3 py-3">Meera</div>
              <div className="mt-3 w-fit rounded-lg bg-ink px-4 py-2 text-sm font-medium text-white">
                Next
              </div>
            </Feature>

            <Feature
              flip
              label="Design"
              title="Looks like yours"
              text="Pick from about two dozen themes, then add your logo, pictures and video."
            >
              <div className="grid grid-cols-3 gap-2">
                {themes.map((theme) => (
                  <div
                    key={theme.name}
                    className="rounded-lg border border-black/10 px-2 py-5 text-center text-xs font-medium"
                    style={{ background: theme.bg, color: theme.text }}
                  >
                    {theme.name}
                  </div>
                ))}
              </div>
            </Feature>

            <Feature
              label="Results"
              title="Easy to follow up"
              text="See where people stopped, read a summary of each question and copy responses to a Google Sheet."
            >
              <div className="space-y-3 text-sm">
                {dropOff.map((row) => (
                  <div key={row.label} className="flex items-center gap-3">
                    <span className="w-24 text-soft">{row.label}</span>
                    <div className="h-4 flex-1">
                      <div
                        className="h-full rounded-sm bg-accent"
                        style={{ width: `${row.value}%` }}
                      />
                    </div>
                  </div>
                ))}
                <p className="pt-1 text-xs text-soft">Example figures</p>
              </div>
            </Feature>
          </div>
        </section>

        <div className="px-2 pb-2 sm:px-3 sm:pb-3">
          <div className="relative mx-auto max-w-3xl px-3">
            <p className="-rotate-1 rounded-3xl bg-ink px-8 py-12 text-3xl font-semibold tracking-tight text-balance text-white sm:px-12 sm:text-4xl">
              Forms that feel like a conversation. One question, then the next.
            </p>
          </div>

          <section id="uses" className="mt-16 rounded-3xl bg-white px-5 py-20">
            <div className="mx-auto max-w-6xl">
              <div className="text-center">
                <h2 className="text-4xl font-semibold tracking-tight">What you can collect</h2>
                <p className="mt-4 text-soft">
                  Share each form as a link or QR code, or embed it on your site.
                </p>
              </div>
              <div className="mt-14 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
                {uses.map((use) => (
                  <article key={use.title} className="border-t-2 border-ink pt-4">
                    <h3 className="text-lg font-semibold">{use.title}</h3>
                    <p className="mt-2 text-soft">{use.text}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>
        </div>

        <section id="free" className="mx-auto max-w-4xl px-5 py-20 text-center lg:py-28">
          <h2 className="text-4xl font-semibold tracking-tight">Everything is free</h2>
          <p className="mt-4 text-soft">Every feature is included.</p>
          <ul className="mt-10 grid gap-3 text-left sm:grid-cols-2 lg:grid-cols-3">
            {included.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <Check />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm text-soft">
            File uploads are limited to 4 MB each, and each account has a storage limit.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={APP_URL} className={`${primary} h-12 px-7`}>
              Create your first form
            </a>
            <a href="#example" className={`${outline} h-12 px-7`}>
              Try a form
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-ink/15">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-lg font-semibold">Formora</p>
            <p className="mt-1 text-sm text-soft">Forms that feel like a conversation.</p>
          </div>
          <nav className="flex gap-6 text-sm font-medium text-soft">
            <a href="#why" className="hover:text-ink">
              Why Formora
            </a>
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
    </>
  );
}
