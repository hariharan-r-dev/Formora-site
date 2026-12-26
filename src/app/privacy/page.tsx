import type { Metadata } from "next";
import { DocBody, PageFrame } from "@/components/doc-page";
import { Mail } from "@/components/doodles";
import { readDoc } from "@/components/markdown";

export const metadata: Metadata = {
  title: "Privacy policy | Formora",
  description: "What Formora collects from form owners and respondents, why, and what you can ask us to do with it.",
};

export default function Privacy() {
  return (
    <PageFrame title="Privacy policy" doodle={<Mail className="top-4 -right-24 rotate-6" />}>
      <DocBody blocks={readDoc("PRIVACY_POLICY.md")} />
    </PageFrame>
  );
}
