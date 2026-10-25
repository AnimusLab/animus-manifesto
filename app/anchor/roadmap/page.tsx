import type { Metadata } from "next";
import { ArrowLink, Badge, Eyebrow } from "../../components/SiteUI";

export const metadata: Metadata = {
  title: 'Roadmap | AnimusLab',
  alternates: {
    canonical: 'https://animuslab.dev/anchor/roadmap',
  },
};

interface Milestone {
  year: string;
  program: string;
  subtitle: string;
  status: "active" | "planned" | "long-term";
  description: string;
}

const ROADMAP_DATA: Milestone[] = [
  {
    year: "2026",
    program: "Anchor",
    subtitle: "Deterministic Runtime Governance",
    status: "active",
    description:
      "Developing the layer-1 security runtime for autonomous systems. Enforcing compile-time Abstract Syntax Tree (AST) scanning, virtualized WebAssembly containment, and tamper-evident local therapy logs.",
  },
  {
    year: "2027",
    program: "ANIMUS",
    subtitle: "Deterministic Cognitive Reasoning",
    status: "planned",
    description:
      "Investigating symbolic reasoning architectures and neural-symbolic cognitive boundaries. Moving past probabilistic text predictions to build agents whose cognitive steps are mathematically verifiable.",
  },
  {
    year: "2028",
    program: "Shadow Watch",
    subtitle: "Observability & Session Trust",
    status: "planned",
    description:
      "Building decentralised observability infrastructure for forensic audit trails. Researching session trust, behavior drift detection, and automated recovery loops inside highly distributed system clusters.",
  },
  {
    year: "2030+",
    program: "Governable Intelligence",
    subtitle: "Mathematical Safety Boundaries",
    status: "long-term",
    description:
      "Integrating runtime boundaries, deterministic reasoning paths, and immutable audit logs into a unified framework for legally-compliant machine intelligence operating inside critical infrastructure.",
  },
];

const STATUS_TONE = {
  active: "sage",
  planned: "steel",
  "long-term": "plum",
} as const;

export default function AnchorRoadmap() {
  return (
    <div className="space-y-16">
      <section>
        <Eyebrow>Program roadmap</Eyebrow>
        <h1 className="display mt-6 max-w-4xl text-[clamp(2rem,3.4vw,3rem)]">
          Anchor program & institutional timeline.
        </h1>
        <p className="mt-6 max-w-3xl text-[1.0625rem] leading-[1.85] text-bone-dim">
          Anchor represents Phase 1 of AnimusLab&apos;s security roadmap. Below
          is the structural schedule for integrating deterministic runtime
          boundaries into autonomous network agents, leading toward fully
          governable cognitive architectures.
        </p>
      </section>

      <section className="border-t border-line pt-4">
        {ROADMAP_DATA.map((milestone) => (
          <article
            key={milestone.year}
            className="grid gap-4 border-b border-line py-8 md:grid-cols-[8rem_minmax(0,1fr)] md:gap-10 md:py-10"
          >
            <div>
              <span className="font-display text-3xl leading-none text-bone">
                {milestone.year}
              </span>
              <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.12em] text-brass-400">
                {milestone.program}
              </p>
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="font-display text-xl leading-snug text-bone md:text-2xl">
                  {milestone.subtitle}
                </h3>
                <Badge tone={STATUS_TONE[milestone.status]}>
                  {milestone.status}
                </Badge>
              </div>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
                {milestone.description}
              </p>
            </div>
          </article>
        ))}
      </section>

      <div className="border-t border-line pt-8">
        <ArrowLink href="/research-roadmap">
          Full institutional roadmap & objectives
        </ArrowLink>
      </div>
    </div>
  );
}
