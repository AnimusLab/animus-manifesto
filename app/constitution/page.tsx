import type { Metadata } from "next";
import Header from "../components/Header";
import Footer from "../components/Footer";
import {
  Badge,
  Eyebrow,
  PageHero,
  Section,
  SectionHead,
} from "../components/SiteUI";

export const metadata: Metadata = {
  title: "Engineering Design Principles | AnimusLab",
  alternates: {
    canonical: "/constitution",
  },
};

const ORIGINAL_ARTICLES = [
  {
    num: "I",
    name: "Mission",
    desc: "The mission of AnimusLab is to conduct research into governance, reasoning, and institutional infrastructure for intelligent systems. The institution exists to investigate mechanisms that improve reliability, accountability, and trust in increasingly capable systems.",
  },
  {
    num: "II",
    name: "Research Independence",
    desc: "Research questions shall not be selected solely on the basis of popularity, commercial demand, or prevailing trends. The institution reserves the right to investigate problems that may be neglected, unpopular, or long-term in nature. Intellectual independence is considered essential to meaningful inquiry.",
  },
  {
    num: "III",
    name: "Transparency",
    desc: "Research should be published whenever possible. Assumptions should be documented. Limitations should be acknowledged. Claims should be distinguishable from evidence.",
  },
  {
    num: "IV",
    name: "Governance First",
    desc: "Capability and governance should develop together. Systems that cannot be governed cannot be reliably integrated into institutions. Governance is therefore treated as a foundational component rather than a secondary consideration.",
  },
  {
    num: "V",
    name: "Program Formation",
    desc: "Research programs may be established when a problem domain requires sustained investigation. Programs should contribute to the broader mission of governable intelligent systems. Anchor, ANIMUS, and Shadow Watch are examples of such programs.",
  },
  {
    num: "VI",
    name: "Long-Term Objective",
    desc: "The long-term objective of AnimusLab is to contribute to the development of systems that are not only capable, but governable. Reliability, accountability, and enforceable constraints are considered essential properties of future intelligent systems.",
  },
];

const FOUNDATIONAL_INVARIANTS = [
  {
    num: "VII",
    name: "Truth Over Optics",
    invariant: "If it cannot survive scrutiny, it should not be displayed.",
    desc: "Reality takes precedence over narrative. A system that shows a confidence score of 0.83 for a hallucinated fact is not cautious; it is dishonest. We reject dashboards, charts, metrics, and narratives that feel informative but distort reality. We choose deterministic symbolic verification over probabilistic guessing.",
    evidence:
      "Every high-reliability engineering discipline privileges physical evidence over marketing. A bridge either stands or collapses; a load-bearing calculation cannot be optimized through reputation.",
  },
  {
    num: "VIII",
    name: "Semantics Before Representation",
    invariant: "Representation is disposable. Meaning is not.",
    desc: "We do not start with the user interface; we start with meaning. Signal before renderer. Contract before convenience. Rules before aesthetics. Every field, state, and governance rule must be bounded and defined prior to writing visual components.",
    evidence:
      "In stable computational environments, data schemas and state machine definitions are codified first, rendering client interfaces downstream and replaceable.",
  },
  {
    num: "IX",
    name: "Constraints Create Clarity",
    invariant: "Freedom without constraints produces noise.",
    desc: "Constraints are defence mechanisms, not limitations. We add rules not to slow things down, but to prevent the kind of silent architectural rot that only becomes visible in production.",
    evidence:
      "Anchor's three-file governance hierarchy (constitution, mitigation, policy) is built on this principle. Hard priority ordering and resource drift caps enforce load-bearing walls that cannot be bypassed.",
  },
  {
    num: "X",
    name: "Failure Is a State Transition",
    invariant: "Failure is evidence of movement.",
    desc: "We do not hide failures, nor do we dramatize them. We treat them as versioned, structured states. When a system produces non-compliant output, it is captured in a structured Therapy Log entry, pre-authored mitigations are applied, and execution is securely re-routed.",
    evidence:
      "Treating exceptions as information rather than error conditions allows systems to self-correct and log transparently without raising fatal runtime crashes.",
  },
  {
    num: "XI",
    name: "Domain-Agnostic by Default",
    invariant:
      "If a concept only works in one domain, it is not fundamental enough.",
    desc: "Cognitive, reasoning, and containment architectures must be designed to work universally. Whether processing financial trades, codebase refactors, cybersecurity telemetry, or personal workspace automation, the underlying reasoning architecture remains unchanged.",
    evidence:
      "A truly fundamental reasoning block resolves states across varying domains using the exact same underlying symbolic rules, rather than relying on domain-specific fine-tuning.",
  },
  {
    num: "XII",
    name: "Rebuild If the Foundation Is Wrong",
    invariant: "Adoption is optional. Integrity is not.",
    desc: "We prioritize structural integrity over path-dependency. If the core assumptions, protocols, or schemas of a system are proved flawed, we dismantle and rebuild from the ground up rather than patching over fundamental structural vulnerabilities.",
    evidence:
      "Durable computing systems and protocols survive because their base layers are structurally clean and uncompromising, even if it requires complete, clean-slate rewrites.",
  },
];

const INSTITUTIONAL_INVARIANTS = [
  {
    num: "XIII",
    name: "Constitutional Supremacy",
    principle: "No action may bypass the governing policy layer.",
    reason:
      "Every stable governance system introduces a supreme authority layer. Without one, execution directly maps to action, bypassing policy. This creates a state of direct exposure where capability cannot be audited or constrained.",
    diagram: "Agent\n  ↓\nConstitution Engine\n  ↓\nCapability Layer\n  ↓\nExecution",
    examples: [
      {
        title: "Anchor",
        text: "The execution runtime intercepts all context compilations and queries the SHA-256 sealed constitution.anchor before authorization.",
      },
      {
        title: "Operating Systems",
        text: "Kernel mode vs user mode. Applications cannot bypass the kernel to access hardware directly; they must make system calls governed by ring boundaries.",
      },
      {
        title: "Governments",
        text: "A minister cannot simply ignore a constitutional clause. The legal hierarchy (Constitution > Legislature > Executive) ensures rule of law.",
      },
    ],
  },
  {
    num: "XIV",
    name: "Capability Isolation",
    principle:
      "Possessing one capability must not imply possession of all capabilities.",
    reason:
      "Broad privilege scopes guarantee that a single vulnerability compromises the entire system. Containment requires strict ring boundaries, isolated namespaces, and separate permission vectors.",
    diagram:
      "Read   ───[ Isolated ]\nWrite  ───[ Isolated ]\nExec   ───[ Isolated ]\nNet    ───[ Isolated ]\nFile   ───[ Isolated ]",
    examples: [
      {
        title: "Anchor",
        text: "Read, Write, Execute, Network, and Filesystem accesses are decoupled, individual capabilities resolved and authorized independently.",
      },
      {
        title: "AWS IAM",
        text: "Least-privilege permission sets: an IAM role authorized to read S3 cannot write to databases or alter IAM policies unless explicitly granted.",
      },
      {
        title: "Operating Systems",
        text: "User processes run in separate virtual memory spaces. A memory corruption or crash in one app cannot affect other applications or kernel memory.",
      },
    ],
  },
  {
    num: "XV",
    name: "Evidence Over Authority",
    principle:
      "Claims derive legitimacy from evidence. Not titles. Not status. Not hierarchy.",
    reason:
      "A correct argument remains correct regardless of who presents it; a false argument remains false regardless of prestige. Peer review, mathematical proofs, and open-source validation exist because authority alone is insufficient.",
  },
  {
    num: "XVI",
    name: "Long-Term Thinking Over Short-Term Attention",
    principle: "Important questions often require years. Not weeks.",
    reason:
      "Many foundational ideas appear irrational or unprofitable in the short term. Internet infrastructure, operating systems, and public-key cryptography all required decades of research and development before widespread adoption. Civilizations are built by institutions willing to think beyond current cycles.",
  },
  {
    num: "XVII",
    name: "Systems Over Personalities",
    principle: "Institutions should survive individual participants.",
    reason:
      "If an organization depends entirely on a founder, it is a personal project rather than a durable institution. We transfer knowledge, authority, and principles into structures, schemas, and public protocols rather than centering them on individuals.",
  },
  {
    num: "XVIII",
    name: "Publish What You Learn",
    principle: "Knowledge gains value when it becomes part of the commons.",
    reason:
      "Research that remains private cannot be challenged, improved, or extended. Publication creates criticism, replication, improvement, and civilizational progress. We share what we learn through papers, standards, and open-source implementations.",
  },
];

export default function ConstitutionPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        <PageHero
          eyebrow="Engineering & governance principles"
          title={
            <>
              The constitution of <em className="not-italic text-brass-200">AnimusLab</em>.
            </>
          }
          lead="The core engineering principles, system invariants, and technical standards that guide our research and software architecture."
          meta={[
            { label: "Instrument", value: "Constitution v1.0" },
            { label: "Articles", value: "I — XVIII" },
            { label: "Sections", value: "3" },
            { label: "Status", value: "Ratified" },
          ]}
        />

        {/* Preamble */}
        <Section bordered tone="raised">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.36fr)_minmax(0,1fr)] lg:gap-20">
            <div className="lg:sticky lg:top-32 lg:self-start">
              <Eyebrow>Preamble</Eyebrow>
              <p className="mt-6 font-mono text-[10px] uppercase leading-relaxed tracking-[0.16em] text-faint">
                Adopted March 2026
                <br />
                Tanishq Dasari, Founder
              </p>
            </div>

            <div className="max-w-3xl">
              <div className="space-y-6 text-[1.0625rem] leading-[1.9] text-bone-dim">
                <p>
                  We believe that increasingly capable intelligent systems will
                  participate fundamentally in the operation of institutions,
                  economies, and societies. As their capability grows, their
                  governance becomes the primary challenge of our era. The
                  dominant paradigm relies on probabilistic alignment, which
                  cannot survive strict institutional scrutiny.
                </p>
                <p>
                  The challenge is not merely creating systems that can perform
                  complex tasks, but creating systems whose execution trace
                  remains understandable, verifiable, isolated, and auditable. I
                  started AnimusLab to establish the theoretical foundations and
                  engineering mechanisms required to make intelligent systems
                  fundamentally governable.
                </p>
                <p>
                  These principles are a non-negotiable set of engineering
                  design rules and technical invariants I hold myself and our
                  systems to. Every codebase, compiler, sandbox boundary, and
                  research direction pursued at AnimusLab must conform to these
                  design rules. If an implementation violates these rules, the
                  implementation must change. The principles do not.
                </p>
              </div>
              <p className="mt-8 border-t border-line pt-6 font-display text-xl text-bone">
                Tanishq Dasari
                <span className="mt-1 block font-sans text-xs text-faint">
                  Founder of AnimusLab
                </span>
              </p>
            </div>
          </div>
        </Section>

        {/* Section I */}
        <Section bordered>
          <SectionHead
            index="Section I"
            eyebrow="Institutional framework"
            title="Articles I — VI."
            description="The original charter establishing AnimusLab's mission, transparency requirements, and long-term objective."
          />

          <div className="mt-14 grid gap-px border border-line bg-line sm:grid-cols-2">
            {ORIGINAL_ARTICLES.map((art) => (
              <article key={art.num} className="bg-ink p-7 md:p-9">
                <div className="flex items-baseline gap-4 border-b border-line pb-4">
                  <span className="font-display text-3xl leading-none text-brass-300">
                    {art.num}
                  </span>
                  <h3 className="font-sans text-sm font-semibold uppercase tracking-[0.08em] text-bone">
                    {art.name}
                  </h3>
                </div>
                <p className="mt-5 text-sm leading-relaxed text-bone-dim/85">
                  {art.desc}
                </p>
              </article>
            ))}
          </div>
        </Section>

        {/* Section II */}
        <Section bordered tone="quiet">
          <SectionHead
            index="Section II"
            eyebrow="Foundational invariants"
            title="System design, Articles VII — XII."
            description="Core design invariants that remain non-negotiable across all active AnimusLab research codebases and compilers."
          />

          <div className="mt-14 border-t border-line">
            {FOUNDATIONAL_INVARIANTS.map((inv) => (
              <article
                key={inv.num}
                className="grid gap-6 border-b border-line py-10 md:grid-cols-[6rem_minmax(0,1fr)] md:gap-10"
              >
                <div>
                  <span className="font-display text-4xl leading-none text-brass-300">
                    {inv.num}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-2xl leading-snug text-bone md:text-[1.7rem]">
                    {inv.name}
                  </h3>

                  <p className="mt-4 border-l border-brass-500/60 pl-5 font-display text-lg italic leading-snug text-brass-100">
                    {inv.invariant}
                  </p>

                  <p className="mt-5 max-w-3xl text-sm leading-relaxed text-bone-dim/85">
                    {inv.desc}
                  </p>

                  <div className="mt-5 max-w-3xl border-t border-line pt-4">
                    <Eyebrow line={false}>Verifiable evidence</Eyebrow>
                    <p className="mt-2 text-[13px] leading-relaxed text-muted">
                      {inv.evidence}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Section>

        {/* Section III */}
        <Section bordered>
          <SectionHead
            index="Section III"
            eyebrow="Architectural & operational invariants"
            title="Structural topology, Articles XIII — XVIII."
            description="Foundational principles and constraints governing structural topology, capability scopes, and institutional operations."
          />

          <div className="mt-14 space-y-10">
            {INSTITUTIONAL_INVARIANTS.map((princ) => (
              <article
                key={princ.num}
                className="border border-line bg-ink-2/40 p-7 md:p-9"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-line pb-5">
                  <div className="flex items-baseline gap-4">
                    <span className="font-display text-3xl leading-none text-brass-300">
                      {princ.num}
                    </span>
                    <h3 className="font-display text-2xl leading-snug text-bone">
                      {princ.name}
                    </h3>
                  </div>
                  <Badge tone="brass">Invariant</Badge>
                </div>

                <p className="mt-6 max-w-3xl font-display text-xl leading-snug text-bone">
                  {princ.principle}
                </p>
                <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted">
                  {princ.reason}
                </p>

                {princ.diagram && (
                  <div className="mt-7">
                    <Eyebrow line={false}>
                      Architectural execution topology
                    </Eyebrow>
                    <pre className="mt-3 max-w-md overflow-x-auto border border-line bg-[#050603] p-5 font-mono text-[11px] leading-relaxed text-brass-300">
                      {princ.diagram}
                    </pre>
                  </div>
                )}

                {princ.examples && princ.examples.length > 0 && (
                  <div className="mt-8 border-t border-line pt-6">
                    <Eyebrow line={false}>
                      Verified domain implementations
                    </Eyebrow>
                    <div className="mt-4 grid gap-px border border-line bg-line md:grid-cols-3">
                      {princ.examples.map((ex) => (
                        <div
                          key={ex.title}
                          className="bg-ink p-5"
                        >
                          <h4 className="font-mono text-[10px] uppercase tracking-[0.14em] text-bone">
                            {ex.title}
                          </h4>
                          <p className="mt-2 text-[12.5px] leading-relaxed text-muted">
                            {ex.text}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </article>
            ))}
          </div>
        </Section>

        {/* Core thesis */}
        <Section bordered tone="quiet">
          <div className="mx-auto max-w-4xl py-6 text-center">
            <Eyebrow className="justify-center">Invariant core thesis</Eyebrow>
            <p className="display mt-8 text-[clamp(1.6rem,3.2vw,2.6rem)] leading-[1.3]">
              “Seek truth, govern power, demand evidence, think long-term, build
              institutions, and publish what you learn.”
            </p>
          </div>
        </Section>
      </main>

      <Footer />
    </div>
  );
}
