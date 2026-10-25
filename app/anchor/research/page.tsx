import type { Metadata } from "next";
import { getContent, ContentItem } from "@/lib/content";
import {
  ArrowLink,
  Badge,
  ButtonLink,
  Eyebrow,
  PageHero,
  Panel,
  SectionHead,
} from "../../components/SiteUI";

export const metadata: Metadata = {
  title: "Research Archive & Regulatory Submissions | AnimusLab Anchor",
  description:
    "Academic preprints, regulatory consultation responses (FSB, RBI), and engineering notes for Anchor deterministic governance.",
  alternates: {
    canonical: "https://animuslab.dev/anchor/research",
  },
};

interface ConsultationDoc {
  id: string;
  title: string;
  targetBody: string;
  date: string;
  type: string;
  summary: string;
  keyContributions: string[];
  pdfPath: string;
}

const REGULATORY_SUBMISSIONS: ConsultationDoc[] = [
  {
    id: "REG-FSB-2026",
    title:
      "Financial Stability Board (FSB) Consultation Response: Sound Practices for Responsible AI Adoption",
    targetBody:
      "Financial Stability Board (FSB) / Bank for International Settlements (BIS)",
    date: "June 29, 2026",
    type: "Formal Regulatory Submission",
    summary:
      "AnimusLab's official submission to the FSB regarding deterministic runtime governance, zero-copy telemetry isolation, and tamper-evident audit chains for artificial intelligence operating inside systemic financial market infrastructure.",
    keyContributions: [
      "Mandatory Deterministic Execution Gates: Proposing hard AST-level containment over probabilistic soft prompts.",
      "Zero-Knowledge Regulatory Veils: Proving Article VII compliance by relaying encrypted headers without leaking private bank IP.",
      "Sub-Millisecond Overhead Limits: Demonstrating <0.8ms inspection latency for real-time payment settlement networks.",
    ],
    pdfPath: "/consultations/FSB_AnimusLab_Response.pdf",
  },
  {
    id: "REG-RBI-2026",
    title:
      "Reserve Bank of India (RBI) FREE-AI Framework Comments & Model Risk Technical Feedback",
    targetBody:
      "Reserve Bank of India (RBI) / Department of Information Technology",
    date: "June 30, 2026",
    type: "Central Bank Technical Briefing",
    summary:
      "Formal technical comments on the RBI FREE-AI Report (Recommendations 7 & 14), establishing per-decision Decision Audit Chains (DAC) reportable to the CIMS portal for AI credit scoring and fraud detection.",
    keyContributions: [
      "CIMS-Compliant Schema: Native mapping of cims_payload() for automated central bank supervisory reporting.",
      "Adverse Action Explainability: Deterministic ReasonCode extraction satisfying CFPB & RBI fairness standards.",
      "Hardware-Anchored Keypair Proofs: Ed25519 node keypair verification on sovereign on-premise hubs.",
    ],
    pdfPath: "/consultations/RBI_AnimusLab_Comments.pdf",
  },
];

const ADDITIONAL_PREPRINTS = [
  {
    id: "SSR-P002",
    title:
      "The $3 Billion Warning: Systemic Failure Modes in Autonomous Financial Agents",
    author: "Tanishq Dasari",
    date: "July 2026",
    publisher: "SSRN Electronic Journal",
    summary:
      "A quantitative forensic paper modeling systemic failure modes, automated authority overreach, and cascading liquidity drift in high-frequency autonomous trading networks.",
    pdfPath: "/papers/The_3_Billion_Warning_v2.pdf",
    ssrnUrl: "https://zenodo.org/records/19734724",
  },
  {
    id: "SSR-P001",
    title:
      "Anchor: A Federated Governance Engine for Secure and Compliant Agentic AI Systems",
    author: "Tanishq Dasari",
    date: "June 2026",
    publisher: "SSRN & Zenodo Repository (10.5281/zenodo.19734724)",
    summary:
      "Foundational academic paper detailing the Diamond Cage WASM sandbox, PyO3 AST scanner, and 18-Article formal invariant compliance framework.",
    pdfPath: "/papers/AnimusLab_Anchor_SSRN_Paper.pdf",
    ssrnUrl: "https://zenodo.org/records/19734724",
  },
];

export default function AnchorResearch() {
  const notes = getContent("notes");

  return (
    <div>
      <PageHero
        eyebrow="Anchor / Research archive"
        title="Publications, regulatory submissions & technical notes."
        lead="Curated collection of academic preprints, central bank consultation submissions, formal statutory mappings, and low-level engineering notes governing the Anchor runtime engine."
        meta={[
          { label: "Submissions", value: "FSB · RBI", note: "2026" },
          { label: "Preprints", value: "SSRN / Zenodo", note: "DOI registered" },
          { label: "Notes", value: String(notes.length).padStart(2, "0"), note: "Engineering log" },
        ]}
        actions={
          <>
            <ButtonLink href="#submissions">Regulatory submissions</ButtonLink>
            <ArrowLink href="/anchor/whitepaper">Read the whitepaper</ArrowLink>
          </>
        }
      />

      {/* Regulatory submissions */}
      <section id="submissions" className="border-t border-line">
        <div className="shell py-16 md:py-24">
          <SectionHead
            index="§ 01"
            eyebrow="Regulatory consultations"
            title="Central bank & policy-body submissions."
            description="Formal policy filings submitted to global financial stability bodies and monetary authorities."
            aside={<Badge tone="sage">Signed · Ed25519</Badge>}
          />

          <div className="mt-12 space-y-6">
            {REGULATORY_SUBMISSIONS.map((submission) => (
              <Panel key={submission.id} className="p-6 md:p-9">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <Badge tone="sage">{submission.type}</Badge>
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-faint">
                    {submission.date} · ID {submission.id}
                  </span>
                </div>

                <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(200px,260px)] lg:gap-12">
                  <div>
                    <p className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted">
                      Target body
                    </p>
                    <p className="mt-1.5 text-[12.5px] leading-relaxed text-bone-dim">
                      {submission.targetBody}
                    </p>

                    <h3 className="mt-5 max-w-3xl font-display text-2xl leading-snug text-bone md:text-[1.75rem]">
                      {submission.title}
                    </h3>

                    <p className="mt-4 max-w-3xl text-[14px] leading-relaxed text-muted">
                      {submission.summary}
                    </p>
                  </div>

                  <div className="border-t border-line pt-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                    <p className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-brass-400">
                      Key contributions
                    </p>
                    <ul className="mt-4 space-y-3.5">
                      {submission.keyContributions.map((contribution, index) => (
                        <li
                          key={contribution}
                          className="grid gap-2.5 md:grid-cols-[1.4rem_minmax(0,1fr)]"
                        >
                          <span className="font-mono text-[10px] text-faint">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span className="text-[12px] leading-relaxed text-muted">
                            {contribution}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
                  <ButtonLink href={submission.pdfPath} variant="secondary">
                    Download response · PDF ↓
                  </ButtonLink>
                  <span className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-faint">
                    Verified signature · Ed25519 sealed
                  </span>
                </div>
              </Panel>
            ))}
          </div>
        </div>
      </section>

      {/* Academic preprints */}
      <section className="border-t border-line bg-ink-2/40">
        <div className="shell py-16 md:py-24">
          <SectionHead
            index="§ 02"
            eyebrow="Academic preprints"
            title="SSRN & Zenodo publications."
            description="Peer-reviewed papers and formal SSRN preprints detailing Anchor's mathematical verification framework."
            aside={<Badge tone="ochre">DOI registered</Badge>}
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {ADDITIONAL_PREPRINTS.map((paper) => (
              <Panel key={paper.id} className="flex flex-col p-6 md:p-8">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-ochre-300">
                    {paper.id}
                  </span>
                  <span className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-faint">
                    {paper.date}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-[1.5rem] leading-snug text-bone">
                  {paper.title}
                </h3>

                <p className="mt-3 font-mono text-[9.5px] uppercase leading-relaxed tracking-[0.08em] text-faint">
                  {paper.author} · {paper.publisher}
                </p>

                <p className="mt-5 flex-1 text-[13px] leading-relaxed text-muted">
                  {paper.summary}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-5">
                  <ButtonLink href={paper.pdfPath} variant="secondary">
                    Download PDF ↓
                  </ButtonLink>
                  <a
                    href={paper.ssrnUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-arrow"
                  >
                    Repository
                    <span aria-hidden className="text-brass-400">
                      ↗
                    </span>
                  </a>
                  {paper.id === "SSR-P001" && (
                    <ArrowLink href="/anchor/whitepaper">
                      Read inline
                    </ArrowLink>
                  )}
                </div>
              </Panel>
            ))}
          </div>
        </div>
      </section>

      {/* Engineering notes */}
      <section className="border-t border-line">
        <div className="shell py-16 md:py-24">
          <SectionHead
            index="§ 03"
            eyebrow="Engineering log"
            title="Implementation notes."
            description="Low-level technical notes covering Tree-sitter AST scanning speeds, PyO3 bindings, and persistence models."
            aside={
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-faint">
                {notes.length} entries
              </span>
            }
          />

          {notes.length === 0 ? (
            <p className="mt-10 font-mono text-[11px] uppercase tracking-[0.12em] text-faint">
              No technical notes found.
            </p>
          ) : (
            <div className="mt-10 grid gap-px border border-line bg-line md:grid-cols-2">
              {notes.map((note: ContentItem) => (
                <article
                  key={note.slug}
                  className="flex flex-col justify-between gap-6 bg-ink p-6 transition-colors hover:bg-ink-3/60 md:p-7"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-brass-400">
                        {note.category || "Technical note"}
                      </span>
                      <span className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-faint">
                        {note.date}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-xl leading-snug text-bone">
                      {note.title}
                    </h3>

                    {note.excerpt && (
                      <p className="mt-3 text-[12.5px] leading-relaxed text-muted">
                        {note.excerpt}
                      </p>
                    )}
                  </div>

                  <div className="border-t border-line pt-4">
                    <ArrowLink href="/research">Read technical note</ArrowLink>
                  </div>
                </article>
              ))}
            </div>
          )}

          <div className="mt-12 flex flex-col gap-6 border-t border-line pt-8 md:flex-row md:items-center md:justify-between">
            <div>
              <Eyebrow line={false}>Elsewhere</Eyebrow>
              <p className="mt-2 max-w-md text-[13px] leading-relaxed text-muted">
                Full institutional archive lives in the research register.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
              <ArrowLink href="/research">Research register</ArrowLink>
              <ArrowLink href="/papers">Paper archive</ArrowLink>
              <ArrowLink href="/anchor/architecture">Architecture</ArrowLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
