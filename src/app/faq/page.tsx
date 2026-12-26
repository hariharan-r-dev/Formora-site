import type { Metadata } from "next";
import { PageFrame } from "@/components/doc-page";
import { Chat } from "@/components/doodles";
import { Inline, readDoc } from "@/components/markdown";

export const metadata: Metadata = {
  title: "Frequently asked questions | Formora",
  description:
    "Answers about Formora: price and limits, building a form, sharing it, answering it, and your responses.",
};

type Question = { q: string; answer: string[] };
type Group = { name: string; questions: Question[] };

// In FAQ.md, "##" starts a group, "###" a question, and the paragraphs after it are the answer.
function groups(): Group[] {
  const result: Group[] = [];
  for (const block of readDoc("FAQ.md")) {
    if (block.type === "heading" && block.level === 2) {
      result.push({ name: block.text, questions: [] });
    } else if (block.type === "heading" && block.level === 3) {
      result.at(-1)?.questions.push({ q: block.text, answer: [] });
    } else if (block.type === "text") {
      result.at(-1)?.questions.at(-1)?.answer.push(block.text);
    }
  }
  return result;
}

export default function Faq() {
  return (
    <PageFrame title="Frequently asked questions" doodle={<Chat className="-top-2 -right-24 rotate-6" />}>
      {groups().map((group) => (
        <section key={group.name} className="mb-12 last:mb-0">
          <h2 className="text-2xl font-semibold tracking-tight text-accent">{group.name}</h2>
          <div className="mt-4 divide-y divide-ink/15 border-y border-ink/15">
            {group.questions.map((item) => (
              <details key={item.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold">
                  {item.q}
                  <span className="text-2xl leading-none text-accent group-open:rotate-45" aria-hidden="true">
                    +
                  </span>
                </summary>
                {item.answer.map((text) => (
                  <p key={text} className="mt-3 text-soft">
                    <Inline text={text} />
                  </p>
                ))}
              </details>
            ))}
          </div>
        </section>
      ))}
    </PageFrame>
  );
}
