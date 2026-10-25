import type { Metadata } from "next";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import { Badge, PageHero, Section } from "@/app/components/SiteUI";
import Link from "next/link";

import { getContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "Publication Catalog | AnimusLab",
  alternates: {
    canonical: "/research/index",
  },
};

export default function ResearchIndexPage() {
  const papers = getContent("papers");
  const notes = getContent("notes");

  const entries = [
    ...papers.map((paper) => ({
      ...paper,
      type: "Paper",
      href: `/papers/${paper.slug}`,
    })),

    ...notes.map((note) => ({
      ...note,
      type: "Note",
      href: `/research/${note.slug}`,
    })),
  ];

  entries.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        <PageHero
          eyebrow="Research index"
          title="Publication catalog."
          lead="Canonical index of all papers, research notes, and institutional publications released by AnimusLab."
          meta={[
            { label: "Records", value: String(entries.length) },
            { label: "Papers", value: String(papers.length) },
            { label: "Notes", value: String(notes.length) },
            { label: "Order", value: "Newest first" },
          ]}
        />

        <Section bordered>
          <div className="overflow-x-auto border border-line scroll-fade-x">
            <table className="w-full min-w-[760px] border-collapse text-left">
              <thead>
                <tr className="border-b border-line bg-ink-3/40">
                  <th className="px-6 py-3.5 font-mono text-[9.5px] font-medium uppercase tracking-[0.18em] text-faint">
                    ID
                  </th>
                  <th className="px-6 py-3.5 font-mono text-[9.5px] font-medium uppercase tracking-[0.18em] text-faint">
                    Type
                  </th>
                  <th className="px-6 py-3.5 font-mono text-[9.5px] font-medium uppercase tracking-[0.18em] text-faint">
                    Title
                  </th>
                  <th className="px-6 py-3.5 text-right font-mono text-[9.5px] font-medium uppercase tracking-[0.18em] text-faint">
                    Date
                  </th>
                </tr>
              </thead>
              <tbody>
                {entries.map((entry) => (
                  <tr
                    key={`${entry.type}-${entry.slug}`}
                    className="group border-b border-line/70 transition-colors last:border-b-0 hover:bg-bone/[0.02]"
                  >
                    <td className="px-6 py-4 align-top font-mono text-[11px] text-brass-400">
                      {entry.id || "—"}
                    </td>
                    <td className="px-6 py-4 align-top">
                      <Badge tone={entry.type === "Paper" ? "brass" : "steel"}>
                        {entry.type}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 align-top">
                      <Link
                        href={entry.href}
                        className="font-display text-lg leading-snug text-bone transition-colors group-hover:text-brass-200"
                      >
                        {entry.title}
                      </Link>
                      {entry.excerpt && (
                        <p className="mt-1.5 max-w-3xl text-[13px] leading-relaxed text-muted">
                          {entry.excerpt}
                        </p>
                      )}
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-right align-top font-mono text-[11px] text-faint">
                      {entry.date}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>
      </main>

      <Footer />
    </div>
  );
}
