"use client";

import React, { useEffect, useState } from "react";
import {
  ArrowLink,
  Badge,
  ButtonLink,
  PageHero,
  Section,
  SectionHead,
} from "../components/SiteUI";

interface PillarInfo {
  title: string;
  category: string;
  desc: string;
  builtByLab: string;
  codeSnippet: string;
}

const PILLAR_DETAILS: Record<string, PillarInfo> = {
  "Constitutional Systems": {
    title: "Constitutional Systems",
    category: "ANCHOR // LAW & COMPILER",
    desc: "Translates high-level legal charter text into deterministic, machine-verifiable invariant rulesets that govern software runtime behavior.",
    builtByLab:
      "Authored the 18-Article AnimusLab Constitution and built the .anchor DSL parser mapping EU AI Act & SEC regulations.",
    codeSnippet: `[POLICIES]\nrule_id = "POL-CONSTITUTION-001"\ntarget = "system.execution_ring"\naction = "enforce"`,
  },
  "Runtime Governance": {
    title: "Runtime Governance",
    category: "ANCHOR // INTERCEPTION",
    desc: "Intercepts autonomous agent actions and tool calls at execution boundaries using zero-copy PyO3 stream bindings.",
    builtByLab:
      "Engineered @anchor.guard decorator and PyO3 Rust AST scanner kernel shipped in anchor-audit v6.0.1 on PyPI.",
    codeSnippet: `@anchor.guard(policy="POL-FIN-001")\ndef process_transaction(payload):\n    return execute(payload)`,
  },
  "Policy Enforcement": {
    title: "Policy Enforcement",
    category: "ANCHOR // COERCION ENGINE",
    desc: "Evaluates LLM output assertions against active policy manifests, coercing or rewriting drifted outputs before user delivery.",
    builtByLab:
      "Built real-time assertion interceptor resolving Air Canada Chatbot liability (C-002) and Knight Capital drift (C-001).",
    codeSnippet: `[REMEDIATION]\naction = "coerce_to_fallback"\nfallback = "Policy violation detected. Operation coerced to pre-approved legal response."`,
  },
  "Audit Infrastructure": {
    title: "Audit Infrastructure",
    category: "ANCHOR // CRYPTOGRAPHY",
    desc: "Produces Ed25519-signed append-only Decision Audit Chains (DAC) for forensic reconstruction and supervisory review.",
    builtByLab:
      "Built oversight.animuslab.dev for gated zero-knowledge mission replay with sanitized payload views (Article VII).",
    codeSnippet: `{\n  "block_id": "DAC-893041",\n  "verdict": "DENIED",\n  "signature": "ed25519:7f8a91..."\n}`,
  },
  "Capability Isolation": {
    title: "Capability Isolation",
    category: "ANCHOR // WASM SANDBOX",
    desc: "Traps untrusted agent tool executions inside Diamond Cage WebAssembly execution rings with zero shared mutable state.",
    builtByLab:
      "Designed Diamond Cage WASM sandbox kernel with POSIX syscall whitelisting and hard memory limits.",
    codeSnippet: `[SANDBOX]\nmax_memory_mb = 64\nallow_syscalls = ["read", "write"]`,
  },
  "Deterministic Control": {
    title: "Deterministic Control",
    category: "ANCHOR // SAFETY GUARANTEES",
    desc: "Replaces probabilistic system prompts with hard fail-closed binary state machine evaluation.",
    builtByLab:
      "Implemented deterministic matrix evaluation in Rust, guaranteeing <0.8ms inspection latency.",
    codeSnippet: `fn evaluate(state: &State) -> Verdict {\n    if state.is_valid() { Verdict::Allow } else { Verdict::Deny }\n}`,
  },
  "Reasoning Architectures": {
    title: "Reasoning Architectures",
    category: "ANIMUS // NEURO-SYMBOLIC",
    desc: "Combines probabilistic neural generation with formal symbolic logic solvers to achieve structured cognitive reasoning.",
    builtByLab:
      "Researching hybrid neuro-symbolic cognitive pipeline models combining transformer tokens with symbolic proof graphs.",
    codeSnippet: `GraphSolver.verify_proof(proof_tree=tree, context=schema)`,
  },
  "Symbolic Systems": {
    title: "Symbolic Systems",
    category: "ANIMUS // FORMAL LOGIC",
    desc: "Represents knowledge and rules as immutable first-order logic assertions suitable for automated theorem proving.",
    builtByLab:
      "Developing SMT solver interfaces for automated verification of complex agent workflow conditions.",
    codeSnippet: `solver.add(Assert(And(x > 0, y < 100)))`,
  },
  "Memory Models": {
    title: "Memory Models",
    category: "ANIMUS // PERSISTENCE",
    desc: "Structured, tamper-evident long-term memory architectures that prevent context poisoning and vector store hallucination.",
    builtByLab:
      "Architected three-tier forensic persistence model combining SQLite state logs and SHA-256 integrity trees.",
    codeSnippet: `MemoryStore.commit_fact(fact_hash, signature)`,
  },
  "Semantic Computation": {
    title: "Semantic Computation",
    category: "ANIMUS // COMPUTATION",
    desc: "Evaluating the meaning and intent of computational operations rather than just string syntax matching.",
    builtByLab:
      "Building semantic equivalence checkers that compare natural language intent against code AST contracts.",
    codeSnippet: `SemanticChecker.compare(intent="transfer_funds", ast_node=Node)`,
  },
  "Cognitive Infrastructure": {
    title: "Cognitive Infrastructure",
    category: "ANIMUS // ARCHITECTURE",
    desc: "Base layer operating system primitives for multi-agent reasoning, state synchronization, and capability delegation.",
    builtByLab:
      "Designing distributed cognitive bus specifications for high-frequency intelligent networks.",
    codeSnippet: `CognitiveBus.publish_event(topic="state_change", payload=data)`,
  },
  "Domain-Agnostic Intelligence": {
    title: "Domain-Agnostic Intelligence",
    category: "ANIMUS // GENERALIZATION",
    desc: "Formulating governance invariants that apply universally across finance, healthcare, defense, and autonomous transport.",
    builtByLab: "Proven across 5 distinct incident domains in animuslab-case-studies.",
    codeSnippet: `Invariant.assert_universal(state)`,
  },
  Observability: {
    title: "Observability",
    category: "SHADOW WATCH // TELEMETRY",
    desc: "High-throughput edge telemetry collection monitoring agent behavior across distributed multi-tenant clusters.",
    builtByLab:
      "Built WebSocket telemetry broadcaster in anchor/server/telemetry.py supporting real-time streaming.",
    codeSnippet: `TelemetryBroadcaster.emit(event_type="VIOLATION", payload=data)`,
  },
  Monitoring: {
    title: "Monitoring",
    category: "SHADOW WATCH // STREAMING",
    desc: "Continuous automated monitoring parsing live compliance breaches against SEC and EU AI Act regulations.",
    builtByLab:
      "Stood up hub.animuslab.dev parsing live risk multipliers and statutory breach streams.",
    codeSnippet: `StreamMonitor.subscribe(filter="EU_AI_ACT_ART_12")`,
  },
  Accountability: {
    title: "Accountability",
    category: "SHADOW WATCH // EVIDENCE",
    desc: "Generating cryptographically verifiable evidence packages for institutional compliance audits.",
    builtByLab:
      "Engineered Canon evidence package generator with SHA-256 state tracking.",
    codeSnippet: `EvidencePackage.sign(private_key=key)`,
  },
  Transparency: {
    title: "Transparency",
    category: "SHADOW WATCH // ZERO-KNOWLEDGE",
    desc: "Zero-knowledge disclosure veils allowing public verification without revealing proprietary corporate source code.",
    builtByLab:
      "Honored Article VII on oversight.animuslab.dev with sanitized internal file paths.",
    codeSnippet: `Sanitizer.veil_paths(log_payload)`,
  },
  "Institutional Trust": {
    title: "Institutional Trust",
    category: "SHADOW WATCH // GOVERNANCE",
    desc: "Establishing mathematical trust boundaries between sovereign institutions and third-party autonomous AI vendors.",
    builtByLab:
      "Deployed admin.animuslab.dev Ed25519 node keypair registration cockpit.",
    codeSnippet: `TrustBoundary.verify_keypair(public_key)`,
  },
  "Oversight Systems": {
    title: "Oversight Systems",
    category: "SHADOW WATCH // REPLAY",
    desc: "Forensic mission replay engines allowing regulatory investigators to inspect agent step-by-step failure paths.",
    builtByLab:
      "Built Next.js gated mission replay terminal with zero-knowledge audit trail playback.",
    codeSnippet: `ReplayEngine.load_mission(mission_id)`,
  },
};

const PROGRAMS = [
  {
    index: "01",
    name: "Anchor",
    subtitle: "Deterministic Runtime Governance",
    status: "Active // PyPI: anchor-audit v6.0.1",
    statusTone: "sage" as const,
    description:
      "Anchor investigates constitutional enforcement, runtime constraints, capability isolation, auditability, and policy-driven execution. The program explores how intelligent systems can remain governable after deployment.",
    pillars: [
      "Constitutional Systems",
      "Runtime Governance",
      "Policy Enforcement",
      "Audit Infrastructure",
      "Capability Isolation",
      "Deterministic Control",
    ],
    links: [
      { label: "Explore Anchor suite", href: "/anchor" },
      { label: "View publications", href: "/research" },
    ],
  },
  {
    index: "02",
    name: "ANIMUS",
    subtitle: "Reasoning Systems & Cognitive Infrastructure",
    status: "Research",
    statusTone: "brass" as const,
    description:
      "ANIMUS explores reasoning architectures, symbolic representations, memory systems, semantic computation, and domain-agnostic cognition. The objective is to understand how intelligence can be represented, constrained, and governed.",
    pillars: [
      "Reasoning Architectures",
      "Symbolic Systems",
      "Memory Models",
      "Semantic Computation",
      "Cognitive Infrastructure",
      "Domain-Agnostic Intelligence",
    ],
    links: [{ label: "View research", href: "/research" }],
  },
  {
    index: "03",
    name: "Shadow Watch",
    subtitle: "Institutional Observability & Zero-Knowledge Replay",
    status: "Observability & telemetry",
    statusTone: "steel" as const,
    description:
      "Shadow Watch researches oversight, accountability, transparency, monitoring infrastructure, and trust systems for intelligent institutions and autonomous systems.",
    pillars: [
      "Observability",
      "Monitoring",
      "Accountability",
      "Transparency",
      "Institutional Trust",
      "Oversight Systems",
    ],
    links: [{ label: "View research", href: "/research" }],
  },
];

const ROADMAP = [
  {
    year: "2026 // shipped",
    label: "Anchor v6.0.1 — PyPI release & multi-tenant control portals",
    tone: "text-sage-300",
  },
  {
    year: "2027",
    label: "ANIMUS Core — Reasoning architecture research",
    tone: "text-brass-300",
  },
  {
    year: "2028",
    label: "Shadow Watch — Institutional oversight & ZK proof systems",
    tone: "text-steel-300",
  },
  {
    year: "Long-term",
    label: "Governable intelligence standard framework",
    tone: "text-plum-300",
  },
];

export default function ProgramsClient() {
  const [selectedPillar, setSelectedPillar] = useState<PillarInfo | null>(null);

  useEffect(() => {
    if (!selectedPillar) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedPillar(null);
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedPillar]);

  const renderCard = (title: string) => {
    const detail = PILLAR_DETAILS[title];
    return (
      <button
        key={title}
        onClick={() =>
          setSelectedPillar(
            detail || {
              title,
              category: "PROGRAM PILLAR",
              desc: `Technical specification and implementation details for ${title}.`,
              builtByLab: "Implemented in AnimusLab core infrastructure.",
              codeSnippet: `// ${title}\nstatus = "active"`,
            }
          )
        }
        className="group flex items-center justify-between gap-4 border-b border-line px-1 py-4 text-left transition-colors hover:bg-bone/[0.02]"
      >
        <span className="font-display text-lg leading-snug text-bone transition-colors group-hover:text-brass-200">
          {title}
        </span>
        <span className="shrink-0 font-mono text-[9.5px] uppercase tracking-[0.12em] text-faint transition-colors group-hover:text-brass-400">
          Inspect →
        </span>
      </button>
    );
  };

  return (
    <>
      <PageHero
        eyebrow="Programs"
        title="Long-term research programs."
        lead="Research at AnimusLab is organized through a collection of long-term programs. Each program investigates a distinct problem space while contributing to the broader mission of governable intelligent systems."
        meta={[
          { label: "Programs", value: "03" },
          { label: "Active system", value: "Anchor" },
          { label: "Structure", value: "Pillar-based" },
        ]}
        actions={<ArrowLink href="/research-roadmap">Full roadmap</ArrowLink>}
      />

      {PROGRAMS.map((program) => (
        <Section
          key={program.index}
          bordered
          tone={program.index === "02" ? "raised" : "default"}
        >
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,1fr)] lg:gap-20">
            <div className="lg:sticky lg:top-32 lg:self-start">
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-brass-400">
                  Program {program.index}
                </span>
              </div>
              <h2 className="display mt-6 text-[clamp(2.4rem,4vw,3.4rem)]">
                {program.name}
              </h2>
              <p className="mt-3 font-mono text-[11px] uppercase leading-relaxed tracking-[0.1em] text-muted">
                {program.subtitle}
              </p>
              <div className="mt-6">
                <Badge tone={program.statusTone}>{program.status}</Badge>
              </div>

              <p className="mt-8 max-w-md text-sm leading-relaxed text-bone-dim/85">
                {program.description}
              </p>

              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
                {program.links.map((link) => (
                  <ArrowLink key={link.href} href={link.href}>
                    {link.label}
                  </ArrowLink>
                ))}
                {program.index === "01" && (
                  <ArrowLink href="https://github.com/AnimusLab/Anchor" external>
                    GitHub
                  </ArrowLink>
                )}
              </div>
            </div>

            <div>
              <p className="label mb-2 text-faint">Research pillars</p>
              <div className="border-t border-line">
                {program.pillars.map((pillar) => renderCard(pillar))}
              </div>
            </div>
          </div>
        </Section>
      ))}

      <Section bordered tone="quiet">
        <SectionHead
          index="§ 04"
          eyebrow="Institutional roadmap"
          title="Sequence of delivery."
        />
        <div className="mt-12 border-t border-line">
          {ROADMAP.map((item) => (
            <div
              key={item.year}
              className="grid gap-3 border-b border-line py-6 md:grid-cols-[12rem_minmax(0,1fr)] md:items-baseline md:gap-10"
            >
              <span
                className={`font-mono text-[10px] uppercase tracking-[0.14em] ${item.tone}`}
              >
                {item.year}
              </span>
              <span className="text-[15px] text-bone-dim">{item.label}</span>
            </div>
          ))}
        </div>
      </Section>

      {selectedPillar && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center overflow-y-auto bg-ink/[0.92] p-4 backdrop-blur-md animate-fadeIn md:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={selectedPillar.title}
          onClick={() => setSelectedPillar(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-line-strong bg-ink-2 p-6 shadow-2xl md:p-9"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-6 border-b border-line pb-5">
              <div>
                <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-brass-400">
                  {selectedPillar.category}
                </p>
                <h2 className="mt-2 font-display text-2xl text-bone md:text-3xl">
                  {selectedPillar.title}
                </h2>
              </div>
              <button
                onClick={() => setSelectedPillar(null)}
                aria-label="Close specification"
                className="shrink-0 border border-line-strong px-3 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.12em] text-muted transition-colors hover:border-brass-500/60 hover:text-bone"
              >
                Close <span className="text-brass-400">✕</span>
              </button>
            </div>

            <div className="mt-6 space-y-6">
              <div>
                <p className="label text-faint">Description</p>
                <p className="mt-2 text-sm leading-relaxed text-bone-dim">
                  {selectedPillar.desc}
                </p>
              </div>

              <div className="border border-sage-500/25 bg-sage-500/[0.05] p-5">
                <p className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-sage-300">
                  Implemented by AnimusLab
                </p>
                <p className="mt-2 text-[13px] leading-relaxed text-bone-dim">
                  {selectedPillar.builtByLab}
                </p>
              </div>

              <div>
                <p className="label text-faint">Code specification</p>
                <pre className="mt-2 overflow-x-auto border border-line bg-[#050603] p-4 font-mono text-[12px] leading-relaxed text-brass-200">
                  <code>{selectedPillar.codeSnippet}</code>
                </pre>
              </div>
            </div>

            <div className="mt-7 flex justify-end border-t border-line pt-5">
              <ButtonLink
                href="/anchor"
                variant="secondary"
                className="pointer-events-auto"
              >
                Explore Anchor
              </ButtonLink>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
