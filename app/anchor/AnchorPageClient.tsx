"use client";

import React, { useState } from "react";
import ReplayDemo from "../components/ReplayDemo";
import AnchorPlayground from "../components/AnchorPlayground";
import {
  ArrowLink,
  Badge,
  Eyebrow,
  Panel,
  SectionHead,
} from "../components/SiteUI";

const PILLARS = [
  {
    index: "01",
    title: "AST scanning",
    body: "Halts dynamic code injections, token overrides, and execution loops at the syntax parsing layer prior to context compilation.",
  },
  {
    index: "02",
    title: "WASM isolation",
    body: "Runs execution layers inside isolated virtual boundaries, imposing strict resource limits and network drift boundaries.",
  },
  {
    index: "03",
    title: "Sealed history",
    body: "Seals all execution failures inside tamper-evident Therapy Logs, providing cryptographic audit trails for compliance.",
  },
];

const TABS = [
  { key: "simulator" as const, label: "Policy simulator" },
  { key: "demo" as const, label: "Threat isolation replay" },
  { key: "cli" as const, label: "CLI quick start" },
];

export default function AnchorOverview() {
  const [activeSubTab, setActiveSubTab] = useState<
    "simulator" | "demo" | "cli"
  >("simulator");

  return (
    <div className="space-y-16">
      {/* Overview */}
      <section>
        <Eyebrow>Product overview</Eyebrow>
        <h1 className="display mt-6 max-w-4xl text-[clamp(2rem,3.4vw,3rem)]">
          Verifiable layer-1 agent containment.
        </h1>
        <p className="mt-6 max-w-3xl text-[1.0625rem] leading-[1.85] text-bone-dim">
          Anchor provides the layer-1 security protocol for autonomous systems.
          Unlike post-inference firewalls that predict if a response is safe,
          Anchor is a compiler-integrated execution boundary. It parses the
          Abstract Syntax Tree (AST) of imports, calls, and network packages,
          halting violations inside virtualized sandboxes before compilation.
        </p>

        <div className="mt-12 grid gap-px border border-line bg-line md:grid-cols-3">
          {PILLARS.map((pillar) => (
            <div key={pillar.index} className="bg-ink p-7">
              <span className="font-mono text-[10px] tracking-[0.16em] text-brass-400">
                {pillar.index}
              </span>
              <h3 className="mt-5 font-display text-xl leading-snug text-bone">
                {pillar.title}
              </h3>
              <p className="mt-3 text-[13px] leading-relaxed text-muted">
                {pillar.body}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <ArrowLink href="/anchor/architecture">Architecture</ArrowLink>
          <ArrowLink href="/anchor/whitepaper">Whitepaper</ArrowLink>
          <ArrowLink href="/anchor/manifesto">Manifesto</ArrowLink>
          <ArrowLink href="/anchor/research">Research</ArrowLink>
        </div>
      </section>

      {/* Interactive */}
      <section className="border-t border-line pt-12">
        <SectionHead
          index="§ 02"
          eyebrow="Interactive"
          title="Test the boundary yourself."
          aside={<Badge tone="sage">Live</Badge>}
        />

        <div className="mt-10 flex flex-wrap gap-2 border-b border-line pb-4">
          {TABS.map((tab) => {
            const active = activeSubTab === tab.key;
            return (
              <button
                key={tab.key}
                onClick={() => setActiveSubTab(tab.key)}
                className={`border px-3.5 py-2 font-mono text-[9.5px] uppercase tracking-[0.1em] transition-colors ${
                  active
                    ? "border-brass-500/60 bg-brass-500/[0.08] text-brass-200"
                    : "border-line text-muted hover:border-line-strong hover:text-bone"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {activeSubTab === "simulator" && (
          <div className="mt-8 animate-fadeIn">
            <AnchorPlayground />
          </div>
        )}

        {activeSubTab === "demo" && (
          <div className="mt-8 animate-fadeIn">
            <p className="mb-6 max-w-3xl text-sm leading-relaxed text-muted">
              Watch a simulated prompt-injection and dynamic memory bypass attack
              get parsed, isolated, and cryptographic ledger indices sealed under
              the deterministic control layer.
            </p>
            <Panel className="overflow-hidden p-4 md:p-7">
              <ReplayDemo />
            </Panel>
          </div>
        )}

        {activeSubTab === "cli" && (
          <div className="mt-8 grid gap-8 animate-fadeIn lg:grid-cols-2">
            <div>
              <Eyebrow line={false}>CLI installation</Eyebrow>
              <pre className="mt-3 overflow-x-auto border border-line bg-[#050603] p-4 font-mono text-[12px] text-bone-dim">
                pip install anchor-audit
              </pre>

              <div className="mt-8">
                <Eyebrow line={false}>Simple code integration</Eyebrow>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Wrap your agent processes or dynamic API handlers with the
                  Anchor guard interceptor:
                </p>
                <pre className="mt-3 overflow-x-auto border border-line bg-[#050603] p-4 font-mono text-[11.5px] leading-relaxed text-brass-200">
                  {`from anchor import AnchorGuard

# Load the SHA-256 sealed constitution
guard = AnchorGuard(constitution="constitution.anchor")

# Intercept and run securely
with guard.isolate(namespace="user-workspace") as env:
    env.execute("agent_payload.py")`}
                </pre>
              </div>
            </div>

            <div className="border border-line bg-ink-2/40 p-7">
              <Eyebrow line={false}>What the guard does</Eyebrow>
              <ol className="mt-5 border-t border-line">
                {[
                  "Parses the AST of the payload before execution.",
                  "Resolves each requested capability against the sealed constitution.",
                  "Runs compliant execution inside the WASM isolation ring.",
                  "Seals the verdict and any violation into the audit chain.",
                ].map((step, i) => (
                  <li
                    key={step}
                    className="grid gap-3 border-b border-line py-3.5 md:grid-cols-[2rem_minmax(0,1fr)]"
                  >
                    <span className="font-mono text-[10px] text-brass-400">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[13px] leading-relaxed text-bone-dim">
                      {step}
                    </span>
                  </li>
                ))}
              </ol>
              <div className="mt-6">
                <ArrowLink href="/anchor/architecture">
                  Full architecture
                </ArrowLink>
              </div>
            </div>
          </div>
        )}
      </section>

      <section className="border-t border-line pt-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="label text-brass-400">Next</p>
            <p className="mt-2 font-display text-2xl text-bone">
              Read the design rationale.
            </p>
          </div>
          <div className="flex flex-wrap gap-x-8 gap-y-3">
            <ArrowLink href="/anchor/manifesto">Manifesto</ArrowLink>
            <ArrowLink href="/anchor/whitepaper">Whitepaper</ArrowLink>
            <ArrowLink href="/anchor/roadmap">Roadmap</ArrowLink>
          </div>
        </div>
      </section>
    </div>
  );
}
