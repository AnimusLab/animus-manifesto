import type { Metadata } from "next";
import { getContent } from "@/lib/content";
import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";
import {
  Badge,
  PageHero,
  Section,
  SectionHead,
} from "../components/SiteUI";

export const metadata: Metadata = {
  title: "Case Studies | AnimusLab",
  description:
    "A public archive of forensic incident analyses, runtime policy enforcement cases, and institutional governance frameworks.",
  alternates: {
    canonical: "https://case.animuslab.dev",
  },
};

const CASE_DETAILS: Record<
  string,
  { summary: string; responseLabel: string; response: string; statusText: string }
> = {
  "C-001": {
    summary:
      "In 2012, a trading firm lost $440 million in 45 minutes due to unintended reactivation of deprecated code.",
    responseLabel: "How Anchor Responds",
    response:
      "AST scanning detects unauthorized execution path reactivation; the runtime sandbox (Diamond Cage) isolates and blocks anomalous behavior; the Decision Audit Chain logs approval history.",
    statusText: "Modeled | Lessons Applied in Anchor v5.x",
  },
  "C-002": {
    summary:
      "In 2024, Air Canada was held legally liable after its customer support chatbot drifted from official bereavement fare policy and fabricated a retroactive refund procedure (Moffatt v. Air Canada, 2024 BCCRT 149).",
    responseLabel: "How Anchor Responds",
    response:
      "Anchor's semantic interceptor validates LLM output assertions against the active policy contract before client delivery. Drifted claims are coerced to pre-approved compliant responses and logged in the Decision Audit Chain.",
    statusText: "Completed Reference Case | Anchor v5.x",
  },
  "C-003": {
    summary:
      "Malicious or security-compromised embeddings introduced into a vector store lead to incorrect but policy-compliant agent decisions.",
    responseLabel: "Combined Solution",
    response:
      "Canon ensures source material freshness and authenticity, while Anchor enforces runtime validation of LLM output against the current active policy manifest.",
    statusText: "Active Research | Canon + Anchor",
  },
  "C-004": {
    summary:
      "In 2018, TSB Bank's IT migration failure caused a £600M outage affecting 1.9 million customers, resulting in a joint FCA/PRA fine of £48.65M.",
    responseLabel: "How Anchor Responds",
    response:
      "CI/CD defect limit gates (POL-DEPLOY-004) enforce active-active datacenter configuration drift detection before production cutover. The runtime sandbox blocks deployment when unresolved defect counts exceed constitutional thresholds.",
    statusText: "Completed Reference Case | Anchor v5.x",
  },
  "C-005": {
    summary:
      "In 2020, Citibank accidentally wired $893M to Revlon lenders due to an Oracle Flexcube UI checkbox failure, resulting in a $500M net loss and OCC Consent Order.",
    responseLabel: "How Anchor Responds",
    response:
      "Structured Mode payment rules (POL-FIN-005) enforce multi-party approval gates and amount-threshold verification before high-value wire execution. The Decision Audit Chain captures the full authorization lineage.",
    statusText: "Completed Reference Case | Anchor v5.x",
  },
};

const PIPELINE = [
  {
    name: "OpenHands Runtime Governance Audit",
    state: "Completed",
    date: "June 2026",
    tone: "sage" as const,
    body: "Analysis of process-level Docker boundaries, AST parsing triggers, and the semantic coupling of core message contracts in production integrations.",
    footer: "Report pending final review",
  },
  {
    name: "crewAI Boundary & SDK Resolution Audit",
    state: "Under review",
    date: "June 2026",
    tone: "ochre" as const,
    body: "Static capability check evaluating direct public API initializations, execution delegation tradeoffs, and local CLI subprocess sandboxing.",
    footer: "Review in progress",
  },
  {
    name: "LangGraph Cyclic State Checkpointing Audit",
    state: "Queued",
    date: "Queue active",
    tone: "steel" as const,
    body: "Auditing of state transitions, local execution parameters, and simulation environment governance boundaries in graph configurations.",
    footer: "Scheduled",
  },
];

export default function CasesIndexPage() {
  const cases = getContent("cases");

  const sortedCases = [...cases].sort((a, b) => {
    const idA = a.id || "";
    const idB = b.id || "";
    return idA.localeCompare(idB);
  });

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        <PageHero
          eyebrow="Empirical evidence & governance archive"
          title="Case studies & the governance archive."
          lead="A public, reproducible record documenting practical approaches to runtime policy enforcement, auditability, decision provenance, and institutional trust for advanced AI systems."
          meta={[
            { label: "Records", value: String(sortedCases.length) },
            { label: "Method", value: "Forensic replay" },
            { label: "Access", value: "Public" },
          ]}
        />

        <Section bordered>
          <SectionHead
            index="§ 01"
            eyebrow="Incident archive"
            title="Cases, modelled against the engine."
            description="Each record pairs a documented historical failure with the deterministic control that would have contained it."
            aside={<Badge tone="sage">Reproducible</Badge>}
          />

          <div className="mt-12 grid gap-px border border-line bg-line md:grid-cols-2 xl:grid-cols-3">
            {sortedCases.map((item) => {
              const details = CASE_DETAILS[item.id || ""];
              return (
                <article
                  key={item.slug}
                  className="group flex flex-col justify-between bg-ink p-7 transition-colors hover:bg-ink-3/60 md:p-8"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 border-b border-line pb-3">
                      <span className="font-mono text-[10px] tracking-[0.14em] text-brass-400">
                        {item.id || "CASE"}
                      </span>
                      <span className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">
                        {item.date}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-xl leading-snug text-bone transition-colors group-hover:text-brass-200">
                      {item.title}
                    </h3>

                    {details ? (
                      <div className="mt-5 space-y-4">
                        <div>
                          <p className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-faint">
                            Summary
                          </p>
                          <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted">
                            {details.summary}
                          </p>
                        </div>
                        <div>
                          <p className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-brass-400">
                            {details.responseLabel}
                          </p>
                          <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted">
                            {details.response}
                          </p>
                        </div>
                        <Badge tone="brass">{details.statusText}</Badge>
                      </div>
                    ) : (
                      <p className="mt-4 text-[12.5px] leading-relaxed text-muted">
                        {item.excerpt}
                      </p>
                    )}

                    {item.tags?.length > 0 && (
                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="border border-line px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.08em] text-faint"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <Link
                    href={`/cases/${item.slug}`}
                    className="mt-8 inline-flex items-center gap-2 border-t border-line pt-4 font-mono text-[10px] uppercase tracking-[0.12em] text-bone-dim transition-colors group-hover:text-brass-300"
                  >
                    Read case study
                    <span
                      aria-hidden
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </Link>
                </article>
              );
            })}
          </div>
        </Section>

        <Section bordered tone="raised">
          <SectionHead
            index="§ 02"
            eyebrow="Multi-framework evaluation pipeline"
            title="Upcoming assessments & active audits."
            description="We regularly run Anchor's frozen engine checks against mainstream autonomous frameworks to audit governance boundaries, capability leakage, and unsandboxed execution limits."
          />

          <div className="mt-12 grid gap-px border border-line bg-line md:grid-cols-3">
            {PIPELINE.map((audit) => (
              <div
                key={audit.name}
                className="flex flex-col justify-between bg-ink p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 border-b border-line pb-3">
                    <Badge tone={audit.tone}>{audit.state}</Badge>
                    <span className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">
                      {audit.date}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-lg leading-snug text-bone">
                    {audit.name}
                  </h3>
                  <p className="mt-3 text-[12.5px] leading-relaxed text-muted">
                    {audit.body}
                  </p>
                </div>
                <span className="mt-7 border-t border-line pt-3 font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">
                  {audit.footer}
                </span>
              </div>
            ))}
          </div>
        </Section>
      </main>

      <Footer />
    </div>
  );
}
