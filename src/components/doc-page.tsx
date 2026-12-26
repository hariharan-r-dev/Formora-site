// The frame and body shared by the privacy, terms and FAQ pages.
import { Inline, type Block } from "@/components/markdown";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";

export function PageFrame({
  title,
  doodle,
  children,
}: {
  title: string;
  doodle: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <>
      <div className="p-2 sm:p-3">
        <div className="rounded-4xl bg-sky">
          <SiteHeader />
          <div className="relative mx-auto max-w-3xl px-5 pt-6 pb-14">
            {doodle}
            <h1 className="text-5xl font-semibold tracking-tight text-balance sm:text-6xl">{title}</h1>
          </div>
        </div>
      </div>
      <main className="mx-auto max-w-3xl px-5 py-12">{children}</main>
      <SiteFooter />
    </>
  );
}

// Everything below the file's top heading, which the page shows in its blue panel.
export function DocBody({ blocks }: { blocks: Block[] }) {
  return blocks.map((block, i) => {
    if (block.type === "heading") {
      if (block.level === 1) return null;
      return (
        <h2 key={i} className="mt-10 text-2xl font-semibold tracking-tight">
          <Inline text={block.text} />
        </h2>
      );
    }
    if (block.type === "list") {
      return (
        <ul key={i} className="mt-4 list-disc space-y-2 pl-5 marker:text-accent">
          {block.items.map((item) => (
            <li key={item}>
              <Inline text={item} />
            </li>
          ))}
        </ul>
      );
    }
    if (block.type === "table") {
      const [head, ...rows] = block.rows;
      return (
        <div key={i} className="mt-4 overflow-x-auto rounded-2xl bg-white px-5 py-2">
          <table className="w-full min-w-120 text-left text-sm">
            <thead>
              <tr className="border-b-2 border-ink">
                {head.map((cell) => (
                  <th key={cell} scope="col" className="py-3 pr-4 font-semibold">
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row[0]} className="border-b border-ink/10 align-top last:border-0">
                  {row.map((cell, column) => (
                    <td key={column} className="py-3 pr-4">
                      <Inline text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }
    return (
      <p key={i} className="mt-4 leading-relaxed">
        <Inline text={block.text} />
      </p>
    );
  });
}
