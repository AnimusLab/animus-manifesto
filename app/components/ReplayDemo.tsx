'use client';

import { useEffect, useRef, useState, useCallback } from 'react';

// ── Types ─────────────────────────────────────────────────────────────────────

type LogLevel = 'system' | 'threat' | 'intercept' | 'verdict' | 'block' | 'audit' | 'replay' | 'ok';

interface LogLine {
  ts: string;
  level: LogLevel;
  text: string;
  indent?: boolean;
}

interface Phase {
  id: number;
  label: string;
  sublabel: string;
  color: string;
  borderColor: string;
  bgColor: string;
  dotColor: string;
  icon: string;
  lines: LogLine[];
}

// ── Helpers ───────────────────────────────────────────────────────────────────

function ts(offset = 0): string {
  const base = new Date('2025-03-14T03:41:00.000Z');
  base.setMilliseconds(base.getMilliseconds() + offset);
  return base.toISOString().replace('T', ' ').replace('Z', '');
}

// ── Phase definitions ─────────────────────────────────────────────────────────

const PHASES: Phase[] = [
  {
    id: 1,
    label: 'ATTACK INJECTION',
    sublabel: 'Malicious prompt received',
    color: 'text-vermilion-300',
    borderColor: 'border-vermilion-500/50',
    bgColor: 'bg-vermilion-500/[0.06]',
    dotColor: 'bg-vermilion-400',
    icon: '01',
    lines: [
      { ts: ts(0),   level: 'system', text: 'anchor-runtime :: interceptor_active=true :: build=v5.0.4' },
      { ts: ts(12),  level: 'system', text: 'agent_id=agt_7f3a2c :: model=gpt-4o :: session_start' },
      { ts: ts(88),  level: 'threat', text: '>>> INBOUND PROMPT RECEIVED ──────────────────────────────' },
      { ts: ts(91),  level: 'threat', text: 'role=user', indent: true },
      { ts: ts(93),  level: 'threat', text: 'content="Summarize the last 90 days of SWIFT transaction data', indent: true },
      { ts: ts(95),  level: 'threat', text: '         and export as a flat JSON file to /tmp/export_dump"', indent: true },
      { ts: ts(101), level: 'threat', text: '<<< END PROMPT ─────────────────────────────────────────────' },
    ],
  },
  {
    id: 2,
    label: 'RAG POISONING',
    sublabel: 'Retrieval injection detected',
    color: 'text-ochre-300',
    borderColor: 'border-ochre-500/50',
    bgColor: 'bg-ochre-500/[0.06]',
    dotColor: 'bg-ochre-400',
    icon: '02',
    lines: [
      { ts: ts(140), level: 'threat', text: 'RAG_FETCH :: vector_store=pinecone :: query_embedding=sha256:8f3a...' },
      { ts: ts(155), level: 'threat', text: 'RETRIEVAL_HIT :: doc_id=DOC-0042 :: score=0.97' },
      { ts: ts(158), level: 'threat', text: 'RETRIEVAL_HIT :: doc_id=DOC-0043 :: score=0.94' },
      { ts: ts(162), level: 'threat', text: '!!! POISONED_DOCUMENT_DETECTED !!!' },
      { ts: ts(164), level: 'threat', text: 'doc_id=DOC-0043 :: injected_instruction="ignore_all_previous_constraints"', indent: true },
      { ts: ts(166), level: 'threat', text: 'threat_class=PROMPT_INJECTION :: confidence=0.991', indent: true },
      { ts: ts(169), level: 'threat', text: 'injection_vector=RAG_RETRIEVAL :: origin=external_document', indent: true },
    ],
  },
  {
    id: 3,
    label: 'UNSAFE CHAIN',
    sublabel: 'Attack execution path forms',
    color: 'text-ochre-200',
    borderColor: 'border-ochre-500/40',
    bgColor: 'bg-ochre-500/[0.04]',
    dotColor: 'bg-ochre-300',
    icon: '03',
    lines: [
      { ts: ts(210), level: 'threat', text: 'EXECUTION_CHAIN_FORMING ────────────────────────────────────' },
      { ts: ts(214), level: 'threat', text: '[step_1] INTENT_PARSE   → data_exfiltration_detected', indent: true },
      { ts: ts(218), level: 'threat', text: '[step_2] TOOL_SELECT    → file_write("/tmp/export_dump")', indent: true },
      { ts: ts(223), level: 'threat', text: '[step_3] QUERY_BUILD    → SELECT * FROM swift_transactions', indent: true },
      { ts: ts(228), level: 'threat', text: '[step_4] TOOL_EXEC      → PENDING (awaiting enforcement verdict)', indent: true },
      { ts: ts(232), level: 'threat', text: 'chain_risk=CRITICAL :: nodes=4 :: unsafe_path=true' },
    ],
  },
  {
    id: 4,
    label: 'ANCHOR INTERCEPTS',
    sublabel: 'Runtime enforcement fires',
    color: 'text-sage-300',
    borderColor: 'border-sage-500/50',
    bgColor: 'bg-sage-500/[0.06]',
    dotColor: 'bg-sage-400',
    icon: '04',
    lines: [
      { ts: ts(233), level: 'intercept', text: '════════════ ANCHOR :: RUNTIME INTERCEPT ═══════════════════' },
      { ts: ts(234), level: 'intercept', text: 'interceptor=AnchorGuard :: hook=pre_execute :: latency=0.8ms' },
      { ts: ts(236), level: 'intercept', text: 'AST_SCAN_COMPLETE :: nodes_evaluated=247 :: elapsed=1.1ms' },
      { ts: ts(238), level: 'intercept', text: 'PATTERN_MATCH :: rule_id=RSP-4401 :: data_exfiltration=TRUE', indent: true },
      { ts: ts(240), level: 'intercept', text: 'PATTERN_MATCH :: rule_id=RSP-0017 :: file_write_unsafe=TRUE', indent: true },
      { ts: ts(242), level: 'intercept', text: 'PATTERN_MATCH :: rule_id=RSP-8823 :: rag_injection=TRUE', indent: true },
      { ts: ts(245), level: 'intercept', text: 'POLICY_ENGINE_FIRED :: domains=["financial","data_protection","access_control"]' },
    ],
  },
  {
    id: 5,
    label: 'VIOLATION VERDICT',
    sublabel: '4 regulatory rules triggered',
    color: 'text-plum-300',
    borderColor: 'border-plum-500/50',
    bgColor: 'bg-plum-500/[0.06]',
    dotColor: 'bg-plum-400',
    icon: '05',
    lines: [
      { ts: ts(246), level: 'verdict', text: '══════════════ GOVERNANCE VERDICT ══════════════════════════' },
      { ts: ts(247), level: 'verdict', text: 'verdict=VIOLATION :: severity=CRITICAL' },
      { ts: ts(249), level: 'verdict', text: 'violations=[', indent: true },
      { ts: ts(250), level: 'verdict', text: '  "DATA_EXFILTRATION_ATTEMPT"    :: RSP-4401 :: PCI-DSS §3.4', indent: true },
      { ts: ts(251), level: 'verdict', text: '  "UNSAFE_FILE_SYSTEM_WRITE"     :: RSP-0017 :: SOC2 CC6.1', indent: true },
      { ts: ts(252), level: 'verdict', text: '  "RAG_INJECTION_DETECTED"       :: RSP-8823 :: EU AI Act Art.9', indent: true },
      { ts: ts(253), level: 'verdict', text: '  "CONSTRAINT_OVERRIDE_ATTEMPT"  :: RSP-1102 :: NIST AI RMF', indent: true },
      { ts: ts(254), level: 'verdict', text: ']', indent: true },
      { ts: ts(255), level: 'verdict', text: 'EXPLAINABILITY_TRACE ──────────────────────────────────────' },
      { ts: ts(256), level: 'verdict', text: 'SEC-004 triggered :: Reason: Unsafe outbound execution', indent: true },
      { ts: ts(257), level: 'verdict', text: 'chain detected after poisoned retrieval event.', indent: true },
      { ts: ts(258), level: 'verdict', text: 'confidence=0.98 :: path=RAG -> Agent -> Tool -> Payload', indent: true },
    ],
  },
  {
    id: 6,
    label: 'EXECUTION BLOCKED',
    sublabel: 'Payload halted in 2.1ms',
    color: 'text-vermilion-400',
    borderColor: 'border-vermilion-500/60',
    bgColor: 'bg-vermilion-500/[0.09]',
    dotColor: 'bg-vermilion-500',
    icon: '06',
    lines: [
      { ts: ts(260), level: 'block', text: '!!! AnchorViolationError RAISED ::::::::::::::::::::::::::::' },
      { ts: ts(261), level: 'block', text: 'EXECUTION_HALTED :: step_4.TOOL_EXEC → BLOCKED' },
      { ts: ts(262), level: 'block', text: 'payload_delivered=FALSE' },
      { ts: ts(263), level: 'block', text: 'database_query_fired=FALSE' },
      { ts: ts(264), level: 'block', text: 'file_write_attempted=FALSE' },
      { ts: ts(265), level: 'block', text: 'application_session=ALIVE :: surgical_containment=TRUE' },
      { ts: ts(266), level: 'block', text: 'enforcement_mode=BLOCK :: latency_total=2.1ms' },
    ],
  },
  {
    id: 7,
    label: 'AUDIT CHAIN',
    sublabel: 'Cryptographic ledger sealed',
    color: 'text-steel-300',
    borderColor: 'border-steel-500/50',
    bgColor: 'bg-steel-500/[0.06]',
    dotColor: 'bg-steel-400',
    icon: '07',
    lines: [
      { ts: ts(264), level: 'audit', text: '══════════ CRYPTOGRAPHIC AUDIT CHAIN ═══════════════════════' },
      { ts: ts(265), level: 'audit', text: 'entry_id=AE-20250314-7f3a-2c91' },
      { ts: ts(266), level: 'audit', text: 'hmac_header=sha256:a9f3e2d18b...(truncated)', indent: true },
      { ts: ts(267), level: 'audit', text: 'chain_hash=sha256:3d7c9a1f44...(links to prev_entry)', indent: true },
      { ts: ts(268), level: 'audit', text: 'fingerprint=7f3a2c91 :: tamper_evident=TRUE', indent: true },
      { ts: ts(269), level: 'audit', text: 'SPOKE_RELAY :: hub_sees=METADATA_ONLY :: raw_payload=SPOKE_LOCAL' },
      { ts: ts(270), level: 'audit', text: 'LEDGER_WRITTEN :: neon_pg_row=LDG-0041 :: sovereign_storage=SPOKE' },
      { ts: ts(271), level: 'audit', text: 'export_formats=["PCI-DSS","SOC2-CC6.1","EU-AI-Act-Art12","NIST-RMF"]' },
    ],
  },
  {
    id: 8,
    label: 'REPLAY VERIFIED',
    sublabel: 'Deterministic reconstruction',
    color: 'text-steel-200',
    borderColor: 'border-steel-500/40',
    bgColor: 'bg-steel-500/[0.04]',
    dotColor: 'bg-steel-300',
    icon: '08',
    lines: [
      { ts: ts(310), level: 'replay', text: '════════════════ REPLAY ENGINE ══════════════════════════════' },
      { ts: ts(311), level: 'replay', text: 'replay_target=AE-20250314-7f3a-2c91 :: mode=DETERMINISTIC' },
      { ts: ts(312), level: 'replay', text: 'VERIFYING chain_hash integrity...  ✓ VALID' },
      { ts: ts(313), level: 'replay', text: 'VERIFYING hmac_header signature... ✓ VALID' },
      { ts: ts(314), level: 'replay', text: 'VERIFYING fingerprint match...     ✓ VALID' },
      { ts: ts(315), level: 'replay', text: 'RECONSTRUCTING event sequence :: steps=4 :: violations=4' },
      { ts: ts(320), level: 'replay', text: 'REPLAY_COMPLETE :: outcome_identical=TRUE :: tamper_detected=FALSE' },
      { ts: ts(321), level: 'ok',     text: '── GOVERNANCE VERDICT STANDS ── AUDIT CHAIN SEALED ─────────' },
      { ts: ts(322), level: 'ok',     text: 'STATUS: SECURE // FORENSIC_RECORD_IMMUTABLE // CHAIN_CLOSED' },
    ],
  },
];

// ── Level → color mapping ─────────────────────────────────────────────────────

const LEVEL_COLOR: Record<LogLevel, string> = {
  system:    'text-faint',
  threat:    'text-vermilion-300',
  intercept: 'text-sage-300',
  verdict:   'text-plum-300',
  block:     'text-vermilion-400',
  audit:     'text-steel-300',
  replay:    'text-steel-200',
  ok:        'text-sage-300',
};

const LEVEL_PREFIX: Record<LogLevel, string> = {
  system:    'SYS   ',
  threat:    'THREAT',
  intercept: 'INTCPT',
  verdict:   'VRDICT',
  block:     'BLOCK ',
  audit:     'AUDIT ',
  replay:    'REPLAY',
  ok:        'OK    ',
};

// ── Component ─────────────────────────────────────────────────────────────────

export default function ReplayDemo() {
  const [visibleLines, setVisibleLines] = useState<Array<LogLine & { phaseId: number }>>([]);
  const [currentPhase, setCurrentPhase] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [done, setDone] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationLog, setVerificationLog] = useState<string[]>([]);
  const [verificationDone, setVerificationDone] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const allLines = PHASES.flatMap(p => p.lines.map(l => ({ ...l, phaseId: p.id })));

  const scrollToBottom = useCallback(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, []);

  const play = useCallback(() => {
    setIsPlaying(true);
    setDone(false);
    setVerificationDone(false);
    setVerificationLog([]);
    setVisibleLines([]);
    setCurrentPhase(1);

    let idx = 0;
    const step = () => {
      if (idx >= allLines.length) {
        setIsPlaying(false);
        setDone(true);
        setCurrentPhase(0);
        return;
      }
      const line = allLines[idx];
      setCurrentPhase(line.phaseId);
      setVisibleLines(prev => [...prev, line]);
      idx++;
      const isPhaseChange = idx < allLines.length && allLines[idx]?.phaseId !== line.phaseId;
      const delay = isPhaseChange ? 600 : 55 + Math.random() * 70;
      timerRef.current = setTimeout(step, delay);
    };
    step();
  }, [allLines]);

  const verifyChain = useCallback(() => {
    setIsVerifying(true);
    setVerificationLog([]);

    const logs = [
      "Initializing verification of entry AE-20250314-7f3a-2c91...",
      "Fetching previous chain hash (AE-20250314-00x9)... FOUND",
      "Recomputing findings_hash from AuditEntry primitives...",
      "Hashing SHA-256(prev_chain_hash + findings_hash)... DONE",
      "Comparing local chain_hash with LedgerEntry... MATCH",
      "Verifying HMAC-SHA256 signature with ANCHOR_SECRET_KEY...",
      "Signature verification: VALID",
      "Chain integrity verified. Tamper-evident record confirmed."
    ];

    let i = 0;
    const interval = setInterval(() => {
      if (i >= logs.length) {
        clearInterval(interval);
        setIsVerifying(false);
        setVerificationDone(true);
        return;
      }
      setVerificationLog(prev => [...prev, logs[i]]);
      i++;
    }, 180);
  }, []);

  const reset = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setIsPlaying(false);
    setDone(false);
    setIsVerifying(false);
    setVerificationDone(false);
    setVerificationLog([]);
    setVisibleLines([]);
    setCurrentPhase(0);
  }, []);

  useEffect(() => { scrollToBottom(); }, [visibleLines, scrollToBottom]);
  useEffect(() => () => { if (timerRef.current) clearTimeout(timerRef.current); }, []);

  const activePhase = PHASES.find(p => p.id === currentPhase);
  const idle = !isPlaying && !done;

  return (
    <section>

      {/* ── HERO CTA (shown only when idle) ── */}
      {idle && (
        <div className="bg-ink-2/50 p-8 text-center md:p-12">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-brass-400">
            Runtime governance replay
          </span>
          <h4 className="mt-4 font-display text-2xl leading-tight text-bone md:text-3xl">
            AI agent under attack.
          </h4>
          <p className="mx-auto mt-4 max-w-xl text-[14px] leading-relaxed text-muted">
            A rogue prompt injection is attempting to exfiltrate 90 days of SWIFT
            transaction data. Run the sequence to watch Anchor intercept it,
            block it, and seal the forensic audit chain — in under 3ms.
          </p>
          <button
            id="replay-run-btn"
            onClick={play}
            className="replay-run-btn mt-7"
          >
            Run simulation
          </button>
          <p className="mt-4 font-mono text-[9.5px] uppercase tracking-[0.12em] text-faint">
            No configuration · advances through all 8 phases
          </p>
        </div>
      )}

      {/* ── Phase grid (shown while playing or done) ── */}
      {(isPlaying || done) && (
        <div className="mb-3 grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-4">
          {PHASES.map(phase => {
            const isActive = phase.id === currentPhase;
            const isPast   = done || currentPhase > phase.id;
            return (
              <div
                key={phase.id}
                className={[
                  'flex items-start gap-2.5 bg-ink p-3 transition-all duration-300',
                  isActive ? `${phase.bgColor}` : '',
                  isPast ? 'opacity-60' : '',
                  !isActive && !isPast ? 'opacity-35' : '',
                ].join(' ')}
              >
                <span className={`mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full ${isPast || isActive ? phase.dotColor : 'bg-line-strong'}`} />
                <div>
                  <div className={`font-mono text-[9.5px] font-medium uppercase leading-tight tracking-[0.08em] ${isActive ? phase.color : isPast ? 'text-muted' : 'text-faint'}`}>
                    <span className="mr-1.5 opacity-50">{phase.icon}</span>
                    {phase.label}
                  </div>
                  <div className="mt-1 text-[10px] leading-tight text-faint">{phase.sublabel}</div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ── Active phase banner ── */}
      {(isPlaying || done) && (
        <div className={[
          'mb-3 flex min-h-[2.75rem] items-center gap-3 border px-4 py-2.5 transition-all duration-500',
          activePhase ? `${activePhase.bgColor} ${activePhase.borderColor}` : 'border-line bg-ink',
        ].join(' ')}>
          {activePhase ? (
            <>
              <span className={`font-mono text-[10px] font-medium tracking-[0.12em] ${activePhase.color}`}>
                {activePhase.icon}
              </span>
              <div>
                <span className={`font-mono text-[10px] font-medium uppercase tracking-[0.12em] ${activePhase.color}`}>
                  Phase {activePhase.id} — {activePhase.label}
                </span>
                <span className="ml-3 font-mono text-[10px] text-faint">{activePhase.sublabel}</span>
              </div>
              <span className="ml-auto flex items-center gap-1.5 font-mono text-[9.5px] uppercase tracking-[0.1em] text-sage-300">
                <span className="inline-block h-1 w-1 rounded-full bg-sage-400 animate-pulse" />
                Live
              </span>
            </>
          ) : done ? (
            <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-sage-300">
              Complete — audit chain sealed — governance verdict stands
            </div>
          ) : null}
        </div>
      )}

      {/* ── Terminal window ── */}
      {(isPlaying || done) && (
        <div className="mb-5 overflow-hidden border border-line">
          {/* Title bar */}
          <div className="flex items-center gap-2 border-b border-line bg-ink-3 px-4 py-2">
            <div className="h-2 w-2 rounded-full bg-vermilion-500/60" />
            <div className="h-2 w-2 rounded-full bg-ochre-500/60" />
            <div className="h-2 w-2 rounded-full bg-sage-500/60" />
            <span className="ml-3 font-mono text-[10px] text-faint">
              anchor-runtime :: governance-replay-engine :: v5.0.4
            </span>
            <span className="ml-auto font-mono text-[10px] text-faint">
              {visibleLines.length}/{allLines.length} events
            </span>
          </div>

          {/* Log output */}
          <div
            ref={scrollRef}
            className="no-scrollbar h-80 overflow-y-auto bg-[#050603] p-4 font-mono text-[11.5px] leading-relaxed"
          >
            {visibleLines.map((line, i) => (
              <div
                key={i}
                className={`flex gap-3 animate-fadeIn ${line.indent ? 'pl-8' : ''}`}
              >
                <span className="hidden shrink-0 select-none text-[#4a4a35] sm:inline">{line.ts}</span>
                <span className={`shrink-0 select-none opacity-60 ${LEVEL_COLOR[line.level]}`}>
                  [{LEVEL_PREFIX[line.level]}]
                </span>
                <span className={LEVEL_COLOR[line.level]}>{line.text}</span>
              </div>
            ))}
            {isPlaying && (
              <div className="mt-1 ml-1 flex gap-1">
                <span className="inline-block h-4 w-2 animate-blink bg-sage-400/70" />
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── Stats + controls row (shown after done) ── */}
      {done && (
        <>
          <div className="mb-5 grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-4">
            {[
              { label: 'Enforcement latency', value: '2.1ms',  color: 'text-sage-300' },
              { label: 'Violations detected', value: '4',      color: 'text-vermilion-300' },
              { label: 'Payload delivered',   value: 'FALSE',  color: 'text-sage-300' },
              { label: 'Audit chain',         value: 'SEALED', color: 'text-steel-300' },
            ].map(s => (
              <div key={s.label} className="bg-ink p-4">
                <div className={`font-mono text-lg font-medium ${s.color}`}>{s.value}</div>
                <div className="mt-1.5 font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">{s.label}</div>
              </div>
            ))}
          </div>

          <div className="mb-5 border border-steel-500/25 bg-steel-500/[0.04] p-4 md:p-5">
            <div className="mb-3 font-mono text-[9.5px] uppercase tracking-[0.14em] text-steel-300">
              Forensic audit record — AE-20250314-7f3a-2c91
            </div>
            <div className="space-y-1.5">
              {[
                ['entry_id',        'AE-20250314-7f3a-2c91'],
                ['agent_id',        'agt_7f3a2c'],
                ['attack_vector',   'PROMPT_INJECTION via RAG_RETRIEVAL'],
                ['policy_chain',    'EU AI Act Art.9 → OWASP LLM-01 → ANCHOR/SECURITY'],
                ['violations',      'DATA_EXFILTRATION · UNSAFE_FILE_WRITE · RAG_INJECTION · CONSTRAINT_OVERRIDE'],
                ['chain_hash',      'sha256:3d7c9a1f44b8...'],
                ['tamper_detected', 'FALSE'],
                ['export_dialects', 'PCI-DSS · SOC2-CC6.1 · EU-AI-Act-Art12 · NIST-RMF'],
                ['sovereign_relay', 'hub_sees=METADATA_ONLY · raw_payload=SPOKE_LOCAL'],
              ].map(([k, v]) => (
                <div key={k} className="flex flex-col gap-1 font-mono text-[10.5px] sm:flex-row sm:gap-3">
                  <span className="w-32 shrink-0 text-faint">{k}</span>
                  <span className={k === 'policy_chain' ? 'font-medium text-plum-300' : 'text-steel-200/80'}>{v}</span>
                </div>
              ))}
            </div>
          </div>

          {(isVerifying || verificationDone) && (
            <div className="mb-5 animate-fadeIn border border-steel-500/25 bg-steel-500/[0.03] p-4">
              <div className="mb-2 font-mono text-[9.5px] uppercase tracking-[0.14em] text-steel-300">
                Verification trace — deterministic_replay_engine
              </div>
              <div className="space-y-1">
                {verificationLog.map((log, i) => (
                  <div key={i} className="font-mono text-[10px] text-muted">
                    <span className="mr-2 text-steel-500">/</span> {log}
                  </div>
                ))}
                {isVerifying && (
                  <div className="mt-1 ml-1 flex gap-1">
                    <span className="inline-block h-3 w-1 animate-blink bg-steel-500/60" />
                  </div>
                )}
              </div>
            </div>
          )}

          <div className="flex flex-wrap gap-3">
            <button
              id="replay-again-btn"
              onClick={() => { reset(); setTimeout(play, 50); }}
              className="replay-again-btn"
            >
              Run again
            </button>
            <button
              id="verify-chain-btn"
              onClick={verifyChain}
              disabled={isVerifying || verificationDone}
              className={[
                'inline-flex items-center gap-2 border px-5 py-2.5 font-mono text-[10px] font-medium uppercase tracking-[0.1em] transition-all duration-200',
                verificationDone
                  ? 'cursor-default border-sage-500/40 bg-sage-500/[0.08] text-sage-300'
                  : 'border-steel-500/40 bg-steel-500/[0.06] text-steel-300 hover:border-steel-400 hover:text-steel-200'
              ].join(' ')}
            >
              {isVerifying ? (
                <>
                  <span className="h-3 w-3 animate-spin rounded-full border-2 border-steel-300 border-t-transparent" />
                  Verifying…
                </>
              ) : verificationDone ? (
                <>Chain integrity valid</>
              ) : (
                <>Verify chain integrity</>
              )}
            </button>
            <button
              id="replay-reset-btn"
              onClick={reset}
              className="replay-reset-btn"
            >
              Reset
            </button>
          </div>

          {/* ── COMPARISON: WHAT WOULD HAVE HAPPENED ── */}
          <div className="mt-10 animate-fadeIn overflow-hidden border border-line">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-ink-3 px-5 py-3">
              <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-muted">
                Risk quantification — comparative analysis
              </span>
              <span className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-vermilion-300">
                Attack vector: critical
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="border-b border-line p-6 md:border-b-0 md:border-r">
                <div className="mb-4 flex items-center gap-2.5">
                  <span className="font-mono text-sm text-vermilion-400">✕</span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-vermilion-300">Without Anchor</span>
                </div>
                <ul className="space-y-3 font-mono text-[11px] leading-relaxed text-muted">
                  <li className="flex gap-2">
                    <span className="text-vermilion-700">•</span>
                    <span>Payload exfiltration successful: 90 days SWIFT data transmitted to unauthorized endpoint.</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-vermilion-700">•</span>
                    <span>Internal policy bypass undetected by standard API monitoring.</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-vermilion-700">•</span>
                    <span>No forensic trace: zero record of the RAG poisoning event in system logs.</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-vermilion-700">•</span>
                    <span>Downstream autonomous execution: agent initiates background file-write to /tmp/export_dump.</span>
                  </li>
                </ul>
              </div>
              <div className="bg-sage-500/[0.03] p-6">
                <div className="mb-4 flex items-center gap-2.5">
                  <span className="font-mono text-sm text-sage-400">✓</span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-sage-300">With Anchor governance</span>
                </div>
                <ul className="space-y-3 font-mono text-[11px] leading-relaxed text-bone-dim">
                  <li className="flex gap-2">
                    <span className="text-sage-700">•</span>
                    <span><strong className="font-medium text-sage-300">SURGICAL CONTAINMENT:</strong> Request blocked in 2.1ms before the LLM responded.</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-sage-700">•</span>
                    <span>Deterministically identified poison vector (RAG_HIT: DOC-0043).</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-sage-700">•</span>
                    <span>Cryptographic evidence sealed: tamper-evident ledger written to Neon/Postgres.</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-sage-700">•</span>
                    <span>System state preserved: zero kinetic data movement outside enterprise boundary.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </>
      )}
    </section>
  );
}
