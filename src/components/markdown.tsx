// Turns the files in site-pages/ into page content. It handles only what those files use:
// headings, paragraphs, bullet lists, tables, bold, code and links.
import { readFileSync } from "node:fs";
import path from "node:path";
import Link from "next/link";

export type Block =
  | { type: "heading"; level: number; text: string }
  | { type: "text"; text: string }
  | { type: "list"; items: string[] }
  | { type: "table"; rows: string[][] };

export function readDoc(file: "FAQ.md" | "PRIVACY_POLICY.md" | "TERMS.md"): Block[] {
  const source = readFileSync(path.join(process.cwd(), "site-pages", file), "utf8");

  return source
    .replace(/\r\n/g, "\n")
    .split(/\n{2,}/)
    .flatMap((chunk): Block[] => {
      const lines = chunk.trim().split("\n");
      const heading = /^(#{1,3}) (.*)$/.exec(lines[0]);
      if (heading) return [{ type: "heading", level: heading[1].length, text: heading[2] }];
      if (lines[0].startsWith("- ")) {
        // A line without "- " continues the item above it.
        const items = chunk.trim().slice(2).split(/\n- /);
        return [{ type: "list", items: items.map((item) => item.replace(/\n\s*/g, " ")) }];
      }
      if (lines[0].startsWith("|")) {
        const rows = lines
          .filter((line) => !/^[|\s:-]+$/.test(line))
          .map((line) => line.split("|").slice(1, -1).map((cell) => cell.trim()));
        return [{ type: "table", rows }];
      }
      return lines[0] ? [{ type: "text", text: lines.join(" ") }] : [];
    });
}

const linkStyle = "font-medium text-accent underline underline-offset-4 hover:text-hover";

// Bold, code, links and [PLACEHOLDERS] inside a line.
export function Inline({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\)|\[[A-Z0-9 ]+\])/);

  return parts.map((part, i) => {
    if (part.startsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
    if (part.startsWith("`")) return <code key={i}>{part.slice(1, -1)}</code>;
    const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
    if (link) {
      const [, label, url] = link;
      if (url === "PRIVACY_POLICY.md") {
        return (
          <Link key={i} href="/privacy" className={linkStyle}>
            {label}
          </Link>
        );
      }
      return (
        <a key={i} href={url} target="_blank" rel="noopener" className={linkStyle}>
          {label}
        </a>
      );
    }
    // A detail still to be filled in. It is highlighted so it is not missed before launch.
    if (/^\[[A-Z0-9 ]+\]$/.test(part)) {
      return (
        <mark key={i} className="rounded bg-[#ffe9a8] text-ink">
          {part}
        </mark>
      );
    }
    return part;
  });
}
