import type { Metadata } from "next";
import Header from "../components/Header";
import Footer from "../components/Footer";
import {
  ArrowLink,
  Badge,
  Eyebrow,
  PageHero,
  Section,
  SectionHead,
} from "../components/SiteUI";

export const metadata: Metadata = {
  title: "Roadmap | AnimusLab",
  alternates: {
    canonical: "/research-roadmap",
  },
};

interface ResearchSystem {
  name: string;
  subtitle: string;
  status: "active" | "planned";
  description: string;
  milestones: string[];
}

interface ResearchDirection {
  name: string;
  priority: string;
  description: string;
}

const SYSTEMS_DATA: ResearchSystem[] = [
  {
    name: "Anchor",
    subtitle: "Deterministic Runtime Governance",
    status: "active",
    description:
      "Developing the layer-1 security runtime for autonomous systems. Enforcing compile-time Abstract Syntax Tree (AST) scanning, virtualized WebAssembly containment, and tamper-evident local therapy logs.",
    milestones: [
      "WASM sandbox isolation engine (Diamond Cage)",
      "Multi-language AST scan adapters (Python, JS, Rust)",
      "Decoupled edge Spoke telemetry synchronization",
      "Drafting and publishing the Anchor Whitepaper",
    ],
  },
  {
    name: "Canon",
    subtitle: "Governance Knowledge Integrity Engine",
    status: "active",
    description:
      "Continuously monitoring, hashing, diffing, and verifying external regulatory and compliance directories to guarantee complete audit integrity of the AI policy supply chain before static compilation.",
    milestones: [
      "Deterministic source state hashing (SHA-256)",
      "Automated evidence packaging and rule diffing",
      "Tamper-evident append-only approval ledger",
      "CLI tooling (fetch, review, verify, status)",
    ],
  },
];

const DIRECTIONS_DATA: ResearchDirection[] = [
  {
    name: "Evidence Reasoner",
    priority: "Next Phase",
    description:
      "Constructing reasoning engines that dynamically trace why a runtime check was blocked or modified. Translating complex system logs into natural language explanations of compliant states.",
  },
  {
    name: "Governance DSL",
    priority: "Active Research",
    description:
      "Drafting a high-level, human-readable Domain Specific Language that compiles down to strict WASM filters, mapping natural language regulatory policies directly to execution-level constraints.",
  },
  {
    name: "AnchorJIT",
    priority: "Active Research",
    description:
      "Dynamic native compilation of policy verification paths into highly optimized machine instructions, ensuring sub-millisecond guardrail execution scales to thousands of concurrent rules.",
  },
  {
    name: "Deterministic Replay",
    priority: "Planned",
    description:
      "Building debug and replay systems that reconstruct exact session execution states using historical ledger entries, allowing post-hoc auditing of complex agent decisions.",
  },
  {
    name: "Formal Verification",
    priority: "Long-Term",
    description:
      "Developing automated proof checks to mathematically guarantee that compiled policy constraints are semantically conflict-free and cover all possible runtime state spaces.",
  },
];

const PRIORITY_TONE = {
  "Next Phase": "sage",
  "Active Research": "brass",
  Planned: "steel",
  "Long-Term": "plum",
} as const;

export default function ResearchRoadmapPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        <PageHero
          eyebrow="Research roadmap"
          title="Institutional roadmap."
          lead="Our research timeline maps the progressive development of safety infrastructure, separating core engineering research systems from theoretical research directions."
          meta={[
            { label: "Systems", value: "2 active" },
            { label: "Directions", value: String(DIRECTIONS_DATA.length) },
            { label: "Horizon", value: "Long-term" },
          ]}
          actions={<ArrowLink href="/programs">Program structure</ArrowLink>}
        />

        <Section bordered tone="raised">
          <SectionHead
            index="§ 01"
            eyebrow="Active & planned"
            title="Research systems."
          />

          <div className="mt-12 grid gap-px border border-line bg-line lg:grid-cols-2">
            {SYSTEMS_DATA.map((system) => (
              <article key={system.name} className="bg-ink p-8 md:p-10">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-brass-400">
                    System / {system.name}
                  </span>
                  <Badge tone="sage">{system.status}</Badge>
                </div>

                <h3 className="display mt-6 text-2xl md:text-3xl">
                  {system.subtitle}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  {system.description}
                </p>

                <div className="mt-8 border-t border-line pt-5">
                  <Eyebrow line={false}>Deliverables & milestones</Eyebrow>
                  <ul className="mt-4 space-y-2.5">
                    {system.milestones.map((ms) => (
                      <li
                        key={ms}
                        className="flex items-baseline gap-3 text-[13px] text-bone-dim"
                      >
                        <span
                          className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-brass-400"
                          aria-hidden
                        />
                        {ms}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section bordered>
          <SectionHead
            index="§ 02"
            eyebrow="Horizon planning"
            title="Research directions."
          />

          <div className="mt-12 border-t border-line">
            {DIRECTIONS_DATA.map((dir, i) => (
              <article
                key={dir.name}
                className="grid gap-4 border-b border-line py-8 md:grid-cols-[5rem_minmax(0,1fr)_auto] md:items-start md:gap-8"
              >
                <span className="font-mono text-[10px] tracking-[0.14em] text-faint">
                  H{String(i + 1).padStart(2, "0")}
                </span>

                <div>
                  <h3 className="font-display text-2xl leading-snug text-bone">
                    {dir.name}
                  </h3>
                  <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted">
                    {dir.description}
                  </p>
                </div>

                <Badge
                  tone={
                    PRIORITY_TONE[dir.priority as keyof typeof PRIORITY_TONE]
                  }
                >
                  {dir.priority}
                </Badge>
              </article>
            ))}
          </div>
        </Section>
      </main>

      <Footer />
    </div>
  );
}
