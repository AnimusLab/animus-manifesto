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
    step: string;
  }>;
}

interface CanonStepDetail {
  title: string;
  stepNum: string;
  subtitle: string;
  desc: string;
  technicalOverview: string;
  builtByLab: string;
  mermaidChart: string;
  cliExample: string;
  bullets: string[];
  invariants: string[];
}

const STEPS_DETAIL: Record<string, CanonStepDetail> = {
  ingest: {
    title: "Ingest",
    stepNum: "01",
    subtitle: "Continuous monitoring, git crawling, and SHA-256 state tracking of external governance sources.",
    desc: "Canon continuously tracks changes to external repositories, statutory registries, and security framework portals (including OWASP LLM Top 10, NIST AI RMF, EU AI Act amendments, and SEC regulatory releases). It pulls raw source files, excludes localized noise, and computes deterministic SHA-256 state hashes.",
    technicalOverview: "The Ingest worker operates as an automated web-crawler and AST pre-parser. It listens to git webhooks and regulatory RSS feeds, normalizing non-standard document formats into structured AST node schemas for downstream compilation.",
    builtByLab: "Engineered Canon Ingest crawler, tracking 20+ statutory framework repositories with SHA-256 state matching and zero-copy diff calculation.",
    mermaidChart: `graph TD
    classDef src fill:#0c0d09,stroke:#4a4a35,stroke-width:1px,color:#c9c3ad,font-family:monospace;
    classDef proc fill:#14150e,stroke:#92965b,stroke-width:1.5px,color:#d6d7b2;
    classDef out fill:#11120c,stroke:#b4b27f,stroke-width:1px,color:#c9c79b;

    S1["OWASP LLM Top 10 Repo"] --> P1["Canon Ingest Worker"]
    S2["NIST AI RMF Portal"] --> P1
    S3["EU AI Act Registry"] --> P1
    P1 -->|1. Parse Syntax Tree| P2["Compute SHA-256 State Hash"]
    P2 -->|2. Strip Non-Canonical Locales| P3["Normalize AST Node Schema"]
    P3 --> O1["Canonical Ingestion Draft"]

    class S1,S2,S3 src;
    class P1,P2,P3 proc;
    class O1 out;`,
    cliExample: `# Canon CLI Ingestion Command
$ canon ingest --source="https://github.com/OWASP/www-project-top-10-for-large-language-model-applications" \\
  --target-domain="OWASP_LLM" \\
  --compute-hash \\
  --out=".canon/drafts/owasp_llm_v2.json"

[OK] Fetched 10 rules. SHA-256: 4f8a91b2c... State: DRAFT_READY`,
    bullets: [
      "Repository Tracking: Automatically crawling main branches and git trees of official governance registries.",
      "SHA-256 State Checking: Computing deterministic hashes of rule states to detect unauthorized upstream drift.",
      "Translation Filtering: Excluding localized folders to focus on canonical English statutory source materials.",
      "AST Node Normalization: Converting raw markdown/HTML into standardized AST AST_NODE structures."
    ],
    invariants: [
      "Deterministic Source Matching: Every ingested rule carries a cryptographic SHA-256 origin hash.",
      "Zero-Copy Parsing: Source text is parsed in memory using Tree-sitter native AST queries.",
      "Append-Only Draft Log: Ingested rule states cannot overwrite existing active production manifests without approval."
    ]
  },
  approve: {
    title: "Approve",
    stepNum: "02",
    subtitle: "Securing governance transitions behind human compliance supervisors and Ed25519 cryptographic signatures.",
    desc: "When modifications or new statutory rules are ingested, Canon generates an immutable evidence package. A qualified compliance officer or safety maintainer inspects the diffs, verifies legal obligations, and signs off using an Ed25519 hardware keypair.",
    technicalOverview: "The Approval step enforces human-in-the-loop governance for all critical invariant transitions. The generated evidence package contains full before-and-after diffs, regulatory citations, and risk scores, sealing the approved state inside an append-only ledger.",
    builtByLab: "Built Canon Evidence Package Generator and Ed25519 signing interface powering admin.animuslab.dev sovereign node whitelist cockpit.",
    mermaidChart: `graph TD
    classDef draft fill:#0c0d09,stroke:#4a4a35,stroke-width:1px,color:#c9c3ad;
    classDef human fill:#1f1b10,stroke:#b8a160,stroke-width:1.5px,color:#e0d2a8;
    classDef ledger fill:#11120c,stroke:#b4b27f,stroke-width:1px,color:#c9c79b;

    D1["Canonical Ingestion Draft"] --> E1["Generate Evidence Package"]
    E1 --> H1["Human Compliance Reviewer"]
    H1 -->|Inspect Diffs & Statutory Mappings| H2["Sign with Ed25519 Keypair"]
    H2 --> L1["Append to Ledger: GOVERNANCE.lock"]
    L1 --> L2["Approved Immutable Manifest"]

    class D1 draft;
    class H1,H2 human;
    class L1,L2 ledger;`,
    cliExample: `# Canon Approval & Signing Command
$ canon approve --draft=".canon/drafts/owasp_llm_v2.json" \\
  --signer="compliance-officer-01@bank.internal" \\
  --keypair="~/.ssh/id_ed25519_gov" \\
  --reason="Satisfies EU AI Act Article 12 v2 Log Mandates"

[OK] Evidence Package #EV-9801 Sealed. Signature: ed25519:8f9a2b...`,
    bullets: [
      "Evidence Packages: Generating comprehensive diff reports detailing rules modified, added, or deleted.",
      "Attributed Audit Records: Binding supervisor keypair signatures to approved governance state changes.",
      "Hash-Chained Ledger: Preventing history rewriting by chaining approval records sequentially in GOVERNANCE.lock.",
      "Regulatory Attestation: Attaching legal justification metadata to every approved invariant update."
    ],
    invariants: [
      "Article IV Governance First: No machine code execution rule can be modified without explicit signed human authorization.",
      "Non-Repudiation: Every approval is tied to a verified cryptographic Ed25519 keypair.",
      "Governance Floor: Approval can only raise security severity levels, never silently lower them."
    ]
  },
  compile: {
    title: "Compile",
    stepNum: "03",
    subtitle: "Compiling approved rule manifests into machine-executable .anchor policy matrices and Tree-sitter AST queries.",
    desc: "Anchor Static compiles approved human-readable rule configurations into a binary-ready policy manifest (\`constitution.anchor\`). It validates syntax grammar, resolves rule conflicts across statutory jurisdictions, and builds Tree-sitter AST query matchers.",
    technicalOverview: "The Compiler translates abstract legal invariants into low-level AST query pattern matchers. It runs static verification passes across target application source trees, detecting code-level vulnerability patterns before CI/CD deployment.",
    builtByLab: "Authored the .anchor Domain Specific Language (DSL) compiler and Tree-sitter query generator evaluating Python, Rust, and TypeScript AST nodes.",
    mermaidChart: `graph TD
    classDef in fill:#0c0d09,stroke:#4a4a35,stroke-width:1px,color:#c9c3ad;
    classDef comp fill:#14150e,stroke:#92965b,stroke-width:1.5px,color:#d6d7b2;
    classDef out fill:#11120c,stroke:#b4b27f,stroke-width:1px,color:#c9c79b;

    A1["Approved Immutable Manifest"] --> C1["Anchor DSL Compiler"]
    C1 -->|1. Parse Rules DSL| C2["Resolve Cross-Jurisdiction Conflicts"]
    C2 -->|2. Generate AST Queries| C3["Emit constitution.anchor Binary Manifest"]
    C3 --> O1["Production-Ready AST Matcher"]

    class A1 in;
    class C1,C2,C3 comp;
    class O1 out;`,
    cliExample: `# Anchor Compiler Verification Command
$ anchor compile --manifest=".canon/approved/manifest_v6.json" \\
  --target="python,rust" \\
  --out="constitution.anchor" \\
  --strict

[OK] Compiled 18 Constitutional Invariants. 0 Conflicts. Binary size: 42 KB.`,
    bullets: [
      "AST Query Generation: Translating compliance checks to exact programming language syntax trees.",
      "Conflict Resolution: Detecting contradicting constraints across EU, SEC, and RBI rulesets before deployment.",
      "Static CI/CD Verification: Enforcing lint checks and blocking non-compliant pull requests in GitHub Actions.",
      "Polyglot Rule Emitting: Producing single policy manifests that enforce across Python, Rust, and Node.js."
    ],
    invariants: [
      "Article XIII Supremacy: Compiled constitution.anchor rules take precedence over all local code configurations.",
      "Syntax Boundary Integrity: Invalid DSL syntax halts compilation immediately.",
      "Deterministic Matching: Identical AST input nodes guarantee 100% reproducible query verdicts."
    ]
  },
  optimize: {
    title: "Optimize",
    stepNum: "04",
    subtitle: "Dynamic JIT compilation of hot validation paths into native assembly for sub-millisecond overhead.",
    desc: "AnchorJIT compiles high-frequency policy constraints and AST evaluation loops directly into native machine instructions (x86_64 / AArch64 assembly), eliminating runtime execution bottlenecks on heavy financial workloads.",
    technicalOverview: "Under ultra-low-latency financial or medical workloads (e.g. algorithmic market making or real-time patient data streams), standard interpreted rule checks add latency. AnchorJIT uses LLVM/Cranelift backends to compile hot policy evaluation trees into zero-overhead machine instructions.",
    builtByLab: "Engineered sub-millisecond PyO3 Rust AST evaluation kernel achieving <0.8ms inspection overhead over 1.8M lines/sec codebases.",
    mermaidChart: `graph TD
    classDef in fill:#0c0d09,stroke:#4a4a35,stroke-width:1px,color:#c9c3ad;
    classDef jit fill:#11120c,stroke:#92965b,stroke-width:1.5px,color:#dcdbb7;
    classDef fast fill:#1d1d13,stroke:#74d7ff,stroke-width:1px,color:#c9c79b;

    P1["constitution.anchor Rules"] --> J1["AnchorJIT Optimizer"]
    J1 -->|Analyze Hot Execution Paths| J2["LLVM / Cranelift IR CodeGen"]
    J2 -->|Emit Native Assembly| J3["Sub-Millisecond Inline Gate"]
    J3 --> F1["Execution Latency < 0.8ms"]

    class P1 in;
    class J1,J2,J3 jit;
    class F1 fast;`,
    cliExample: `# AnchorJIT Benchmark Output
$ anchor-jit bench --policy="constitution.anchor" --workload="100k_transactions"

[BENCHMARK] Executed 100,000 tool evaluations in 74ms.
[PERFORMANCE] Average Inspection Overhead: 0.74 μs / eval.
[STATUS] ZERO-COPY MEMORY BOUNDARY VERIFIED.`,
    bullets: [
      "Dynamic JIT Compilation: Compiling hot policy validation loops into native machine instructions.",
      "Memory Safety Bounds: Validating code compilation inside native WebAssembly sandbox borders.",
      "Microsecond Latency: Pushing check latency down to sub-millisecond scales (<0.8ms).",
      "SIMD Vectorization: Parallelizing multi-attribute regex scans using AVX-512 / NEON instructions."
    ],
    invariants: [
      "Zero Allocation in Hot Paths: Interception memory overhead is bounded to constant O(1) stack space.",
      "Thread Isolation: JIT-compiled rule blocks execute in isolated thread memory regions.",
      "Guaranteed Execution Caps: JIT code terminates deterministically after fixed CPU tick bounds."
    ]
  },
  enforce: {
    title: "Enforce",
    stepNum: "05",
    subtitle: "Inline runtime interception, Diamond Cage WASM capability sandboxing, and Decision Audit Chains.",
    desc: "Anchor Runtime intercepts AI agent execution in real-time. It validates prompt assertions, isolates untrusted tool capabilities inside Diamond Cage WebAssembly sandboxes, and writes HMAC-signed Decision Audit Chain (DAC) logs for regulatory compliance.",
    technicalOverview: "The Enforce layer is the final line of defense. Utilizing the @anchor.guard decorator and PyO3 C-extension bindings, it intercepts model invocations before actions reach host operating systems, databases, or external network APIs.",
    builtByLab: "Shipped anchor-audit v6.0.1 on PyPI, complete with Diamond Cage WASM sandbox, FastAPI gate endpoints, and oversight.animuslab.dev zero-knowledge mission replay.",
    mermaidChart: `graph TD
    classDef req fill:#0c0d09,stroke:#4a4a35,stroke-width:1px,color:#c9c3ad;
    classDef gate fill:#2c0a0d,stroke:#cb5258,stroke-width:1.5px,color:#ebb0b2;
    classDef pass fill:#11120c,stroke:#b4b27f,stroke-width:1px,color:#c9c79b;

    R1["Agent Tool Call Request"] --> G1["Anchor Runtime Interceptor"]
    G1 -->|1. Check Invariants| G2["Diamond Cage WASM Sandbox"]
    G2 -->|COMPLIANT| P1["Allow Execution & Record Hash"]
    G2 -->|VIOLATION| F1["Coerce Response & Seal Audit Chain"]
    P1 --> DAC["Append to Decision Audit Chain"]
    F1 --> DAC

    class R1 req;
    class G1,G2,F1 gate;
    class P1,DAC pass;`,

    cliExample: `# Runtime Decorator Integration Code
from anchor import AnchorGuard

@AnchorGuard.guard(policy="POL-SUPPORT-002")
def process_agent_response(prompt: str) -> str:
    # Output assertions verified against active refund invariants
    return llm.generate(prompt)

# Result: Violations automatically coerced to pre-approved legal fallback text.`,
    bullets: [
      "Diamond Cage Sandbox: Isolating untrusted third-party tool code in WebAssembly (WASM) execution rings.",
      "Inline Stream Interception: Scanning inputs and blocking violations before execution hits production networks.",
      "Edge Telemetry Isolation: Writing local cryptographically linked logs without exposing raw client data.",
      "Zero-Knowledge Replay: Sanitizing internal file paths before regulatory inspection on oversight.animuslab.dev."
    ],
    invariants: [
      "Article VII Truth Over Optics: Audit logs provide un-tampered forensic transparency.",
      "Fail-Closed Guarantee: Interceptor failure or timeout immediately blocks execution.",
      "Cryptographic Non-Repudiation: Every execution verdict is signed with an Ed25519 keypair."
    ]
  }
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { step } = await params;
  const detail = STEPS_DETAIL[step];
  if (!detail) return {};

  return {
    title: `${detail.title} Step | Canon Governance Pipeline`,
    description: detail.subtitle,
    alternates: {
      canonical: `/canon/${step}`,
    },
  };
}

export default async function CanonStepPage({ params }: Props) {
  const { step } = await params;
  const detail = STEPS_DETAIL[step];

  if (!detail) {
    notFound();
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        <div className="shell pt-8">
          <Link
            href="/canon"
            className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-faint transition-colors hover:text-brass-300"
          >
            ← Canon overview
          </Link>
        </div>

        <PageHero
          eyebrow={`Canon pipeline · Step ${detail.stepNum}`}
          title={detail.subtitle}
          lead={detail.desc}
          meta={[
            { label: "Step", value: `${detail.stepNum} / 05` },
            { label: "Engine", value: "Canon" },
            { label: "Stage", value: detail.title },
          ]}
        />

        <Section bordered tone="raised">
          <div className="grid gap-px border border-line bg-line md:grid-cols-2">
            <div className="bg-ink p-7 md:p-8">
              <Eyebrow line={false}>Technical architecture</Eyebrow>
              <p className="mt-4 text-sm leading-relaxed text-bone-dim/85">
                {detail.technicalOverview}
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
            <Eyebrow>Data flow & process execution diagram</Eyebrow>
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-faint">
              CANON_{detail.title.toUpperCase()}_DIAGRAM
            </span>
          </div>
          <div className="mt-8 border border-line bg-[#050603] p-5 md:p-7">
            <MermaidDiagram
              chart={detail.mermaidChart}
              label={`CANON_${detail.title.toUpperCase()}_DIAGRAM`}
            />
          </div>
        </Section>

        <Section bordered tone="quiet">
          <div className="flex flex-col gap-3 border-b border-line pb-5">
            <Eyebrow>Live CLI & code execution example</Eyebrow>
          </div>
          <pre className="mt-8 overflow-x-auto border border-line bg-[#050603] p-5 font-mono text-[12px] leading-relaxed text-brass-200 md:p-6">
            <code>{detail.cliExample}</code>
          </pre>
        </Section>

        <Section bordered>
          <SectionHead
            index="§ 04"
            eyebrow="Key operational deliverables"
            title="What this stage produces."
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
            eyebrow="Binding operational invariants"
            title="What cannot be negotiated."
          />
          <div className="mt-12 grid gap-px border border-line bg-line md:grid-cols-3">
            {detail.invariants.map((inv, idx) => (
              <div key={idx} className="bg-ink p-7">
                <span className="grid h-7 w-7 place-items-center border border-sage-500/40 font-mono text-[10px] text-sage-300">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <p className="mt-5 text-[13px] leading-relaxed text-bone-dim/85">
                  {inv}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap gap-3 border-t border-line pt-8">
            <ButtonLink href="/canon">Canon pipeline</ButtonLink>
            <ButtonLink
              href="https://github.com/AnimusLab/Anchor"
              variant="secondary"
              external
            >
              Inspect source
            </ButtonLink>
          </div>
        </Section>
      </main>

      <Footer />
    </div>
  );
}
