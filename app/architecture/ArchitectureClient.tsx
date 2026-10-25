"use client";

import { useState } from "react";
import {
  ArrowLink,
  Badge,
  ButtonLink,
  Eyebrow,
  PageHero,
  Section,
  SectionHead,
} from "../components/SiteUI";

interface ProductInfo {
  id: string;
  name: string;
  category: string;
  badge: string;
  tagline: string;
  status: string;
  repoUrl: string;
  liveUrl?: string;
  originStory: string;
  technicalCore: string[];
  whatItIs: string[];
  whatItIsNot: string[];
  internalUsage: string;
}

const PRODUCTS: ProductInfo[] = [
  {
    id: "anchor",
    name: "Anchor Engine",
    category: "AI Governance & Verification",
    badge: "Open Source Engine (v6.0.2)",
    tagline:
      "Deterministic static analysis and sub-millisecond runtime statutory enforcement.",
    status: "Production / Open Source Core",
    repoUrl: "https://github.com/AnimusLab/Anchor",
    liveUrl: "/anchor",
    originStory:
      "When developing the federated training workflows in AnchorGrid-Hub, participating institutions could fine-tune base models on proprietary data and submit adapter weight merge requests back to the network. This raised two critical questions: How do we mathematically verify that incoming weights improve capabilities rather than degrading performance, injecting backdoor triggers, or causing alignment drift? And how do we deterministically govern runtime AI tool execution and model outputs against statutory requirements (EU AI Act, RBI FREE-AI, SEC Reg SCI) with zero-latency overhead? Anchor was built to answer both.",
    technicalCore: [
      "Zero-copy Rust static analysis AST engine parsing code and prompt definitions against formal .anchor dialect rules.",
      "Sub-millisecond (< 0.4ms) synchronous intercept runtime gate enforcing hard statutory constraints before LLM calls execute.",
      "Decision Audit Chain (DAC) generating SHA-256 Merkle-linked, Ed25519-signed immutable compliance records.",
      "Open-core architecture: local engine is 100% free and open-source; anchor-web provides enterprise SaaS governance.",
    ],
    whatItIs: [
      "An open-source CLI and Rust/Python SDK for AI governance.",
      "A static scanner that blocks compliance violations in CI/CD pipelines.",
      "A runtime guard enforcing legal and safety boundaries before execution.",
    ],
    whatItIsNot: [
      "A post-hoc monitoring dashboard (that is anchor-web).",
      "A model training framework.",
      "A cloud service (the engine runs completely local and air-gapped).",
    ],
    internalUsage:
      "Used as the formal verification gate in AnchorGrid-Hub weight merges, and as the audit engine for QuantForge-AI execution boundaries.",
  },
  {
    id: "anchorgrid",
    name: "AnchorGrid-Hub",
    category: "Federated Model Marketplace",
    badge: "P2P Intelligence Network",
    tagline:
      "BitTorrent-style decentralized model distribution with federated fine-tuning.",
    status: "Active Development",
    repoUrl: "https://github.com/AnimusLab/AnchorGrid-hub",
    originStory:
      "Centralized AI hosting requires organizations to transmit sensitive proprietary data to external cloud providers. AnchorGrid-Hub was built to enable decentralized, federated intelligence without data leakage: clients download base models via P2P, fine-tune lightweight LoRA adapters locally on private data, and optionally submit adapter weights to improve the collective hive mind.",
    technicalCore: [
      "High-efficiency P2P distribution network for base model weights and modular LoRA adapters.",
      "Standardized local training pipeline (Mistral-7B 4-bit, Rank 16 LoRA) producing ~50MB portable adapters.",
      "Proof-of-Loss automated evaluation benchmark testing submissions against curated multi-domain datasets.",
      "Weekly automated merge schedule (CalVer YYYY.WW) updating global collective intelligence checkpoints.",
    ],
    whatItIs: [
      "A P2P distribution layer for open model weights.",
      "A contribution and merge-request protocol for federated fine-tuning.",
      "A zero-data-leakage architecture where training data never leaves client premises.",
    ],
    whatItIsNot: [
      "A centralized cloud training cluster.",
      "A proprietary model lock-in platform.",
      "Architecturally dependent on Anchor (Anchor is used by AnimusLab as the validation step, not hardwired into the P2P protocol).",
    ],
    internalUsage:
      "Distributes QuantForge-AI models and accepts domain-specific financial fine-tuning adapters from quantitative research teams.",
  },
  {
    id: "quantforge",
    name: "QuantForge",
    category: "Financial AI & Developer Terminal",
    badge: "Financial Ecosystem",
    tagline:
      "Developer-first TUI financial workstation coupled with quantitative reasoning AI.",
    status: "Active Development",
    repoUrl: "https://github.com/AnimusLab",
    originStory:
      "Traditional financial analytics terminals (e.g., Bloomberg Terminal) are multi-thousand-dollar, proprietary GUI-locked silos that cannot be programmatically driven by AI agents or modern developer scripts. QuantForge was engineered to deliver a terminal-native, keyboard-driven, scriptable workstation that works symbiotically with financial AI agents.",
    technicalCore: [
      "QuantForge Terminal: High-performance TUI (Terminal User Interface) workstation built for quantitative researchers and developers.",
      "QuantForge-AI: Specialized financial reasoning agent fine-tuned on SEC EDGAR filings, central bank disclosures, and market microstructure.",
      "Bi-directional Tooling: QuantForge Terminal exposes live connectors (SEC, FRED, MarketWatch) to QuantForge-AI as tool calls, while the terminal surfaces AI reasoning natively.",
    ],
    whatItIs: [
      "A scriptable, composable developer alternative to legacy financial workstations.",
      "A domain-expert financial AI agent.",
      "A modular workstation operable by humans, scripts, or autonomous agents.",
    ],
    whatItIsNot: [
      "A closed-source proprietary data silo.",
      "A direct order routing broker (analytics and reasoning layer only).",
      "Dependent on Anchor or AnchorGrid to operate.",
    ],
    internalUsage:
      "QuantForge-AI runs inside AnchorGrid as a distributed intelligence adapter, and runs subject to Anchor statutory governance in live execution.",
  },
  {
    id: "shadow_watch",
    name: "Shadow_Watch",
    category: "Continuous Behavioral Security",
    badge: "Zero-Friction Identity",
    tagline:
      "Frictionless multi-signal behavioral anomaly detection replacing repetitive 2FA.",
    status: "Standalone Python Library",
    repoUrl: "https://github.com/AnimusLab/Shadow_Watch",
    originStory:
      "Traditional multi-factor authentication (TOTP codes, SMS OTPs, repetitive hardware prompts) introduces high operational friction in developer and quantitative trading workflows. Shadow_Watch was created to establish frictionless, continuous behavioral security: silently scoring interaction continuity and issuing step-up challenges only when anomaly thresholds are breached.",
    technicalCore: [
      "Continuous Ensemble Scoring: IP/Location (30%), Device Fingerprint (25%), Behavioral Interaction (20%), Time Heatmap (15%), API Jitter/Regularity (10%).",
      "Localized Behavioral Anomaly Scorer: Computes Laplace-smoothed Kullback-Leibler (KL) divergence on action-type distributions, velocity z-scores, and entity novelty rates.",
      "Jaccard Entity Fingerprinting: Analyzes symbol and asset access continuity to immediately flag account takeover (ATO) or scraping attempts.",
      "Dynamic Enforcement: Trust score >= 0.80 permits silent access; < 0.40 triggers hard block or MFA challenge.",
    ],
    whatItIs: [
      "A continuous behavioral trust engine for APIs and user sessions.",
      "A silent security layer that eliminates repetitive 2FA prompts.",
      "A localized per-user statistical baseline model.",
    ],
    whatItIsNot: [
      "A replacement for enterprise SSO or password vaults.",
      "A centralized tracking service (models and embeddings live in your database).",
      "Dependent on any other AnimusLab product.",
    ],
    internalUsage:
      "Protects anchor-web session portals and secures AnchorGrid-Hub trading and model contribution API routes.",
  },
  {
    id: "forge",
    name: "FORGE",
    category: "File-Oriented Storage Engine",
    badge: "Cloud Storage -> DB",
    tagline:
      "Turns arbitrary cloud file storage (Google Drive, R2, S3) into an authenticated database.",
    status: "Rust Core Engine",
    repoUrl: "https://github.com/AnimusLab/FORGE",
    originStory:
      "Prototyping modern applications typically incurs the overhead and recurring cost of provisioning dedicated cloud database instances (PostgreSQL, Supabase, Neon). FORGE was engineered to turn existing, unmetered cloud file storage into an authenticated, queryable relational/document database using custom binary storage specs.",
    technicalCore: [
      "Custom .forge Binary Specification: 64-byte structured header (FORGE001 magic bytes, schema hash, row counts), schema definition block, indexing offset tables, and binary-encoded record blocks.",
      "High-Performance Rust Engine: Async runtime built with Axum, Tokio, and Hyper.",
      "Write-Ahead Logging (WAL): Crash-resilient write pipeline with idempotency guarantees.",
      "Universal Storage Adapter: Persists .forge binary files to Google Drive, Cloudflare R2, AWS S3, or generic HTTP storage via REST endpoints (/v1/data/:collection).",
    ],
    whatItIs: [
      "A database engine for developers who already pay for cloud storage.",
      "A lightweight, zero-maintenance persistence layer for prototypes and edge tools.",
      "A clean REST-accessible database with API-key authentication.",
    ],
    whatItIsNot: [
      "A multi-terabyte high-concurrency transactional OLTP replacement for PostgreSQL.",
      "A proprietary locked-in cloud service.",
      "Dependent on any other AnimusLab product.",
    ],
    internalUsage:
      "Used across AnimusLab internal tooling and prototyping pipelines for zero-cost authenticated state storage.",
  },
];

const DOGFOODING_MATRIX = [
  {
    host: "AnchorGrid-Hub",
    tool: "Anchor Engine",
    purpose:
      "Validates incoming LoRA weight merge requests against statutory rules and performance bounds before merging.",
    independent:
      "Yes — Hub can merge weights using standard loss checks without Anchor.",
  },
  {
    host: "AnchorGrid-Hub",
    tool: "Shadow_Watch",
    purpose:
      "Protects API endpoints and model submission routes with continuous behavioral trust scoring.",
    independent:
      "Yes — Hub functions with standard API key / bearer token auth.",
  },
  {
    host: "QuantForge Terminal",
    tool: "QuantForge-AI",
    purpose:
      "Embeds quantitative reasoning and natural language financial analysis into the TUI.",
    independent:
      "Yes — Terminal operates as a standalone scriptable financial workstation.",
  },
  {
    host: "QuantForge-AI",
    tool: "QuantForge Terminal",
    purpose:
      "Uses the terminal's financial connectors (SEC, FRED, MarketWatch) as live execution tools.",
    independent:
      "Yes — AI agent can connect to external Python or HTTP data feeds.",
  },
  {
    host: "anchor-web",
    tool: "Shadow_Watch",
    purpose:
      "Provides zero-friction continuous session security across compliance and auditor portals.",
    independent: "Yes — anchor-web operates with standard TOTP clearance tokens.",
  },
  {
    host: "AnimusLab Tooling",
    tool: "FORGE",
    purpose:
      "Provides rapid zero-cost persistent state storage during active prototyping sprints.",
    independent: "Yes — Systems can connect directly to PostgreSQL, SQLite, or Redis.",
  },
];

const AUDIT_GUIDANCE = [
  {
    index: "1. Governance audit",
    body: (
      <>
        Inspect <strong className="text-bone">Anchor Core &amp; anchor-web</strong>{" "}
        for statutory AST compilation, zero-copy Rust runtime hooks, and Decision
        Audit Chain cryptographic proofs.
      </>
    ),
  },
  {
    index: "2. Security audit",
    body: (
      <>
        Inspect <strong className="text-bone">Shadow_Watch</strong> for continuous
        ensemble scoring, KL-divergence behavioral modeling, and Jaccard entity
        continuity.
      </>
    ),
  },
  {
    index: "3. Storage audit",
    body: (
      <>
        Inspect <strong className="text-bone">FORGE</strong> for .forge binary
        format parsing safety, in-memory query isolation, and Write-Ahead Logging
        integrity.
      </>
    ),
  },
];

export default function ArchitectureClient() {
  const [selectedProduct, setSelectedProduct] = useState<string>("anchor");
  const activeProduct =
    PRODUCTS.find((p) => p.id === selectedProduct) || PRODUCTS[0];

  return (
    <>
      <PageHero
        eyebrow="Studio architecture & system topology"
        title={
          <>
            A product studio, not a monolithic{" "}
            <em className="not-italic text-brass-200">platform</em>.
          </>
        }
        lead="AnimusLab builds focused, independent infrastructure engines. Every product is standalone, independently deployable, and solves a first-principles problem. They interoperate through clear contracts and dogfooding — not forced platform dependencies."
        meta={[
          { label: "Products", value: String(PRODUCTS.length) },
          { label: "Model", value: "Independent engines" },
          { label: "Coupling", value: "Optional contracts" },
        ]}
        actions={<ArrowLink href="/programs">Research programs</ArrowLink>}
      />

      <Section bordered>
        <SectionHead
          index="§ 01"
          eyebrow="Product topology"
          title="Select an engine to inspect."
          description="Each system carries its own repository, release cadence, and scope boundary. The matrix below records where one tool consumes another — and confirms none of those relationships is required."
        />

        <div className="mt-12 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
          {PRODUCTS.map((prod, idx) => {
            const isSelected = selectedProduct === prod.id;
            return (
              <button
                key={prod.id}
                onClick={() => setSelectedProduct(prod.id)}
                className={`flex flex-col justify-between gap-6 p-5 text-left transition-colors ${
                  isSelected ? "bg-ink-3" : "bg-ink hover:bg-ink-3/60"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[10px] tracking-[0.16em] text-brass-400">
                      0{idx + 1}
                    </span>
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        isSelected ? "bg-brass-400" : "bg-line-strong"
                      }`}
                      aria-hidden
                    />
                  </div>
                  <h3 className="mt-5 font-display text-lg leading-tight text-bone">
                    {prod.name}
                  </h3>
                  <p className="mt-1.5 font-mono text-[9.5px] uppercase leading-relaxed tracking-[0.1em] text-faint">
                    {prod.category}
                  </p>
                </div>
                <span
                  className={`font-mono text-[9.5px] uppercase tracking-[0.12em] ${
                    isSelected ? "text-brass-300" : "text-faint"
                  }`}
                >
                  {isSelected ? "Selected" : "Inspect →"}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active product */}
        <div className="mt-8 border border-line bg-ink-2/50">
          <div className="flex flex-col gap-6 border-b border-line p-7 md:flex-row md:items-start md:justify-between md:p-9">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <Badge tone="brass">{activeProduct.category}</Badge>
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-sage-300">
                  {activeProduct.status}
                </span>
              </div>
              <h2 className="display mt-5 text-3xl md:text-4xl">
                {activeProduct.name}
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-bone-dim/85">
                {activeProduct.tagline}
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <ButtonLink
                href={activeProduct.repoUrl}
                variant="secondary"
                external
              >
                GitHub repository
              </ButtonLink>
              {activeProduct.liveUrl && (
                <ButtonLink href={activeProduct.liveUrl}>
                  Product portal
                </ButtonLink>
              )}
            </div>
          </div>

          <div className="grid gap-10 p-7 md:p-9 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            <div className="space-y-9">
              <div>
                <Eyebrow line={false}>
                  Genesis narrative & technical motivation
                </Eyebrow>
                <p className="mt-3 border-l border-ochre-500/50 pl-5 text-sm leading-relaxed text-bone-dim/85">
                  {activeProduct.originStory}
                </p>
              </div>

              <div>
                <Eyebrow line={false}>Technical core mechanics</Eyebrow>
                <ol className="mt-4 border-t border-line">
                  {activeProduct.technicalCore.map((spec, idx) => (
                    <li
                      key={idx}
                      className="flex items-baseline gap-4 border-b border-line py-3.5"
                    >
                      <span className="font-mono text-[10px] text-brass-400">
                        [{idx + 1}]
                      </span>
                      <p className="text-[13px] leading-relaxed text-bone-dim">
                        {spec}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="space-y-9">
              <div>
                <Eyebrow line={false}>What it is</Eyebrow>
                <ul className="mt-4 space-y-2.5">
                  {activeProduct.whatItIs.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-baseline gap-3 text-[13px] leading-relaxed text-bone-dim"
                    >
                      <span className="font-mono text-[11px] text-sage-400">
                        ✓
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-line pt-6">
                <Eyebrow line={false}>What it is not — scope boundary</Eyebrow>
                <ul className="mt-4 space-y-2.5">
                  {activeProduct.whatItIsNot.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-baseline gap-3 text-[13px] leading-relaxed text-muted"
                    >
                      <span className="font-mono text-[11px] text-vermilion-400">
                        ✕
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-line pt-6">
                <Eyebrow line={false}>Dogfooding role</Eyebrow>
                <p className="mt-3 font-mono text-[12px] leading-relaxed text-muted">
                  {activeProduct.internalUsage}
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section bordered tone="raised">
        <SectionHead
          index="§ 02"
          eyebrow="Operational contracts"
          title="The dogfooding & independence matrix."
          description="Every integration across the studio is an optional consumer contract. Systems run standalone and do not require monolithic omnibus runtimes."
        />

        <div className="mt-12 overflow-x-auto border border-line scroll-fade-x">
          <table className="w-full min-w-[880px] border-collapse text-left">
            <thead>
              <tr className="border-b border-line bg-ink-3/40">
                {[
                  "Host system",
                  "Integrated tool",
                  "Nature of integration",
                  "Operational without tool?",
                ].map((label) => (
                  <th
                    key={label}
                    className="px-6 py-3.5 font-mono text-[9.5px] font-medium uppercase tracking-[0.16em] text-faint"
                  >
                    {label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {DOGFOODING_MATRIX.map((row, idx) => (
                <tr
                  key={idx}
                  className="border-b border-line/70 align-top last:border-b-0 hover:bg-bone/[0.02]"
                >
                  <td className="px-6 py-4 text-sm text-bone">{row.host}</td>
                  <td className="px-6 py-4 font-mono text-[11px] uppercase tracking-[0.06em] text-brass-300">
                    {row.tool}
                  </td>
                  <td className="max-w-md px-6 py-4 text-[13px] leading-relaxed text-muted">
                    {row.purpose}
                  </td>
                  <td className="px-6 py-4 text-[12.5px] leading-relaxed text-sage-300">
                    {row.independent}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section bordered>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,1fr)] lg:gap-20">
          <div>
            <Eyebrow index="§ 03">Institutional audit guidance</Eyebrow>
            <h2 className="display mt-6 text-[clamp(1.8rem,3vw,2.6rem)]">
              Guidance for institutional &amp; regulatory evaluators.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              If you are evaluating AnimusLab technologies for regulatory
              compliance or institutional deployment:
            </p>
            <div className="mt-6">
              <ArrowLink href="/constitution">
                Read the constitution
              </ArrowLink>
            </div>
          </div>

          <div className="grid gap-px border border-line bg-line sm:grid-cols-3">
            {AUDIT_GUIDANCE.map((item) => (
              <div key={item.index} className="bg-ink p-6">
                <p className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-brass-400">
                  {item.index}
                </p>
                <p className="mt-3 text-[13px] leading-relaxed text-muted">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>

        <p className="mt-8 border-t border-line pt-5 font-mono text-[10px] uppercase tracking-[0.14em] text-faint">
          Official specifications &amp; test suites are available in each
          respective repository.
        </p>
      </Section>
    </>
  );
}
