import type { Metadata } from "next";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { Badge, PageHero, Section } from "../components/SiteUI";

export const metadata: Metadata = {
  title: "Development Log | AnimusLab",
  description:
    "A transparent, chronological record of institutional progress, research releases, regulatory contributions, and infrastructure milestones.",
  alternates: {
    canonical: "/log",
  },
};

const TIMELINE = [
  {
    date: "August 9, 2026",
    year: "2026",
    tag: "Release",
    title: "anchor-audit v6.0.1 published to PyPI",
    desc: "Production release of the core deterministic governance kernel (PyPI package: anchor-audit). Includes Rust PyO3 AST scanner, Click CLI suite (init, check, verify-sync, drift, sync, heal), and @anchor.guard decorator runtime interception.",
  },
  {
    date: "August 9, 2026",
    year: "2026",
    tag: "Infrastructure",
    title: "Sovereign control plane portals deployed",
    desc: "Stood up multi-tenant subdomain portals: admin.animuslab.dev (Node Whitelist Cockpit), hub.animuslab.dev (Real-Time Violation Stream), and oversight.animuslab.dev (Gated Mission Replay Engine with zero-knowledge file path redaction).",
  },
  {
    date: "June 30, 2026",
    year: "2026",
    tag: "Release",
    title: "Canon v0.1.0 released",
    desc: "First production version of the governance knowledge integrity engine. Includes SHA-256 state tracking, evidence package generation, and append-only ledger functionality.",
  },
  {
    date: "June 25, 2026",
    year: "2026",
    tag: "Policy",
    title: "Financial Stability Board consultation response submitted",
    desc: "Formal submission regarding deterministic runtime governance requirements for AI systems in systemic financial infrastructure.",
  },
  {
    date: "June 18, 2026",
    year: "2026",
    tag: "Research",
    title: "Anchor governance mappings expanded",
    desc: "Added comprehensive AST rule sets for OWASP Top 10, enabling stricter compile-time verification.",
  },
  {
    date: "May 2026",
    year: "2026",
    tag: "Case study",
    title: "Knight Capital case study published",
    desc: "Detailed forensic modelling of authority overreach using historical incident data to test runtime containment boundaries.",
  },
  {
    date: "April 2026",
    year: "2026",
    tag: "Publication",
    title: "Anchor preprint published on Zenodo",
    desc: "Released the foundational paper: \u201cAnchor: A Federated Governance Engine for Agentic Systems.\u201d",
  },
  {
    date: "March 2026",
    year: "2026",
    tag: "Institution",
    title: "AnimusLab Constitution v1.0 finalized",
    desc: "Established the institutional charter defining principles of truth over optics, evidence supremacy, and long-term continuity.",
  },
];

const TAG_TONE = {
  Release: "sage",
  Infrastructure: "steel",
  Policy: "ochre",
  Research: "brass",
  "Case study": "vermilion",
  Publication: "plum",
  Institution: "brass",
} as const;

export default function LogPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        <PageHero
          eyebrow="Development log"
          title="A transparent record of progress."
          lead="AnimusLab maintains a public, chronological log of research releases, regulatory contributions, infrastructure milestones, and institutional decisions. Transparency is a precondition for trust, not a marketing posture."
          meta={[
            { label: "Entries", value: String(TIMELINE.length) },
            { label: "Window", value: "Mar — Aug 2026" },
            { label: "Cadence", value: "Event-driven" },
            { label: "Policy", value: "Never retracted" },
          ]}
        />

        <Section bordered>
          <div className="border-t border-line">
            {TIMELINE.map((item, index) => (
              <article
                key={`${item.date}-${item.title}`}
                className="group grid gap-4 border-b border-line py-8 md:grid-cols-[9rem_minmax(0,1fr)] md:gap-10 md:py-10"
              >
                <div className="flex items-baseline gap-3 md:block">
                  <time className="font-mono text-[10px] uppercase tracking-[0.14em] text-brass-400">
                    {item.date}
                  </time>
                  <span className="font-mono text-[10px] text-faint md:mt-2 md:block">
                    {String(TIMELINE.length - index).padStart(2, "0")}
                  </span>
                </div>

                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <Badge tone={TAG_TONE[item.tag as keyof typeof TAG_TONE]}>
                      {item.tag}
                    </Badge>
                  </div>
                  <h2 className="mt-3 font-display text-2xl leading-snug text-bone md:text-[1.75rem]">
                    {item.title}
                  </h2>
                  <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted">
                    {item.desc}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-10 font-mono text-[10px] uppercase tracking-[0.16em] text-faint">
            Log maintained continuously · Corrections appended, never removed
          </p>
        </Section>
      </main>

      <Footer />
    </div>
  );
}
