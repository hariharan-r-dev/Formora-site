import {
  AlignLeftIcon,
  CalendarIcon,
  ChartNoAxesColumnIcon,
  CircleCheckIcon,
  CircleDotIcon,
  ClockIcon,
  FileTextIcon,
  GaugeIcon,
  HashIcon,
  LayersIcon,
  LinkIcon,
  ListOrderedIcon,
  MailIcon,
  MapPinIcon,
  MinusIcon,
  PaperclipIcon,
  PenLineIcon,
  PhoneIcon,
  SlidersHorizontalIcon,
  SquareCheckIcon,
  StarIcon,
  Table2Icon,
  ToggleLeftIcon,
  UserIcon,
  VideoIcon,
  type LucideIcon,
} from "lucide-react";
import { Paint, Results } from "@/components/doodles";
import ThemePreview from "@/components/theme-preview";
import { Check, outline } from "@/components/site-chrome";
import Waitlist from "@/components/waitlist";

// The app's own colours for each kind of block.
const contact = "bg-orange-200";
const text = "bg-sky-200";
const choice = "bg-indigo-200";
const layout = "bg-stone-200";
const rating = "bg-lime-200";
const advanced = "bg-teal-200";

// The 25 kinds of question and screen in the app, with the icons of its "Add a block" window
// (components/builder/block-picker.tsx in the app). Payment is left out: it is not built.
const questionTypes: { group: string; items: [LucideIcon, string, string][] }[] = [
  {
    group: "Details",
    items: [
      [MinusIcon, "Short text", text],
      [AlignLeftIcon, "Long text", text],
      [MailIcon, "Email", contact],
      [PhoneIcon, "Phone number", contact],
      [HashIcon, "Number", text],
      [CalendarIcon, "Date", text],
      [LinkIcon, "Website URL", contact],
      [MapPinIcon, "Address", contact],
      [UserIcon, "Contact info", contact],
    ],
  },
  {
    group: "Choices and ratings",
    items: [
      [CircleDotIcon, "Single select", choice],
      [SquareCheckIcon, "Multi select", choice],
      [CircleCheckIcon, "Dropdown list", choice],
      [ToggleLeftIcon, "Yes / No", choice],
      [ListOrderedIcon, "Ranking", choice],
      [Table2Icon, "Matrix", choice],
      [StarIcon, "Star rating", rating],
      [ChartNoAxesColumnIcon, "Opinion scale", rating],
      [GaugeIcon, "NPS", rating],
      [SlidersHorizontalIcon, "Slider", rating],
    ],
  },
  {
    group: "More",
    items: [
      [PaperclipIcon, "File upload", advanced],
      [PenLineIcon, "Signature", advanced],
      [ClockIcon, "Scheduler", advanced],
      [VideoIcon, "Video and audio", text],
      [LayersIcon, "Multi-question page", layout],
      [FileTextIcon, "Statement", layout],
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
      <Waitlist className={`${outline} mt-6 h-11 px-6`} />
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
                {column.items.map(([Icon, name, tint]) => (
                  <li key={name} className="flex items-center gap-3 text-sm">
                    <span
                      className={`flex size-9 shrink-0 items-center justify-center rounded-lg ${tint}`}
                      aria-hidden="true"
                    >
                      <Icon className="size-4.5" />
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
