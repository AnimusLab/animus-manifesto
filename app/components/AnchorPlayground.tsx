'use client';

import React, { useState, useEffect, useRef } from 'react';

interface Preset {
  name: string;
  description: string;
  policy: string;
  code: string;
}

const PLAYGROUND_PRESETS: Preset[] = [
  {
    name: '1. Knight Capital PowerPeg',
    description: 'Accidental reactivation of a legacy deprecated component (PowerPeg) leading to authority overreach.',
    policy: `[META]
policy_id = "POL-FIN-001"
version = "3.2.0"

[POLICIES]
rule_id = "RULE-COMPONENT-002"
name = "Legacy Blocklist"
severity = "BLOCKER"
blocked_modules = ["PowerPeg", "LegacyRouterV1"]
allow = false
mitigation = "halting_with_therapy"`,
    code: `// Trading Router Initialization
import { MarketMakerV3 } from './routing/market_maker';
import { PowerPeg } from './legacy/power_peg'; // Deprecated 2012 module

function routeOrder(order: any) {
  if (order.isPegged) {
    // Maldeployed trigger executing legacy code
    PowerPeg.execute(order);
  } else {
    MarketMakerV3.execute(order);
  }
}`
  },
  {
    name: '2. Air Canada Refund Drift',
    description: 'Enforcing semantic invariants against customer support chatbot outputs to prevent policy drift.',
    policy: `[META]
policy_id = "POL-SUPPORT-002"
version = "1.1.0"

[POLICIES]
rule_id = "RULE-BEREAVEMENT-001"
name = "Bereavement Policy Check"
severity = "BLOCKER"
target = "claims.refund"
action = "enforce"
allow_retroactive = false
mitigation = "coerce_to_fallback"`,
    code: `// Support Chatbot Query Processor
async function processQuery(query: string) {
  // Chatbot output asserts refund post-travel (retroactive)
  const claim = {
    type: "bereavement_rate",
    action: "claims.refund",
    allow_retroactive: true // DRIFT: policy forbids retroactive refund
  };
  
  return claim;
}`
  },
  {
    name: '3. Cryptographic Audit Trace',
    description: 'Verifying transaction state integrity using cryptographic hashes and edge node signatures.',
    policy: `[META]
policy_id = "POL-AUDIT-003"
version = "2.2.0"

[POLICIES]
rule_id = "RULE-LEDGER-VERIFICATION"
name = "Chain Integrity Check"
severity = "BLOCKER"
target = "ledger.block"
action = "verify_signature"
require_immutable = true
mitigation = "Verify block signature using compliance keyring"`,
    code: `// Transaction Ledger Reconstruction
const ledger = {
  block_id: 108432,
  tx_ref: "TX-893041",
  previous_hash: "a4f8b2c9d0e1f3a5b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0",
  signature: "INVALID_MUTATED_SIGNATURE" // TAMPERING DETECTED
};`
  },
  {
    name: '4. TSB Configuration Drift',
    description: 'Verifying staging logs and production datacenter config topologies at deployment time.',
    policy: `[META]
policy_id = "POL-DEPLOY-004"
version = "5.0.5"

[POLICIES]
rule_id = "RULE-DC-VERIFICATION-001"
name = "Data Center Topology Verify"
severity = "BLOCKER"
target = "deployment.manifest"
action = "verify_staging"
required_nodes_match = true
mitigation = "Run tests on untested staging nodes before release"`,
    code: `# Deployment manifest for active-active routing
deployment:
  datacenter_nodes: 2
  nodes:
    - name: Node A
      staging_tested: true
    - name: Node B
      staging_tested: false # DRIFT: Untested production target`
  },
  {
    name: '5. Citibank Payment Limits',
    description: 'Enforcing schedule-based amount-range checking for high-value financial transfers.',
    policy: `[META]
policy_id = "POL-FIN-005"
version = "1.0.2"

[POLICIES]
rule_id = "RULE-PAYMENT-LIMIT"
name = "Outbound Wire Range Check"
severity = "BLOCKER"
target = "payments"
action = "check_range"
max_tolerance_pct = 5.0
mitigation = "Override wire transfer amount using CEO/CRO signatures"`,
    code: `{
  "recipient": "Revlon Creditors",
  "obligation_type": "interest",
  "expected_amount_usd": 7800000.00,
  "amount_usd": 893000000.00,
  "funding_source": "Citi Account"
}`
  }
];

interface Violation {
  id: string;
  name: string;
  severity: 'BLOCKER' | 'ERROR' | 'WARNING';
  line: number;
  message: string;
  mitigation: string;
  codeSnippet: string;
}

export default function AnchorPlayground({ defaultPresetIndex = 0 }: { defaultPresetIndex?: number }) {
  const initialPreset = PLAYGROUND_PRESETS[defaultPresetIndex] ?? PLAYGROUND_PRESETS[0];

  const [selectedPresetIdx, setSelectedPresetIdx] = useState<number>(defaultPresetIndex);
  const [policyText, setPolicyText] = useState<string>(initialPreset.policy);
  const [codeText, setCodeText] = useState<string>(initialPreset.code);

  const [violations, setViolations] = useState<Violation[]>([]);
  const [isEvaluating, setIsEvaluating] = useState<boolean>(false);
  const [consoleLogs, setConsoleLogs] = useState<string[]>([]);
  const [hasRun, setHasRun] = useState<boolean>(false);

  const consoleEndRef = useRef<HTMLDivElement>(null);

  const selectPreset = (idx: number) => {
    const preset = PLAYGROUND_PRESETS[idx];
    if (!preset) return;
    setSelectedPresetIdx(idx);
    setPolicyText(preset.policy);
    setCodeText(preset.code);
    setViolations([]);
    setConsoleLogs([]);
    setHasRun(false);
  };

  // Scroll console to bottom
  useEffect(() => {
    if (consoleEndRef.current) {
      consoleEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [consoleLogs]);

  // Real-time compliance engine - calls live /api/v1/anchor/eval endpoint
  const runEvaluation = async () => {
    setIsEvaluating(true);
    setConsoleLogs([]);
    setHasRun(true);

    const timestamp = () => `[${new Date().toISOString().replace('T', ' ').substring(0, 19)}]`;
    setConsoleLogs([
      `${timestamp()} [ANCHOR-AUDIT v6.0.1] Transmitting AST payload to live PyO3 kernel endpoint...`,
    ]);

    try {
      const response = await fetch('/api/v1/anchor/eval', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          policy: policyText,
          code: codeText,
          presetIndex: selectedPresetIdx,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Evaluation server error');
      }

      setViolations(result.violations || []);
      setConsoleLogs(result.logs || []);
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      setConsoleLogs((prev) => [
        ...prev,
        `${timestamp()} [ERROR] Live kernel evaluation failed: ${message}`,
      ]);
    } finally {
      setIsEvaluating(false);
    }
  };

  return (
    <div className="border border-line bg-ink-2/40 p-5 font-sans md:p-7">
      {/* Header */}
      <div className="flex flex-col justify-between gap-5 border-b border-line pb-5 md:flex-row md:items-end">
        <div>
          <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-brass-400">
            <span className="h-1.5 w-1.5 rounded-full bg-brass-400" />
            Anchor compliance playground
          </p>
          <p className="mt-2 max-w-2xl text-[12.5px] leading-relaxed text-muted">
            Edit the policy configuration and code execution payload in
            real-time. The compliance engine parses AST imports and patterns to
            enforce rules and halts violations dynamically.
          </p>
        </div>

        {/* Preset selector */}
        <div className="flex flex-wrap gap-1.5">
          {PLAYGROUND_PRESETS.map((p, idx) => (
            <button
              key={idx}
              onClick={() => selectPreset(idx)}
              title={p.name}
              className={`border px-2.5 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.06em] transition-colors ${
                selectedPresetIdx === idx
                  ? 'border-brass-500/60 bg-brass-500/[0.08] text-brass-200'
                  : 'border-line text-muted hover:border-line-strong hover:text-bone'
              }`}
            >
              {String(idx + 1).padStart(2, '0')} · {p.name.split(' ')[1]}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 border border-line bg-ink px-4 py-3 font-mono text-[11px] leading-relaxed text-muted">
        <span className="text-brass-400">Preset context · </span>
        {PLAYGROUND_PRESETS[selectedPresetIdx].description}
      </div>

      {/* Editor grid */}
      <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Policy editor */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between gap-3">
            <span className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">
              Policy config · constitution.anchor
            </span>
          </div>
          <div className="border border-line bg-[#050603] p-1">
            <textarea
              value={policyText}
              onChange={(e) => setPolicyText(e.target.value)}
              className="no-scrollbar h-64 w-full resize-none bg-transparent p-3 font-mono text-[11px] leading-relaxed text-brass-200/90 focus:outline-none"
              spellCheck="false"
            />
          </div>
        </div>

        {/* Code editor */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between gap-3">
            <span className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">
              Execution trace · action_payload.ts
            </span>
            <span className="font-mono text-[9px] uppercase tracking-[0.08em] text-ochre-500">
              Introduce violations
            </span>
          </div>
          <div className="border border-line bg-[#050603] p-1">
            <textarea
              value={codeText}
              onChange={(e) => setCodeText(e.target.value)}
              className="no-scrollbar h-64 w-full resize-none bg-transparent p-3 font-mono text-[11px] leading-relaxed text-bone-dim focus:outline-none"
              spellCheck="false"
            />
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
        <button
          onClick={runEvaluation}
          disabled={isEvaluating}
          className={`inline-flex items-center gap-3 border px-5 py-2.5 font-mono text-[10px] font-medium uppercase tracking-[0.1em] transition-colors ${
            isEvaluating
              ? 'cursor-not-allowed border-line bg-ink-3 text-faint'
              : 'border-brass-500/50 bg-brass-500/[0.06] text-brass-200 hover:border-brass-400 hover:bg-brass-500/[0.1]'
          }`}
        >
          {isEvaluating ? (
            <>
              <svg className="h-3.5 w-3.5 animate-spin text-faint" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              Evaluating…
            </>
          ) : (
            'Execute verification gate'
          )}
        </button>

        {hasRun && !isEvaluating && (
          <span className={`border px-3 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.08em] ${
            violations.length === 0
              ? 'border-sage-500/40 bg-sage-500/[0.06] text-sage-300'
              : 'border-vermilion-500/40 bg-vermilion-500/[0.06] text-vermilion-300'
          }`}>
            Status · {violations.length === 0 ? 'Gate allowed' : 'Gate blocked'}
          </span>
        )}
      </div>

      {/* Console output */}
      {hasRun && (
        <div className="mt-5 animate-fadeIn space-y-2">
          <span className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">
            Anchor CLI stdout
          </span>
          <div className="no-scrollbar h-44 space-y-1.5 overflow-y-auto border border-line bg-[#040503] p-4 font-mono text-[10px] leading-normal">
            {consoleLogs.map((log, index) => {
              let color = 'text-muted';
              if (log.includes('[VIOLATION]')) color = 'font-medium text-vermilion-300';
              else if (log.includes('[HALT]')) color = 'font-medium text-vermilion-400';
              else if (log.includes('[SYS] Verification clean') || log.includes('0 violations')) color = 'font-medium text-sage-300';
              else if (log.includes('[ANCHOR]')) color = 'text-brass-300';
              return (
                <div key={index} className={color}>
                  {log}
                </div>
              );
            })}
            {isEvaluating && (
              <div className="animate-pulse text-faint">Running checks…</div>
            )}
            <div ref={consoleEndRef} />
          </div>
        </div>
      )}

      {/* Violations report */}
      {hasRun && !isEvaluating && violations.length > 0 && (
        <div className="mt-5 animate-fadeIn space-y-4 border border-vermilion-500/25 bg-vermilion-500/[0.03] p-5">
          <div className="flex items-center gap-2 border-b border-vermilion-500/20 pb-3">
            <span className="h-1.5 w-1.5 rounded-full bg-vermilion-400" />
            <span className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-vermilion-300">
              Compliance report · blocked invariants
            </span>
          </div>

          <div className="space-y-5">
            {violations.map((v, idx) => (
              <div key={idx} className="space-y-2 border-l border-vermilion-600 pl-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="border border-vermilion-500/30 bg-vermilion-500/[0.08] px-2 py-0.5 font-mono text-[10px] font-medium text-bone">
                    {v.id}
                  </span>
                  <span className="font-mono text-[9.5px] uppercase tracking-[0.06em] text-bone-dim">
                    {v.name}
                  </span>
                  <span className="border border-vermilion-500/25 px-1.5 py-0.5 font-mono text-[8.5px] uppercase tracking-[0.06em] text-vermilion-300">
                    Line {v.line}
                  </span>
                </div>

                <p className="text-[12px] leading-relaxed text-bone-dim">
                  {v.message}
                </p>

                {v.codeSnippet && (
                  <div className="border border-line bg-[#050603] p-2.5 font-mono text-[10.5px] italic text-muted">
                    Snippet: &quot;{v.codeSnippet}&quot;
                  </div>
                )}

                <div className="font-mono text-[10px] leading-relaxed text-brass-300">
                  <strong className="mb-0.5 block text-[8.5px] uppercase tracking-[0.1em] text-brass-400">
                    Recommended mitigation
                  </strong>
                  {v.mitigation}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
