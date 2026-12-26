import { Paint, Results } from "@/components/doodles";
import ThemePreview from "@/components/theme-preview";
import { APP_URL, Check, outline } from "@/components/site-chrome";

// The 25 kinds of question and screen in the app. Payment is left out: it is not built.
const questionTypes = [
  {
    group: "Details",
    tint: "bg-sky/40",
    items: [
      ["Aa", "Short text"],
      ["¶", "Long text"],
      ["@", "Email"],
      ["☎", "Phone number"],
      ["#", "Number"],
      ["31", "Date"],
      ["↗", "Website URL"],
      ["⌂", "Address"],
      ["ID", "Contact info"],
    ],
  },
  {
    group: "Choices and ratings",
    tint: "bg-ink/10",
    items: [
      ["◉", "Single select"],
      ["☑", "Multi select"],
      ["▾", "Dropdown list"],
      ["Y/N", "Yes / No"],
      ["↕", "Ranking"],
      ["▦", "Matrix"],
      ["★", "Star rating"],
      ["↔", "Opinion scale"],
      ["0-10", "NPS"],
      ["⊸", "Slider"],
    ],
  },
  {
    group: "More",
    tint: "bg-accent/15",
    items: [
      ["↑", "File upload"],
      ["✎", "Signature"],
      ["◷", "Scheduler"],
      ["▷", "Video and audio"],
      ["≡", "Multi-question page"],
      ["“”", "Statement"],
    ],
  },
];

const stats = [
  { label: "Views", value: "240" },
  { label: "Starts", value: "180" },
  { label: "Finished", value: "119" },
  { label: "Completion rate", value: "66%" },
];

const dropOff = [
  { label: "Started", value: 100 },
  { label: "Question 2", value: 84 },
  { label: "Question 3", value: 71 },
  { label: "Finished", value: 66 },
];

type CopyProps = { title: string; text: string; points?: string[]; aside?: React.ReactNode };

function Copy({ title, text, points, aside }: CopyProps) {
  return (
    <div>
      <h3 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{title}</h3>
      {/* `aside` is a doodle placed to the right, level with the points. */}
      <div className="relative mt-4 max-w-md">
        <p className="text-soft">{text}</p>
        {aside}
      </div>
      {points && (
        <ul className="mt-5 space-y-2 text-sm">
          {points.map((point) => (
            <li key={point} className="flex items-center gap-2">
              <Check />
              {point}
            </li>
          ))}
        </ul>
      )}
      <a href={APP_URL} className={`${outline} mt-6 h-11 px-6`}>
        Create a form
      </a>
    </div>
  );
}

export default function FeatureSections() {
  return (
    <div className="mt-14 space-y-20 lg:space-y-28">
      <article className="grid items-start gap-10 lg:grid-cols-[2fr_3fr] lg:gap-14">
        <Copy
          title="A question type for every answer"
          text="Ask one question at a time, on phone or computer, or group questions into pages. Pick from 25 kinds of question and screen."
        />
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3">
          {questionTypes.map((column) => (
            <div key={column.group}>
              <p className="text-sm font-semibold text-soft">{column.group}</p>
              <ul className="mt-4 space-y-3">
                {column.items.map(([icon, name]) => (
                  <li key={name} className="flex items-center gap-3 text-sm">
                    <span
                      className={`flex size-9 shrink-0 items-center justify-center rounded-lg text-xs font-semibold ${column.tint}`}
                      aria-hidden="true"
                    >
                      {icon}
                    </span>
                    {name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </article>

      <article className="relative grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <div className="lg:order-2">
          <Copy
            title="Make it look like yours"
            aside={<Paint className="top-14 left-64 rotate-6" />}
            text="Start with a theme, then add your logo, pictures and video. Try a few colours in the preview."
            points={["About two dozen themes", "Your own logo", "Pictures and video on questions"]}
          />
        </div>
        <ThemePreview />
      </article>

      <article className="relative grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <Copy
          title="See what happens next"
          aside={<Results className="top-16 left-72 rotate-6" />}
          text="See how many people start and finish your form, then follow up from the answers."
          points={[
            "A summary of each question",
            "A table of responses and CSV export",
            "Responses copied to a Google Sheet",
          ]}
        />
        <figure>
          <div className="rounded-3xl border border-ink/15 bg-white p-5 sm:p-6">
            <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label} className="rounded-xl bg-sky/30 p-3">
                  <dt className="text-xs text-soft">{stat.label}</dt>
                  <dd className="mt-1 text-2xl font-semibold">{stat.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-sm font-semibold">Where people stopped (Pro, coming soon)</p>
            <div className="mt-3 space-y-3 text-sm">
              {dropOff.map((row) => (
                <div key={row.label} className="flex items-center gap-3">
                  <span className="w-24 shrink-0 text-soft">{row.label}</span>
                  <div className="h-4 flex-1">
                    <div className="h-full rounded-sm bg-accent" style={{ width: `${row.value}%` }} />
                  </div>
                  <span className="w-10 text-right text-soft">{row.value}%</span>
                </div>
              ))}
            </div>
          </div>
          <figcaption className="mt-3 text-center text-sm text-soft">Example figures.</figcaption>
        </figure>
      </article>
    </div>
  );
}
