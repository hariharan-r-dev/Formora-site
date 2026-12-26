"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ThrowingPerson } from "@/components/doodle-people";
import DotLoader from "@/components/dot-loader";
import { Plane, Underline } from "@/components/doodles";
import { APP_URL, outline } from "@/components/site-chrome";

// A published form in the Formora app, embedded as a working example.
const TRY_FORM_URL = `${APP_URL}/f/713a6f08-46ab-4e48-bd00-92eba6f4fb3c`;

// A second form for the email tab. It starts with a rating, which an email can show as links.
const EMAIL_FORM_URL = `${APP_URL}/f/fe504446-140c-40cf-89b4-004d5438c99c`;

type TabId = "embed" | "popup" | "email" | "link" | "qr" | "domain";

type Tab = {
  id: TabId;
  tab: string;
  title: string;
  text: string;
  window: string;
  // A tab with a form is live. Without one it shows the drawn example.
  formUrl?: string;
};

// Only options listed in MARKETING_BRIEF.md section 3, plus the custom domain planned for Pro.
const tabs: Tab[] = [
  {
    id: "embed",
    window: "Example website · Inline embed",
    formUrl: TRY_FORM_URL,
    tab: "Website embed",
    title: "Keep it on your website",
    text: "Copy the embed code from the share panel and paste it into your site, as part of a page or as a full page. The form sits right beside your content.",
  },
  {
    id: "popup",
    window: "Example website · Popup",
    formUrl: TRY_FORM_URL,
    tab: "Popup",
    title: "Open it when people need it",
    text: "Show the form as a popup, slider, popover or side tab, so visitors can answer without leaving the page.",
  },
  {
    id: "email",
    window: "Example inbox · Email embed",
    formUrl: EMAIL_FORM_URL,
    tab: "Email embed",
    title: "Start the form in an email",
    text: "People answer the first question with one click in the email, and the form opens on the next question.",
  },
  {
    id: "link",
    window: "Example message · Share link",
    formUrl: TRY_FORM_URL,
    tab: "Share a link",
    title: "Send one link",
    text: "Every form gets its own link and a Copy link button. Send it in a message or post it with the social buttons, and people answer on their phone or computer.",
  },
  {
    id: "qr",
    window: "Example poster · QR code",
    formUrl: TRY_FORM_URL,
    tab: "QR code",
    title: "Put it on paper",
    text: "Show a QR code on a poster, slide or flyer. People scan it and answer on their phone.",
  },
  {
    id: "domain",
    window: "forms.yourcompany.com · Own domain",
    tab: "Own domain",
    title: "Your own web address",
    text: "Planned for Pro: show your forms on an address that belongs to you. It is not available yet.",
  },
];

// The app's own embed script draws the button, and opens the form over the page.
function PopupButton({ formUrl }: { formUrl: string }) {
  const holder = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = document.createElement("div");
    const script = document.createElement("script");
    script.src = `${APP_URL}/embed.js`;
    script.async = true;
    script.dataset.formora = "popup";
    script.dataset.form = formUrl;
    script.dataset.label = "Open form";
    script.dataset.color = "#142d6f";
    script.dataset.textColor = "#ffffff";
    script.dataset.icon = "mail";
    box.appendChild(script);
    holder.current?.appendChild(box);
    return () => box.remove();
  }, [formUrl]);

  return <div ref={holder} className="mt-4 min-h-12" />;
}

function CopyLink({ url }: { url: string }) {
  const [copied, setCopied] = useState(false);

  return (
    <div className="w-full rounded-2xl bg-white p-3">
      {/* How the link looks when it is pasted into a chat. The picture and title are set on the form. */}
      <a href={url} target="_blank" rel="noopener" className="block">
        <Image
          src="/link-preview.webp"
          alt=""
          width={831}
          height={436}
          className="aspect-[831/436] w-full rounded-xl bg-black object-contain"
        />
        <span className="mt-3 block px-1 font-medium">Try sharing this form</span>
        <span className="block px-1 text-sm text-soft">{new URL(url).host}</span>
      </a>
      <div className="mt-3 flex items-center gap-2 rounded-xl border border-ink/15 p-2 pl-4">
        <span className="min-w-0 flex-1 truncate text-sm text-soft">{url}</span>
        <button
          type="button"
          onClick={() => navigator.clipboard.writeText(url).then(() => setCopied(true))}
          className="cursor-pointer rounded-lg bg-ink px-4 py-2 text-sm font-medium text-white"
        >
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
    </div>
  );
}

function ExampleWindow({ tab }: { tab: Tab }) {
  return (
    <div className="mx-auto w-full max-w-[706px] overflow-hidden rounded-3xl border border-ink/15 bg-white">
      <div className="flex items-center gap-4 border-b border-ink/10 bg-cream px-6 py-4">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="size-2 rounded-full bg-ink/20" />
          <span className="size-2 rounded-full bg-ink/20" />
          <span className="size-2 rounded-full bg-ink/20" />
        </span>
        <p className="min-w-0 truncate text-sm text-soft">{tab.window}</p>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-ink/10 px-6 py-5 text-sm">
        {tab.formUrl ? (
          <>
            <p className="font-medium">Try it here. Your answers are saved.</p>
            <a href={tab.formUrl} target="_blank" rel="noopener" className="underline underline-offset-4">
              Open form <span aria-hidden="true">↗</span>
            </a>
          </>
        ) : (
          <p className="font-medium">An example picture, not a working form.</p>
        )}
      </div>
      {tab.id === "embed" && tab.formUrl ? (
        // The top 16px is cut off to hide the form's progress strip and rounded corners.
        <div className="relative overflow-hidden">
          {/* Shows until the form paints over it. */}
          <div className="absolute inset-0 flex items-center justify-center">
            <DotLoader />
          </div>
          <iframe
            key={tab.id}
            src={tab.formUrl}
            title={`Try a Formora form: ${tab.tab}`}
            allow="camera; microphone"
            loading="lazy"
            className="relative -mt-4 block h-140 w-full border-0 md:h-104"
          />
        </div>
      ) : (
        <div
          className="flex min-h-100 items-center justify-center bg-sky p-6 sm:p-10"
          // Drawings are hidden from screen readers. Live examples are not.
          aria-hidden={tab.formUrl ? undefined : true}
        >
          <div className="w-full max-w-md">
            <Preview id={tab.id} />
          </div>
        </div>
      )}
    </div>
  );
}

function Preview({ id }: { id: TabId }) {
  if (id === "popup") {
    return (
      <div className="w-full rounded-2xl bg-white p-6 sm:p-8">
        <div className="space-y-2">
          <div className="h-4 w-2/3 rounded bg-ink/10" />
          <div className="h-3 w-full rounded bg-ink/10" />
          <div className="h-3 w-5/6 rounded bg-ink/10" />
        </div>
        <div className="mt-5 rounded-2xl border border-ink/10 bg-white p-5 shadow-lg">
          <p className="font-semibold">Got a minute?</p>
          <p className="mt-1 text-sm text-soft">Tell us what you think.</p>
          <PopupButton formUrl={TRY_FORM_URL} />
        </div>
      </div>
    );
  }
  if (id === "email") {
    return (
      <div className="w-full rounded-2xl bg-white p-6 sm:p-8">
        <p className="text-xs text-soft">Subject: A quick question</p>
        <p className="mt-4 font-semibold">How easy are the forms you use today?</p>
        <div className="mt-3 flex gap-2">
          {[1, 2, 3, 4, 5].map((n) => (
            // The same kind of link the app puts in an email: it carries the answer to the form.
            <a
              key={n}
              href={`${EMAIL_FORM_URL}?_a=${n}`}
              target="_blank"
              rel="noopener"
              aria-label={`Answer ${n} out of 5`}
              className="flex size-10 items-center justify-center rounded-lg border-2 border-ink text-sm font-medium hover:bg-ink hover:text-white"
            >
              {n}
            </a>
          ))}
        </div>
        <p className="mt-4 text-xs text-soft">Pick a number. The form opens on the next question.</p>
      </div>
    );
  }
  if (id === "link") {
    return <CopyLink url={TRY_FORM_URL} />;
  }
  if (id === "qr") {
    return (
      <div className="w-full rounded-2xl bg-white p-6 text-center sm:p-8">
        <Image
          src="/form-qr.png"
          alt="QR code that opens the example Formora form"
          width={1280}
          height={1280}
          className="mx-auto size-56"
        />
        <p className="mt-2 text-xs text-soft">Point your phone camera here to open the form.</p>
      </div>
    );
  }
  return (
    <div className="w-full rounded-2xl bg-white p-6 text-center sm:p-8">
        <span className="rounded-full bg-sky px-3 py-1 text-xs font-semibold">Coming soon</span>
        <p className="mt-4 text-xl font-semibold">Your form, on your address</p>
        <p className="mt-1 text-sm text-soft">Example. Not available yet.</p>
    </div>
  );
}

export default function ShareTabs() {
  const [active, setActive] = useState<TabId>("embed");
  const current = tabs.find((t) => t.id === active) ?? tabs[0];

  function onKeyDown(event: React.KeyboardEvent, index: number) {
    const move = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!move) return;
    event.preventDefault();
    const next = tabs[(index + move + tabs.length) % tabs.length];
    setActive(next.id);
    document.getElementById(`share-tab-${next.id}`)?.focus();
  }

  return (
    <section id="share" className="relative mx-auto max-w-6xl px-5 py-14 lg:py-20">
      <div className="max-w-2xl">
        <h2 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
          Share it{" "}
          <span className="relative inline-block text-accent">
            anywhere
            <Underline />
          </span>
        </h2>
        <p className="mt-5 text-soft">
          Send a link, show a QR code or add the form to your website. Sharing is on the free plan.
        </p>
      </div>

      {/* The person stands on the line under the tabs and throws the plane. */}
      <div className="relative mt-8">
        <ThrowingPerson className="right-[12.5rem] bottom-0" />
        <Plane className="right-12 bottom-[7.5rem]" />
      <div
        role="tablist"
        aria-label="Ways to share a form"
        className="flex gap-2 overflow-x-auto border-b border-ink/15 pb-4"
      >
        {tabs.map((t, index) => (
          <button
            key={t.id}
            id={`share-tab-${t.id}`}
            type="button"
            role="tab"
            aria-selected={active === t.id}
            aria-controls="share-panel"
            tabIndex={active === t.id ? 0 : -1}
            onClick={() => setActive(t.id)}
            onKeyDown={(event) => onKeyDown(event, index)}
            className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${
              active === t.id ? "bg-ink text-white" : "text-ink hover:text-hover"
            }`}
          >
            {t.tab}
          </button>
        ))}
      </div>
      </div>

      <div
        id="share-panel"
        role="tabpanel"
        aria-labelledby={`share-tab-${current.id}`}
        className="mt-10 grid items-center gap-8 lg:grid-cols-[388px_minmax(0,1fr)] lg:gap-10"
      >
        <div>
          <h3 className="text-3xl font-semibold tracking-tight text-balance">{current.title}</h3>
          <p className="mt-4 max-w-[388px] text-soft">{current.text}</p>
          <a href={APP_URL} className={`${outline} mt-6 h-11 px-6`}>
            Create a form
          </a>
        </div>
        <ExampleWindow tab={current} />
      </div>
    </section>
  );
}
