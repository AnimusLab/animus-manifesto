'use client';

import React from 'react';

function Figure({
  index,
  title,
  children,
}: {
  index: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <figure className="my-10 border border-line bg-ink-2/40 p-5 md:p-7">
      <figcaption className="mb-5 flex flex-wrap items-center gap-3">
        <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-brass-400">
          Figure {index}
        </span>
        <span aria-hidden className="h-3 w-px bg-line-strong" />
        <span className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">
          {title}
        </span>
      </figcaption>
      {children}
    </figure>
  );
}

function PanelHead({ dot, children }: { dot: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2.5 border-b border-line pb-3">
      <span className={`h-1.5 w-1.5 rounded-full ${dot}`} />
      <h5 className="font-mono text-[9.5px] font-medium uppercase tracking-[0.12em] text-bone">
        {children}
      </h5>
    </div>
  );
}

// ── 1. ARCHITECTURE DIAGRAM ───────────────────────────────────────────
export function ArchitectureDiagram() {
  return (
    <Figure index="1.0" title="Decoupled core & mesh topology">
      <div className="no-scrollbar w-full overflow-x-auto">
        <div className="grid grid-cols-1 items-stretch gap-px border border-line bg-line lg:grid-cols-2">
          {/* Package column */}
          <div className="space-y-4 bg-ink p-5 md:p-6">
            <PanelHead dot="bg-brass-400">anchor · PyPI engine</PanelHead>

            <div className="space-y-3">
              <div className="border border-line bg-ink-2/60 p-3.5">
                <p className="font-mono text-[10.5px] font-medium text-bone">Layer 1 · Static compliance engine</p>
                <p className="mt-1.5 text-[11.5px] leading-relaxed text-muted">Parses Abstract Syntax Trees (AST) using Tree-sitter before compilation.</p>
              </div>
              <div className="border border-line bg-ink-2/60 p-3.5">
                <p className="font-mono text-[10.5px] font-medium text-bone">Layer 2 · Runtime interceptor</p>
                <p className="mt-1.5 text-[11.5px] leading-relaxed text-muted">Hooks live AI inference calls, output patterns, and network syscalls.</p>
              </div>
              <div className="border border-line bg-ink-2/60 p-3.5">
                <p className="font-mono text-[10.5px] font-medium text-bone">Layer 3 · Diamond Cage WASM sandbox</p>
                <p className="mt-1.5 text-[11.5px] leading-relaxed text-muted">Runs generated agent code inside isolated WasmEdge containers.</p>
              </div>
            </div>
          </div>

          {/* Mesh column */}
          <div className="space-y-4 bg-ink p-5 md:p-6">
            <PanelHead dot="bg-sage-400">anchor-web · Sovereign mesh</PanelHead>

            <div className="space-y-3">
              <div className="border border-line bg-ink-2/60 p-3.5">
                <p className="font-mono text-[10.5px] font-medium text-bone">Spoke node · Local perimeter</p>
                <p className="mt-1.5 text-[11.5px] leading-relaxed text-muted">Stores full telemetry payloads on-premise in encrypted SQLite databases.</p>
              </div>
              <div className="border border-line bg-ink-2/60 p-3.5">
                <p className="font-mono text-[10.5px] font-medium text-bone">Hub node · Sovereign cloud</p>
                <p className="mt-1.5 text-[11.5px] leading-relaxed text-muted">Maintains the central ledger, receiving metadata-only hashes via WebSockets.</p>
              </div>
              <div className="border border-line bg-ink-2/60 p-3.5">
                <p className="font-mono text-[10.5px] font-medium text-bone">Frontend portals · React</p>
                <p className="mt-1.5 text-[11.5px] leading-relaxed text-muted">Dedicated interfaces for Enterprise Dashboards and Regulatory Oversight.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Relational flow summary */}
      <div className="mt-4 space-y-1.5 border border-line bg-ink p-4 font-mono text-[10.5px] leading-relaxed text-muted">
        <p><span className="text-brass-300">Layer 1 &amp; 2</span> ──► Scan AST and intercept runtime inputs/outputs against the Constitution.</p>
        <p><span className="text-brass-300">Layer 2 interceptor</span> ──► Writes HMAC-signed logs to <span className="text-sage-300">Spoke Node</span>.</p>
        <p><span className="text-sage-300">Spoke Node</span> ──► Pushes lightweight hashes (200-byte metadata) to <span className="text-sage-300">Hub Node</span> via WebSocket.</p>
      </div>
    </Figure>
  );
}

// ── 2. SOVEREIGN RELAY DIAGRAM ─────────────────────────────────────────
export function SovereignRelayDiagram() {
  const steps = [
    {
      title: "Local ingest & encryption",
      actor: "Anchor SDK ──► Spoke Node",
      desc: "The SDK intercepts inference and writes full payloads locally into SQLite (anchor.db) within the enterprise perimeter."
    },
    {
      title: "WebSocket metadata sync",
      actor: "Spoke Node ──► Hub Node (Cloud)",
      desc: "Spoke pushes a 200-byte AUDIT_HEADER (chain_hash, compliance status) over secure WebSocket. No raw code or logs cross the boundary."
    },
    {
      title: "Forensic pull request",
      actor: "Auditor ──► Hub Node ──► Spoke Node",
      desc: "Under regulatory review, an authorized auditor requests details. The Hub sends an encrypted request to the Spoke."
    },
    {
      title: "Encrypted response",
      actor: "Spoke Node ──► Hub Node ──► Auditor",
      desc: "The Spoke decrypts local SQLite record, encrypts it with AES-256-GCM, and relays it to the auditor portal."
    }
  ];

  return (
    <Figure index="2.0" title="Sovereign relay telemetry flow">
      <div className="space-y-px border border-line bg-line">
        {steps.map((step, idx) => (
          <div key={idx} className="flex items-start gap-4 bg-ink p-4">
            <div className="flex h-7 w-7 shrink-0 items-center justify-center border border-line-strong font-mono text-[10px] text-brass-400">
              {String(idx + 1).padStart(2, '0')}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                <span className="font-mono text-[10.5px] font-medium text-bone">{step.title}</span>
                <span className="font-mono text-[9px] uppercase tracking-[0.08em] text-faint">({step.actor})</span>
              </div>
              <p className="mt-1.5 text-[11.5px] leading-relaxed text-muted">{step.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </Figure>
  );
}

// ── 3. DIAMOND CAGE DIAGRAM ────────────────────────────────────────────
export function DiamondCageDiagram() {
  return (
    <Figure index="3.0" title="Diamond Cage sandbox & verification flow">
      <div className="no-scrollbar w-full overflow-x-auto">
        <div className="grid grid-cols-1 gap-px border border-line bg-line md:grid-cols-3">
          {/* Sandbox column */}
          <div className="space-y-3 bg-ink p-5">
            <h6 className="border-b border-line pb-2 font-mono text-[9.5px] font-medium uppercase tracking-[0.12em] text-brass-300">Sandbox limits</h6>
            <ul className="space-y-2 font-mono text-[10.5px] leading-relaxed text-muted">
              <li>· <strong className="text-bone">Filesystem:</strong> Virtual mount (/app)</li>
              <li>· <strong className="text-bone">Network:</strong> Blocked socket outputs</li>
              <li>· <strong className="text-bone">Environment:</strong> Stripped env tokens</li>
              <li>· <strong className="text-bone">Gas:</strong> Strict instruction limits</li>
            </ul>
          </div>

          {/* Verification column */}
          <div className="space-y-3 bg-ink p-5">
            <h6 className="border-b border-line pb-2 font-mono text-[9.5px] font-medium uppercase tracking-[0.12em] text-brass-300">Differential verify</h6>
            <ul className="space-y-2 font-mono text-[10.5px] leading-relaxed text-muted">
              <li>· Runs original script (Snapshot A)</li>
              <li>· Runs patched script (Snapshot B)</li>
              <li>· Compares: stdout, stderr diff, exit code, and execution time</li>
            </ul>
          </div>

          {/* Verdicts column */}
          <div className="space-y-3 bg-ink p-5">
            <h6 className="border-b border-line pb-2 font-mono text-[9.5px] font-medium uppercase tracking-[0.12em] text-brass-300">Verdicts</h6>
            <div className="space-y-2 font-mono text-[9px]">
              <div className="border border-sage-500/30 bg-sage-500/[0.06] p-1.5 text-center uppercase tracking-[0.06em] text-sage-300">
                Proved safe
              </div>
              <div className="border border-ochre-500/30 bg-ochre-500/[0.06] p-1.5 text-center uppercase tracking-[0.06em] text-ochre-300">
                Behavior changed
              </div>
              <div className="border border-vermilion-500/30 bg-vermilion-500/[0.06] p-1.5 text-center uppercase tracking-[0.06em] text-vermilion-300">
                Malicious hallucination
              </div>
            </div>
          </div>
        </div>
      </div>
    </Figure>
  );
}

// ── 4. DECISION AUDIT CHAIN DIAGRAM ────────────────────────────────────
export function DecisionAuditChainDiagram() {
  return (
    <Figure index="4.0" title="Cryptographic hash chaining mechanism">
      <div className="no-scrollbar w-full overflow-x-auto py-2">
        <div className="flex flex-col items-center justify-between gap-5 font-mono text-[11px] md:flex-row">
          {/* Block n-1 */}
          <div className="w-full space-y-2 border border-line bg-ink p-4 md:w-64">
            <p className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">AuditEntry (n-1)</p>
            <div className="space-y-1 text-[10.5px] text-muted">
              <p>ID: <span className="text-bone">ae-0982</span></p>
              <p className="truncate">Hash: <span className="text-brass-300">0x8f2c...31a</span></p>
            </div>
          </div>

          {/* SHA-256 link */}
          <div className="flex flex-col items-center">
            <span className="text-[9px] uppercase tracking-[0.1em] text-faint">SHA-256</span>
            <span className="text-sm text-brass-500">──►</span>
          </div>

          {/* Block n */}
          <div className="w-full space-y-2 border border-brass-500/30 bg-brass-500/[0.04] p-4 md:w-72">
            <p className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-brass-300">AuditEntry (n)</p>
            <div className="space-y-1 text-[10.5px] text-muted">
              <p>ID: <span className="text-bone">ae-0983</span></p>
              <p className="truncate">Prev Hash: <span className="text-brass-300">0x8f2c...31a</span></p>
              <p className="truncate">Findings Hash: <span className="text-sage-300">e(n).findings_hash</span></p>
              <p className="mt-1 truncate border-t border-line pt-1.5">Chain Hash: <span className="font-medium text-bone">0x7a3d...f92</span></p>
            </div>
          </div>

          {/* Sync */}
          <div className="flex flex-col items-center">
            <span className="text-[9px] uppercase tracking-[0.1em] text-faint">Sync</span>
            <span className="text-sm text-sage-500">──►</span>
          </div>

          {/* Hub ledger */}
          <div className="w-full space-y-2 border border-line bg-ink p-4 md:w-56">
            <p className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-sage-300">Hub ledger (metadata)</p>
            <div className="space-y-1 text-[10px] text-faint">
              <p>Relayed: <span className="text-bone-dim">Hash only</span></p>
              <p>Signature: <span className="text-bone-dim">HMAC-SHA256</span></p>
            </div>
          </div>
        </div>
      </div>
    </Figure>
  );
}
