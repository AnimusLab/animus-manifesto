import type { Metadata } from "next";
import { getContent } from "@/lib/content";
import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { ArrowLink, Badge, PageHero, Section } from "../components/SiteUI";

export const metadata: Metadata = {
  title: "Papers & Preprints | AnimusLab",
  description:
    "Published research papers, SSRN preprints, and working drafts from AnimusLab's governance infrastructure research program.",
  alternates: {
    canonical: "/papers",
  },
};

const EXTERNAL = [
  {
    source: "SSRN / Zenodo",
    title:
      "Anchor: Deterministic Runtime Governance for Autonomous AI Systems",
    body: "Full academic preprint detailing the formal verification framework, AST-level enforcement architecture, and zero-copy performance benchmarks.",
    href: "https://zenodo.org/records/19734724",
    cta: "View on Zenodo",
    tone: "sage" as const,
  },
  {
    source: "PyPI package",
    title: "anchor-audit v6.0.1",
    body: "Production release of the deterministic governance kernel. Rust/PyO3 static scanner, CLI toolkit, and runtime guard decorator.",
    href: "https://pypi.org/project/anchor-audit/",
    cta: "View on PyPI",
    tone: "brass" as const,
  },
];

export default function PapersIndexPage() {
  const papers = getContent("papers");

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        <PageHero
          eyebrow="Research publications"
          title="Papers & preprints."
          lead="Peer-reviewed publications, SSRN preprints, and working drafts from AnimusLab's research into deterministic governance, runtime policy enforcement, and trust observability infrastructure."
          meta={[
            { label: "Records", value: String(papers.length) },
            { label: "Domains", value: "Governance · Trust" },
            { label: "Access", value: "Open" },
          ]}
        />

        <Section bordered>
          {papers.length === 0 ? (
            <p className="font-mono text-sm text-muted">No papers found.</p>
          ) : (
            <div className="border-t border-line">
              {papers.map((paper, index) => (
                <Link
                  key={paper.slug}
                  href={`/papers/${paper.slug}`}
                  className="group grid gap-5 border-b border-line py-9 transition-colors hover:bg-bone/[0.02] md:grid-cols-[5rem_minmax(0,1fr)_auto] md:items-start md:gap-8 md:px-2 md:py-11"
                >
                  <span className="font-mono text-[10px] tracking-[0.14em] text-faint">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <Badge tone="brass">{paper.category || "Paper"}</Badge>
                      <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-faint">
                        {paper.date}
                      </span>
                    </div>
                    <h2 className="mt-3 max-w-3xl font-display text-2xl leading-snug text-bone transition-colors group-hover:text-brass-200">
                      {paper.title}
                    </h2>
                    <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted">
                      {paper.excerpt}
                    </p>
                  </div>

                  <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-bone-dim transition-colors group-hover:text-brass-300 md:pt-1">
                    Read
                    <span
                      aria-hidden
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          )}
        </Section>

        <Section bordered tone="raised">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="label text-brass-400">External publications</p>
              <h2 className="display mt-4 text-[clamp(1.8rem,3vw,2.6rem)]">
                Published outside the archive.
              </h2>
            </div>
            <ArrowLink href="/research">Research archive</ArrowLink>
          </div>

          <div className="mt-10 grid gap-px border border-line bg-line md:grid-cols-2">
            {EXTERNAL.map((item) => (
              <a
                key={item.href}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between bg-ink p-7 transition-colors hover:bg-ink-3/70 md:p-9"
              >
                <div>
                  <Badge tone={item.tone}>{item.source}</Badge>
                  <h3 className="mt-5 font-display text-xl leading-snug text-bone transition-colors group-hover:text-brass-200">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {item.body}
                  </p>
                </div>
                <span className="mt-7 font-mono text-[10px] uppercase tracking-[0.12em] text-bone-dim transition-colors group-hover:text-brass-300">
                  {item.cta} ↗
                </span>
              </a>
            ))}
          </div>
        </Section>
      </main>

      <Footer />
    </div>
  );
}
