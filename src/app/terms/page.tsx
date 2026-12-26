import type { Metadata } from "next";
import { DocBody, PageFrame } from "@/components/doc-page";
import { Signing } from "@/components/doodles";
import { readDoc } from "@/components/markdown";

export const metadata: Metadata = {
  title: "Terms of service | Formora",
  description: "The terms for using Formora to build forms and collect answers.",
};

export default function Terms() {
  return (
    <PageFrame title="Terms of service" doodle={<Signing className="top-4 -right-24 rotate-6" />}>
      <DocBody blocks={readDoc("TERMS.md")} />
    </PageFrame>
  );
}
