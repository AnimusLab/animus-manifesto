import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import Link from "next/link";
import MermaidDiagram from "../../components/MermaidDiagram";
import {
  ButtonLink,
  Eyebrow,
  PageHero,
  Section,
  SectionHead,
} from "../../components/SiteUI";

interface Props {
  params: Promise<{
    track: string;
  }>;
}

interface TrackDetail {
  title: string;
  subtitle: string;
  desc: string;
  overview: string;
  builtByLab: string;
  mermaidChart: string;
  codeSnippet: string;
  bullets: string[];
  workstreams: { title: string; detail: string; action: string }[];
  gettingStarted: string[];
}

const TRACKS_DETAIL: Record<string, TrackDetail> = {
  academic: {
    title: "Academic Research",
    subtitle: "Formalizing cognitive boundaries, neuro-symbolic reasoning, and zero-knowledge verification frameworks.",
    desc: "We partner with university research departments, cryptography labs, and symbolic computing groups to explore the mathematical boundaries of AI safety. Our focus spans neuro-symbolic reasoning, compiler design, formal AST verification, and zero-knowledge proof generation.",
    overview: "Academic safety research often suffers from a gap between high-level alignment theory and low-level runtime execution. AnimusLab provides researchers with formal execution models, open-source AST parsers, and zero-copy interception benchmarks to validate cognitive boundary proofs in real-world systems.",
    builtByLab: "AnimusLab engineered the PyO3 Rust AST scanner kernel, Diamond Cage WASM sandbox, and Ed25519 Decision Audit Chain (DAC) formal proof specification (SSRN preprint / Zenodo DOI 10.5281/zenodo.19734724).",
    mermaidChart: `graph TD
    classDef theory fill:#0c0d09,stroke:#4a4a35,stroke-width:1px,color:#c9c3ad;
    classDef lab fill:#11120c,stroke:#92965b,stroke-width:1.5px,color:#dcdbb7;
    classDef proof fill:#1d1d13,stroke:#74d7ff,stroke-width:1px,color:#c9c79b;

    T1["Neuro-Symbolic Cognitive Proofs"] --> L1["AnimusLab Research Engine"]
    T2["Zero-Knowledge Replay Schemas"] --> L1
    T3["WASM Memory Ring Isolation"] --> L1
    L1 -->|Compile Formal Rules| P1["Verified Policy AST Matcher"]
    L1 -->|Emit SHA-256 State Hashes| P2["Tamper-Evident Ledger"]
    P1 --> Proof["Sub-Millisecond Verification Overhead"]
    P2 --> Proof

    class T1,T2,T3 theory;
    class L1 lab;
    class P1,P2,Proof proof;`,
    codeSnippet: `# Academic Proof Verification Test
from anchor import AnchorGuard

# Initialize formal invariant checker
guard = AnchorGuard(constitution="constitution.anchor", mode="STRICT_PROOF")

# Verify neuro-symbolic output assertion against policy AST
with guard.isolate(namespace="academic-lab") as env:
    verdict = env.verify_cognitive_boundary(prompt="transfer_funds", payload=data)
    assert verdict.is_proved_safe() == True`,
    bullets: [
      "Verifiable Reasoning: Developing proof models to verify that cognitive reasoning steps match specifications.",
      "Optimized Compilation: Researching AnchorJIT patterns to compile rules into native assembly with sub-millisecond overhead.",
      "Formal Proofs: Creating verification pipelines to mathematically guarantee constraint completeness.",
      "AST Parser Benchmarking: Evaluating parallel Tree-sitter query performance against 1.8M lines/sec codebases."
    ],
    workstreams: [
      {
        title: "Neuro-Symbolic Constraint Completeness",
        detail: "Proving that a neural output cannot violate a compiled symbolic policy contract regardless of temperature or prompt drift.",
        action: "Co-author preprints & joint research papers"
      },
      {
        title: "Zero-Knowledge Audit Replay",
        detail: "Generating zk-SNARK attestation proofs for agent execution logs without exposing internal source code or private payload state.",
        action: "Access research datasets & cryptographic testbeds"
      },
      {
        title: "WASM Ring Isolation Latency",
        detail: "Benchmarking microsecond-level capability switching in multi-tenant agent runtime sandboxes.",
        action: "Run joint benchmarking benchmarks"
      }
    ],
    gettingStarted: [
      "Review the AnimusLab Constitution (18 Articles) on animuslab.dev/constitution.",
      "Download the academic preprint: 'Anchor: A Federated Governance Engine for Secure and Compliant Agentic AI Systems'.",
      "Clone the Anchor kernel repository (github.com/AnimusLab/Anchor) and run cargo test --lib.",
      "Submit joint grant proposals or request research lab access tokens via tan@animuslab.dev."
    ]
  },
  regulatory: {
    title: "Regulatory Discussions",
    subtitle: "Translating natural language statutory frameworks into strict, executable code compliance.",
    desc: "AnimusLab interacts with central banks, financial stability committees, and policy working groups to advise on AI audit standards. We contribute empirical data on system latency, tamper-evident logs, and sovereign controls.",
    overview: "Regulatory frameworks such as the EU AI Act (Regulation EU 2024/1689), SEC Rule 15c3, and RBI Model Risk guidelines demand verifiable auditability. We build domain-specific .anchor policy compilers that turn statutory language directly into deterministic machine-enforced invariants.",
    builtByLab: "AnimusLab published 20+ production-grade .anchor policy catalogs covering EU AI Act (Articles 5, 12, 14, 19, 50, 99), SEC SCI/15c3, FINRA 3110, OWASP LLM Top 10, and NIST AI RMF.",
    mermaidChart: `graph TD
    classDef law fill:#1f1b10,stroke:#b8a160,stroke-width:1px,color:#e0d2a8;
    classDef dsl fill:#14150e,stroke:#92965b,stroke-width:1.5px,color:#d6d7b2;
    classDef audit fill:#11120c,stroke:#b4b27f,stroke-width:1px,color:#c9c79b;

    L1["EU AI Act Article 12 Log Rules"] --> D1["Anchor Statutory Compiler"]
    L2["SEC Rule 15c3 Pre-Trade Gate"] --> D1
    L3["RBI CIMS Reporting Spec"] --> D1
    D1 -->|Emit Deterministic AST Rules| A1["constitution.anchor Invariants"]
    A1 -->|Stream Telemetry| A2["oversight.animuslab.dev ZK Replay"]

    class L1,L2,L3 law;
    class D1 dsl;
    class A1,A2 audit;`,
    codeSnippet: `# Statutory Rule Definition (EU AI Act Article 12)
[POLICIES]
rule_id = "EU-AI-ACT-ART-12"
target = "telemetry.log_retention"
action = "enforce"
retention_days = 180
audit_trail = "hash_chained"
mitigation = "hard_block"`,
    bullets: [
      "Structured Submissions: Publishing technical responses to global regulatory consultations (e.g. FSB, RBI).",
      "Policy Translation: Researching high-level DSL compilers that bridge legislative text and WASM guardrails.",
      "Audit Trail Accountability: Designing immutable evidence pipelines for supervisory review.",
      "Article VII Enforcement: Establishing zero-knowledge redaction veils for external regulatory audits."
    ],
    workstreams: [
      {
        title: "EU AI Act Article 12 Log Retention",
        detail: "Implementing automated tamper-evident logging for high-risk AI deployment compliance verification.",
        action: "Review statutory .anchor mapping specs"
      },
      {
        title: "Central Bank Model Risk Standards",
        detail: "Providing quantitative latency and safety benchmarks to monetary authorities evaluating AI in core settlement networks.",
        action: "Request policy briefings & sandbox demos"
      },
      {
        title: "SEC Automated Compliance Audits",
        detail: "Configuring real-time execution gates for algorithmic trading agents and financial advisory tools.",
        action: "Explore hub.animuslab.dev live feed"
      }
    ],
    gettingStarted: [
      "Explore the live violation stream on hub.animuslab.dev.",
      "Inspect the regulatory rule catalog in github.com/AnimusLab/Anchor/tree/main/governance.",
      "Read our formal FSB & RBI consultation responses in content/consultations/.",
      "Schedule an institutional briefing with Founding Steward Tanishq Dasari via tan@animuslab.dev."
    ]
  },
  pilots: {
    title: "Enterprise Pilots",
    subtitle: "Deploying high-assurance governance systems at enterprise scale with <1ms overhead.",
    desc: "We collaborate with companies in finance, healthcare, and critical infrastructure to pilot Anchor and Canon. We verify performance overhead, telemetry isolation, and policy enforcement under production workloads.",
    overview: "Enterprise adoption requires zero friction. The anchor-audit PyPI package integrates directly into Python and Rust environments using single-line decorators (@anchor.guard), enforcing zero-copy PyO3 stream interception before actions hit production networks.",
    builtByLab: "AnimusLab shipped anchor-audit v6.0.1 to PyPI, complete with live FastAPI gate routers, WebSocket telemetry streaming, Prisma persistence, and multi-tenant control portals.",
    mermaidChart: `graph TD
    classDef ent fill:#0c0d09,stroke:#4a4a35,stroke-width:1px,color:#c9c3ad;
    classDef guard fill:#2c0a0d,stroke:#cb5258,stroke-width:1.5px,color:#ebb0b2;
    classDef safe fill:#11120c,stroke:#b4b27f,stroke-width:1px,color:#c9c79b;

    E1["Enterprise LLM Tool Call"] --> G1["Anchor Guard Interceptor"]
    G1 -->|Check Invariant Matrix| G2["Diamond Cage WASM Sandbox"]
    G2 -->|COMPLIANT| S1["Execute Action < 0.8ms Overhead"]
    G2 -->|VIOLATION| S2["Coerce Response & Seal Log"]
    S1 --> Hub["Stream Telemetry to hub.animuslab.dev"]
    S2 --> Hub

    class E1 ent;
    class G1,G2,S2 guard;
    class S1,Hub safe;`,
    codeSnippet: `# Enterprise Production Guard
from anchor import AnchorGuard

@AnchorGuard.guard(policy="POL-FIN-001")
def execute_wire_transfer(amount: float, recipient: str):
    # Intercepted before execution in <0.8ms
    return bank_api.transfer(amount, recipient)`,
    bullets: [
      "Financial Guardrails: Implementing transaction verification gates, credit checks, and limit validations.",
      "Secure Sandboxing: Containing autonomous agents inside isolated WASM execution rings.",
      "Localized Telemetry: Restricting database writes to edge hubs, preserving data privacy.",
      "Sub-Millisecond Interception: Guaranteeing <0.8ms overhead for production LLM tool calls."
    ],
    workstreams: [
      {
        title: "Production Runtime Guarding",
        detail: "Wrapping existing LangChain, LlamaIndex, or AutoGen tool calls with @anchor.guard decorators.",
        action: "Deploy pip install anchor-audit"
      },
      {
        title: "Private Node Whitelisting",
        detail: "Registering enterprise keypairs on admin.animuslab.dev for secure, encrypted telemetry streams.",
        action: "Provision node keypair"
      },
      {
        title: "Zero-Knowledge Forensic Replay",
        detail: "Enabling internal legal and compliance teams to replay agent failures without leaking corporate IP.",
        action: "Launch oversight.animuslab.dev portal"
      }
    ],
    gettingStarted: [
      "Install the kernel: pip install anchor-audit.",
      "Initialize your codebase policy: anchor init.",
      "Run static AST validation: anchor check .",
      "Request an enterprise pilot sandbox environment at tan@animuslab.dev."
    ]
  },
  contributors: {
    title: "Open Source Contributors",
    subtitle: "Building the standard open stack for deterministic AI safety and runtime governance.",
    desc: "Our core systems are Apache-2.0 licensed, public, and built in the open. We welcome software engineers, security researchers, and policy analysts to collaborate on our core repositories.",
    overview: "The AnimusLab ecosystem relies on open infrastructure. Contributors work across high-performance Rust scanning engines, PyO3 bindings, Tree-sitter AST queries, Next.js sovereign portals, and .anchor policy rule DSLs.",
    builtByLab: "AnimusLab open-sourced the Anchor kernel, animus-manifesto frontend, and the animuslab-case-studies forensic archive containing 5 deep real-world incident models.",
    mermaidChart: `graph TD
    classDef dev fill:#0c0d09,stroke:#4a4a35,stroke-width:1px,color:#c9c3ad;
    classDef core fill:#11120c,stroke:#92965b,stroke-width:1.5px,color:#dcdbb7;
    classDef ship fill:#1d1d13,stroke:#74d7ff,stroke-width:1px,color:#c9c79b;

    D1["Open Source Contributor PR"] --> C1["Rust / Python CI Suite"]
    C1 -->|1. Tree-sitter Query Test| C2["Diamond Cage WASM Build"]
    C2 -->|2. PyO3 C-Extension Build| C3["PyPI Package Release"]
    C3 --> Ship["anchor-audit v6.0.1 Shipped"]

    class D1 dev;
    class C1,C2,C3 core;
    class Ship ship;`,
    codeSnippet: `# Contributor Build Workflow
$ git clone https://github.com/AnimusLab/Anchor.git
$ cd Anchor
$ maturin develop  # Build PyO3 Rust bindings locally
$ pytest tests/    # Run core governance test suite`,
    bullets: [
      "Source Adapters: Writing custom AST pattern matchers and crawlers for Canon monitoring.",
      "Compiler Speed: Improving WASM sandbox runtime overhead and PyO3 zero-copy memory boundaries.",
      "Policy DSL: Expanding statutory rule definitions for new regional regulatory frameworks.",
      "Documentation: Refining tutorials, CLI references, and architecture guides."
    ],
    workstreams: [
      {
        title: "Rust Engine Optimization",
        detail: "Refining parallel directory walking and SIMD regex matching in src/scanner/walker.rs.",
        action: "Contribute to github.com/AnimusLab/Anchor"
      },
      {
        title: "Forensic Case Study Modeling",
        detail: "Documenting major real-world systemic failures (e.g. Citi Revlon $893M wire, TSB £600M outage) in .anchor policy formats.",
        action: "Submit PR to animuslab-case-studies"
      },
      {
        title: "Control Plane UI & Telemetry",
        detail: "Enhancing Next.js glassmorphism control plane applications and WebSocket stream visualizations.",
        action: "Join manifesto & portal development"
      }
    ],
    gettingStarted: [
      "Star and fork our primary repository: github.com/AnimusLab/Anchor.",
      "Explore open issues on GitHub tagged 'good first issue' or 'help wanted'.",
      "Read our Contributor License Agreement & Developer Certificate of Origin (DCO).",
      "Connect with maintainers via GitHub Discussions or email tan@animuslab.dev."
    ]
  }
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { track } = await params;
  const detail = TRACKS_DETAIL[track];
  if (!detail) return {};

  return {
    title: `${detail.title} Collaboration | AnimusLab`,
    description: detail.subtitle,
    alternates: {
      canonical: `/collaborate/${track}`,
    },
  };
}

export default async function CollaborateTrackPage({ params }: Props) {
  const { track } = await params;
  const detail = TRACKS_DETAIL[track];

  if (!detail) {
    notFound();
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        <div className="shell pt-10">
          <Link
            href="/collaborate"
            className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-faint transition-colors hover:text-brass-300"
          >
            ← Collaboration overview
          </Link>
        </div>

        <PageHero
          eyebrow={`Collaboration track · ${detail.title}`}
          title={detail.subtitle}
          lead={detail.desc}
          meta={[
            { label: "Track", value: detail.title },
            { label: "Targets", value: String(detail.workstreams.length) },
            { label: "Access", value: "By inquiry" },
          ]}
        />

        <Section bordered tone="raised">
          <div className="grid gap-px border border-line bg-line md:grid-cols-2">
            <div className="bg-ink p-7 md:p-8">
              <Eyebrow line={false}>Program scope & methodology</Eyebrow>
              <p className="mt-4 text-sm leading-relaxed text-bone-dim/85">
                {detail.overview}
              </p>
            </div>
            <div className="bg-ink p-7 md:p-8">
              <Eyebrow line={false}>Implemented by AnimusLab</Eyebrow>
              <p className="mt-4 text-sm leading-relaxed text-bone-dim/85">
                {detail.builtByLab}
              </p>
            </div>
          </div>
        </Section>

        <Section bordered>
          <div className="flex flex-col gap-3 border-b border-line pb-5 md:flex-row md:items-end md:justify-between">
            <Eyebrow>
              Collaboration framework & technical execution diagram
            </Eyebrow>
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-faint">
              COLLAB_{detail.title.toUpperCase()}_DIAGRAM
            </span>
          </div>
          <div className="mt-8 border border-line bg-[#050603] p-5 md:p-7">
            <MermaidDiagram
              chart={detail.mermaidChart}
              label={`COLLAB_${detail.title.toUpperCase()}_DIAGRAM`}
            />
          </div>
        </Section>

        <Section bordered tone="quiet">
          <div className="flex flex-col gap-3 border-b border-line pb-5">
            <Eyebrow>Reference implementation & execution snippet</Eyebrow>
          </div>
          <pre className="mt-8 overflow-x-auto border border-line bg-[#050603] p-5 font-mono text-[12px] leading-relaxed text-brass-200 md:p-6">
            <code>{detail.codeSnippet}</code>
          </pre>
        </Section>

        <Section bordered>
          <SectionHead
            index="§ 04"
            eyebrow="Key operational deliverables"
            title="What the track produces."
          />
          <ul className="mt-12 border-t border-line">
            {detail.bullets.map((bullet, i) => {
              const [title, desc] = bullet.split(": ");
              return (
                <li
                  key={i}
                  className="grid gap-3 border-b border-line py-5 md:grid-cols-[3.5rem_minmax(0,1fr)] md:gap-6"
                >
                  <span className="font-mono text-[10px] tracking-[0.14em] text-brass-400">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="text-sm leading-relaxed text-muted">
                    <strong className="font-medium text-bone">{title}:</strong>{" "}
                    {desc}
                  </p>
                </li>
              );
            })}
          </ul>
        </Section>

        <Section bordered tone="raised">
          <SectionHead
            index="§ 05"
            eyebrow="Active collaboration targets"
            title="Open workstreams."
          />
          <div className="mt-12 grid gap-px border border-line bg-line md:grid-cols-3">
            {detail.workstreams.map((ws, idx) => (
              <div
                key={idx}
                className="flex flex-col justify-between bg-ink p-7"
              >
                <div>
                  <span className="font-mono text-[10px] tracking-[0.14em] text-faint">
                    TARGET {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-5 font-display text-xl leading-snug text-bone">
                    {ws.title}
                  </h3>
                  <p className="mt-3 text-[13px] leading-relaxed text-muted">
                    {ws.detail}
                  </p>
                </div>
                <span className="mt-7 border-t border-line pt-3 font-mono text-[9.5px] uppercase tracking-[0.1em] text-brass-300">
                  {ws.action} →
                </span>
              </div>
            ))}
          </div>
        </Section>

        <Section bordered>
          <SectionHead
            index="§ 06"
            eyebrow="Participation guide"
            title="How to start."
          />
          <ol className="mt-12 border-t border-line">
            {detail.gettingStarted.map((step, idx) => (
              <li
                key={idx}
                className="grid gap-4 border-b border-line py-5 md:grid-cols-[3.5rem_minmax(0,1fr)] md:items-baseline md:gap-6"
              >
                <span className="grid h-7 w-7 place-items-center border border-sage-500/40 font-mono text-[10px] text-sage-300">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <p className="text-sm leading-relaxed text-bone-dim">{step}</p>
              </li>
            ))}
          </ol>

          <div className="mt-12 flex flex-wrap gap-3 border-t border-line pt-8">
            <ButtonLink
              href={`mailto:tan@animuslab.dev?subject=AnimusLab%20-%20Collaboration%20Inquiry%20(${encodeURIComponent(detail.title)})`}
              external
            >
              Inquire about {detail.title}
            </ButtonLink>
            <ButtonLink
              href="https://github.com/AnimusLab/Anchor"
              variant="secondary"
              external
            >
              Explore repositories
            </ButtonLink>
          </div>
        </Section>
      </main>

      <Footer />
    </div>
  );
}
