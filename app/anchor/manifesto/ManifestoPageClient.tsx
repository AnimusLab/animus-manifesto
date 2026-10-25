"use client";

import { useCallback, useEffect, useState } from "react";
import {
  ArrowLink,
  Badge,
  Eyebrow,
  SectionHead,
  PageHero,
} from "../../components/SiteUI";

interface TopicDetail {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  summary: string;
  whatLabBuilt: string;
  architecture: string;
  codeSnippet: string;
  keyInvariants: string[];
  tone: "brass" | "sage" | "steel" | "plum" | "ochre" | "vermilion";
}

const TOPIC_DETAILS: Record<string, TopicDetail> = {
  "runtime-governance": {
    id: "runtime-governance",
    title: "Runtime Governance",
    subtitle: "AST-level execution interception with zero-copy PyO3 bindings.",
    badge: "CORE ENGINE // RUNTIME",
    summary:
      "Runtime governance intercepts model tool invocations and function calls before they hit system execution boundaries. Unlike soft system prompt safety checks, Anchor operates as a binary interceptor executing in the process thread.",
    whatLabBuilt:
      "AnimusLab engineered the @anchor.guard decorator and PyO3 C-extension bridge, enforcing <0.8ms inspection latency over Python and Rust tool calls.",
    architecture:
      "System Memory → AST Interceptor → Policy Evaluator → Execution Gate → Decision Audit Chain",
    codeSnippet: `@anchor.guard(policy="POL-FIN-001")
def execute_wire_transfer(amount: float, recipient: str):
    # Intercepted before execution
    return bank_api.transfer(amount, recipient)`,
    keyInvariants: [
      "Zero-Copy Stream Interception: Pointers are inspected in memory without data copying.",
      "Deterministic Fail-Closed: If evaluation fails or times out, execution is denied immediately.",
      "Thread Safety: Thread-local storage guarantees parallel safety across multi-tenant workers.",
    ],
    tone: "brass",
  },
  "constitutional-enforcement": {
    id: "constitutional-enforcement",
    title: "Constitutional Enforcement",
    subtitle:
      "Binding 18-Article formal invariant check across all active runtimes.",
    badge: "BINDING LAW // COMPILER",
    summary:
      "Constitutional enforcement translates natural language institutional law (The AnimusLab Constitution, 18 Articles) into compiled .anchor AST matcher rules. It guarantees system code satisfies statutory constraints at all times.",
    whatLabBuilt:
      "AnimusLab authored 20+ production-grade .anchor governance files mapping EU AI Act (Articles 5, 12, 14, 19, 50, 99), SEC SCI/15c3, OWASP LLM Top 10, and NIST AI RMF.",
    architecture:
      "Legislative Text → .anchor DSL → Tree-sitter AST Parser → Invariant Matcher → Sandbox Violation Stream",
    codeSnippet: `[POLICIES]
rule_id = "EU-AI-ACT-ART-12"
target = "telemetry.log_retention"
action = "enforce"
retention_days = 180
mitigation = "hard_block"`,
    keyInvariants: [
      "Article XIII Supremacy: Policy rules override all model instructions and user prompts.",
      "Statutory Mapping: Natural language law maps 1-to-1 with deterministic AST queries.",
      "Continuous Compliance: Code drift is flagged continuously via CLI check and CI/CD gates.",
    ],
    tone: "sage",
  },
  "capability-isolation": {
    id: "capability-isolation",
    title: "Capability Isolation",
    subtitle:
      "Diamond Cage WebAssembly (WASM) execution rings & memory sandboxing.",
    badge: "SECURITY // SANDBOX",
    summary:
      "Capability isolation prevents autonomous agents from escalating privileges, executing arbitrary shell commands, or accessing unauthorized file descriptors. All untrusted execution is trapped inside isolated WebAssembly execution rings.",
    whatLabBuilt:
      "AnimusLab built the Diamond Cage WASM sandbox kernel, providing strict memory virtual memory bounds and syscall whitelisting for agent execution environments.",
    architecture:
      "Agent Action → Ring 3 (Untrusted Model) → Diamond Cage WASM Boundary → Ring 0 (Host OS Verification)",
    codeSnippet: `// Diamond Cage WASM Capability Constraint
[CAPABILITIES]
allow_net_connect = false
allow_file_write = ["/tmp/sandbox/*"]
max_memory_mb = 64`,
    keyInvariants: [
      "Article XIV Isolation: Capability rings operate with zero shared mutable state.",
      "Syscall Whitelisting: POSIX calls (exec, fork, socket) are trapped and verified.",
      "Resource Limits: Memory and CPU execution ticks are strictly capped.",
    ],
    tone: "steel",
  },
  "audit-infrastructure": {
    id: "audit-infrastructure",
    title: "Audit Infrastructure",
    subtitle:
      "Ed25519-signed Decision Audit Chains (DAC) & Zero-Knowledge Replay.",
    badge: "CRYPTOGRAPHY // VERIFICATION",
    summary:
      "Audit infrastructure produces immutable forensic proof of every action, decision state, and policy verification. The output stream forms a cryptographically linked append-only ledger suitable for regulatory submission.",
    whatLabBuilt:
      "AnimusLab developed the Decision Audit Chain (DAC) block specification and built oversight.animuslab.dev for gated, zero-knowledge mission replay with sanitized payload views.",
    architecture:
      "Event Trigger → SHA-256 Payload Hashing → Ed25519 HSM Sign → Block Append → ZK Sanitization",
    codeSnippet: `{
  "block_id": "DAC-893041",
  "prev_hash": "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
  "verdict": "DENIED",
  "rule_violated": "POL-FIN-005",
  "signature": "ed25519:7f8a91..."
}`,
    keyInvariants: [
      "Article VII Truth Over Optics: Audit trails provide full forensic transparency.",
      "Zero-Knowledge Veil: Internal file paths and proprietary IP are sanitized before external auditor review.",
      "Tamper Evidence: Any block modification breaks the cryptographic SHA-256 hash chain.",
    ],
    tone: "plum",
  },
  "policy-execution": {
    id: "policy-execution",
    title: "Policy Execution",
    subtitle:
      "Context-aware DSL evaluation engine with real-time output coercion.",
    badge: "COMPILER // INTERCEPTION",
    summary:
      "Policy execution evaluates model assertions against active domain manifests. If a model output drifts from official policy (as seen in the Air Canada chatbot court ruling), Anchor rewrites or coercively blocks the response before client delivery.",
    whatLabBuilt:
      "AnimusLab built the semantic coercion engine, preventing LLM hallucinations and legal liability by ensuring claims match official policy contracts in real-time.",
    architecture:
      "Model Output → Assertion Parser → Contract Matcher → [PASS: Emit | FAIL: Coerce/Fallback]",
    codeSnippet: `@anchor.intercept(policy="POL-SUPPORT-002")
def generate_support_reply(query):
    # Output assertion matched against refund policy
    return model.generate(query)`,
    keyInvariants: [
      "Article VIII Semantics Before Representation: Policy contracts govern meaning, not just syntax.",
      "Fallback Coercion: Violations revert to pre-approved legal templates.",
      "Zero Context Pollution: Interception runs without polluting the underlying model's context window.",
    ],
    tone: "ochre",
  },
  "deterministic-control": {
    id: "deterministic-control",
    title: "Deterministic Control",
    subtitle:
      "Hard fail-closed state machines guaranteeing non-probabilistic safety.",
    badge: "SAFETY // GUARANTEES",
    summary:
      "Deterministic control eliminates reliance on soft system prompts or confidence scores. System safety is enforced through mathematical state machine invariants that cannot be bypassed by prompt injection or model fine-tuning.",
    whatLabBuilt:
      "AnimusLab built the deterministic execution kernel powering anchor-audit v6.0.1, guaranteeing that safety rules remain binary, enforceable, and verifiable.",
    architecture:
      "State Transition → Invariant Matrix → Deterministic Evaluator → Binary Decision [0: DENY, 1: ALLOW]",
    codeSnippet: `// Hard Invariant Evaluator
fn evaluate_state(state: &State) -> Verdict {
    if state.risk_score > THRESHOLD || !state.key_valid {
        Verdict::Deny
    } else {
        Verdict::Allow
    }
}`,
    keyInvariants: [
      "Article IX Constraints Create Clarity: Hard boundaries increase system reliability.",
      "Prompt Injection Immunity: Interceptors execute outside the LLM context layer.",
      "Provable Guarantees: State transitions are mathematically proven prior to release.",
    ],
    tone: "vermilion",
  },
};

const PREMISE_SECTIONS = [
  {
    index: "I",
    title: "The current assumption",
    lines: [
      "Much of modern AI safety relies on probabilistic compliance.",
      "Systems are trained to behave.",
      "Systems are encouraged to follow rules.",
      "Systems are evaluated against benchmarks.",
      "Yet the underlying assumption remains: the system chooses to comply.",
    ],
    emphasis: null as string | null,
  },
  {
    index: "II",
    title: "The problem",
    lines: [
      "Institutions do not operate on trust alone.",
      "Financial systems use controls.",
      "Operating systems use permissions.",
      "Aviation relies on procedures, verification, and containment.",
      "Yet many intelligent systems are expected to remain safe through instruction and behavioral optimization alone.",
    ],
    emphasis: "Anchor questions whether that approach can scale.",
  },
  {
    index: "III",
    title: "The Anchor thesis",
    lines: [
      "Governance should not depend entirely on model behavior.",
      "Governance should exist as an independent layer.",
      "Constraints should be enforced.",
      "Capabilities should be isolated.",
      "Actions should be auditable.",
      "Policies should remain active during execution.",
    ],
    emphasis: null,
  },
];

const TONE_RULE: Record<TopicDetail["tone"], string> = {
  brass: "bg-brass-500",
  sage: "bg-sage-500",
  steel: "bg-steel-500",
  plum: "bg-plum-500",
  ochre: "bg-ochre-500",
  vermilion: "bg-vermilion-500",
};

export default function AnchorManifestoPage() {
  const [selectedTopic, setSelectedTopic] = useState<TopicDetail | null>(null);

  const close = useCallback(() => setSelectedTopic(null), []);

  useEffect(() => {
    if (!selectedTopic) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [selectedTopic, close]);

  return (
    <div>
      <PageHero
        eyebrow="Anchor / Manifesto"
        title="Capability without governance is not progress."
        lead="Anchor is founded on a simple premise: increasingly capable systems require increasingly reliable mechanisms of governance."
        actions={
          <>
            <ArrowLink href="/anchor/whitepaper">Read the whitepaper</ArrowLink>
            <ArrowLink href="/anchor/architecture">System architecture</ArrowLink>
          </>
        }
      />

      {/* Premise sections */}
      <section className="border-t border-line">
        <div className="shell py-16 md:py-24">
          <div className="grid gap-14 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-20">
            <div className="lg:sticky lg:top-32 lg:self-start">
              <Eyebrow>The premise</Eyebrow>
              <p className="mt-5 max-w-xs text-[13px] leading-relaxed text-muted">
                Three observations about how modern institutions and modern
                machine intelligence handle trust, constraint, and control.
              </p>
            </div>

            <div>
              {PREMISE_SECTIONS.map((section, idx) => (
                <article
                  key={section.index}
                  className={`border-t border-line py-10 first:border-t-0 first:pt-0 ${
                    idx === PREMISE_SECTIONS.length - 1 ? "pb-0" : ""
                  }`}
                >
                  <div className="flex items-baseline gap-5">
                    <span className="font-mono text-[10px] tracking-[0.16em] text-brass-400">
                      {section.index}
                    </span>
                    <h2 className="font-display text-3xl leading-tight text-bone md:text-[2.15rem]">
                      {section.title}
                    </h2>
                  </div>

                  <div className="mt-6 space-y-3.5">
                    {section.lines.map((line) => (
                      <p
                        key={line}
                        className="max-w-2xl text-[1.0625rem] leading-[1.85] text-bone-dim"
                      >
                        {line}
                      </p>
                    ))}
                    {section.emphasis && (
                      <p className="max-w-2xl pt-2 text-[1.0625rem] font-medium leading-[1.85] text-bone">
                        {section.emphasis}
                      </p>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Knowledge pillars */}
      <section className="border-t border-line bg-ink-2/40">
        <div className="shell py-20 md:py-28">
          <SectionHead
            index="§ IV"
            eyebrow="Interactive knowledge pillars"
            title="What Anchor explores."
            description="Six technical domains that define the governance layer. Select any pillar to inspect its architecture, implementation code, and binding invariants."
            aside={
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-faint">
                6 pillars · 18 invariants
              </span>
            }
          />

          <div className="mt-12 grid gap-px border border-line bg-line md:grid-cols-2 xl:grid-cols-3">
            {Object.values(TOPIC_DETAILS).map((topic, idx) => (
              <button
                key={topic.id}
                onClick={() => setSelectedTopic(topic)}
                className="group flex flex-col justify-between gap-8 bg-ink p-7 text-left transition-colors hover:bg-ink-3/70 md:p-8"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-brass-400">
                      {String(idx + 1).padStart(2, "0")} · {topic.badge}
                    </span>
                    <span
                      aria-hidden
                      className={`h-px w-7 ${TONE_RULE[topic.tone]} opacity-60 transition-all duration-200 group-hover:w-10`}
                    />
                  </div>

                  <h3 className="mt-5 font-display text-[1.45rem] leading-snug text-bone transition-colors group-hover:text-brass-200">
                    {topic.title}
                  </h3>
                  <p className="mt-3 text-[13px] leading-relaxed text-muted">
                    {topic.subtitle}
                  </p>
                </div>

                <span className="flex items-center justify-between border-t border-line pt-4 font-mono text-[9.5px] uppercase tracking-[0.12em] text-faint">
                  <span>Inspect specification</span>
                  <span
                    aria-hidden
                    className="text-brass-400 transition-transform duration-200 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Long-term vision */}
      <section className="border-t border-line">
        <div className="shell py-20 md:py-28">
          <div className="grid gap-12 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-20">
            <div>
              <Eyebrow>Long-term vision</Eyebrow>
            </div>
            <div>
              <h2 className="display max-w-3xl text-[clamp(2rem,3.6vw,3.2rem)]">
                An attempt to understand how capable systems can remain
                governable.
              </h2>
              <div className="mt-8 space-y-3.5">
                <p className="max-w-2xl text-[1.0625rem] leading-[1.85] text-bone-dim">
                  Anchor is not an attempt to build more capable systems.
                </p>
                <p className="max-w-2xl text-[1.0625rem] leading-[1.85] text-bone-dim">
                  Anchor is an attempt to understand how capable systems can
                  remain governable.
                </p>
              </div>

              <blockquote className="mt-10 max-w-3xl border-l border-brass-500 pl-6 font-display text-2xl leading-snug text-bone md:text-[1.9rem]">
                The future of intelligence may depend as much on governance as
                capability.
              </blockquote>

              <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3">
                <ArrowLink href="/anchor">Anchor overview</ArrowLink>
                <ArrowLink href="/anchor/research">Research archive</ArrowLink>
                <ArrowLink href="/constitution">The constitution</ArrowLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Specification drawer */}
      {selectedTopic && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-sm md:items-center md:p-8"
          onClick={close}
          role="presentation"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedTopic.title} specification`}
            onClick={(event) => event.stopPropagation()}
            className="panel my-auto w-full max-w-3xl animate-fadeIn"
          >
            {/* Drawer header */}
            <div className="flex items-start justify-between gap-6 border-b border-line p-6 md:p-8">
              <div>
                <Badge tone={selectedTopic.tone}>{selectedTopic.badge}</Badge>
                <h2 className="mt-4 font-display text-3xl leading-tight text-bone md:text-[2.1rem]">
                  {selectedTopic.title}
                </h2>
                <p className="mt-2 max-w-xl text-[13px] leading-relaxed text-muted">
                  {selectedTopic.subtitle}
                </p>
              </div>
              <button
                onClick={close}
                aria-label="Close specification"
                className="shrink-0 border border-line-strong px-3 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.1em] text-muted transition-colors hover:border-brass-400 hover:text-brass-200"
              >
                Close ✕
              </button>
            </div>

            <div className="space-y-7 p-6 md:p-8">
              {/* Summary */}
              <div>
                <Eyebrow line={false}>Overview &amp; knowledge</Eyebrow>
                <p className="mt-3 text-[14px] leading-relaxed text-bone-dim">
                  {selectedTopic.summary}
                </p>
              </div>

              {/* Lab contribution */}
              <div className="border border-sage-500/25 bg-sage-500/[0.05] p-5">
                <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-sage-300">
                  Implemented by AnimusLab
                </span>
                <p className="mt-3 text-[13px] leading-relaxed text-bone-dim">
                  {selectedTopic.whatLabBuilt}
                </p>
              </div>

              {/* Architecture */}
              <div>
                <Eyebrow line={false}>Data flow &amp; architecture</Eyebrow>
                <p className="scroll-fade-x mt-3 overflow-x-auto border border-line bg-ink px-4 py-3 font-mono text-[11.5px] leading-relaxed whitespace-nowrap text-steel-300">
                  {selectedTopic.architecture}
                </p>
              </div>

              {/* Code */}
              <div>
                <Eyebrow line={false}>Implementation code sample</Eyebrow>
                <pre className="mt-3 overflow-x-auto border border-line bg-[#050603] p-4 font-mono text-[11.5px] leading-relaxed text-bone-dim">
                  <code>{selectedTopic.codeSnippet}</code>
                </pre>
              </div>

              {/* Invariants */}
              <div className="border-t border-line pt-6">
                <Eyebrow line={false}>Binding invariants</Eyebrow>
                <ul className="mt-4 space-y-3">
                  {selectedTopic.keyInvariants.map((invariant, index) => (
                    <li
                      key={invariant}
                      className="grid gap-3 md:grid-cols-[2rem_minmax(0,1fr)]"
                    >
                      <span className="font-mono text-[10px] text-brass-400">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="text-[12.5px] leading-relaxed text-bone-dim">
                        {invariant}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex justify-end border-t border-line p-4 md:px-8">
              <button onClick={close} className="btn btn-primary">
                Close specification
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
