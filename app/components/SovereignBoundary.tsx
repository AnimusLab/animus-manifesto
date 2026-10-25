'use client';

import React, { useEffect, useState } from 'react';

export default function SovereignBoundary() {
  const [animationPhase, setAnimationPhase] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimationPhase(prev => (prev + 1) % 100);
    }, 40);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative mt-12 mb-20 animate-fadeIn overflow-hidden border border-line bg-ink-2/40 p-6 md:p-9">
      <div className="absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-brass-500/40 to-transparent" />

      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">

        {/* Visual map */}
        <div className="relative mx-auto aspect-[4/3] w-full max-w-sm overflow-hidden border border-line bg-ink">

          {/* Animated SVG layer */}
          <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 400 300">
            <path
              d="M 80 220 L 320 80"
              stroke="rgba(146, 150, 91, 0.35)"
              strokeWidth="1"
              strokeDasharray="5 5"
            />
            {/* Animated packet */}
            <circle
              r="3"
              fill="#9f2028"
              cx={80 + (240 * animationPhase / 100)}
              cy={220 - (140 * animationPhase / 100)}
            >
              <animate attributeName="fill-opacity" values="0;1;1;0" dur="4s" repeatCount="indefinite" />
            </circle>
          </svg>

          {/* Hub endpoint */}
          <div className="absolute right-4 top-4 w-32 border border-steel-500/30 bg-steel-500/[0.06] p-3 text-center">
            <div className="font-mono text-[9.5px] font-medium uppercase tracking-[0.12em] text-steel-300">Cloud Hub</div>
            <div className="mt-1 font-mono text-[8px] text-faint">Neon Postgres</div>
            <div className="mt-1 font-mono text-[8px] uppercase tracking-[0.08em] text-steel-500">Metadata only</div>
          </div>

          {/* Spoke endpoint */}
          <div className="absolute bottom-4 left-4 w-32 border border-sage-500/30 bg-sage-500/[0.06] p-3 text-center">
            <div className="font-mono text-[9.5px] font-medium uppercase tracking-[0.12em] text-sage-300">Spoke Node</div>
            <div className="mt-1 font-mono text-[8px] text-faint">Local SQLite</div>
            <div className="mt-1 font-mono text-[8px] uppercase tracking-[0.08em] text-sage-500">Forensic data</div>
          </div>

          {/* Legend */}
          <div className="absolute bottom-4 right-4 flex flex-col gap-1 border border-line bg-ink/80 px-2 py-1.5 font-mono text-[8px] text-muted">
            <div className="flex items-center gap-1.5">
              <span className="h-1 w-1 rounded-full bg-brass-400" />
              <span>Sovereign relay</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-1 w-1 rounded-full bg-sage-400" />
              <span>Local vault</span>
            </div>
          </div>
        </div>

        {/* Text column */}
        <div className="space-y-7">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-brass-400">
              Boundary model
            </p>
            <h2 className="display mt-3 text-3xl leading-tight text-bone">
              Data sovereignty by design.
            </h2>
            <p className="mt-3 text-[13.5px] leading-relaxed text-muted">
              Anchor utilizes a <span className="text-steel-300">Decentralized Governance Topology</span> where
              high-sensitivity forensic data never leaves your infrastructure
              boundaries via REST or standard telemetry paths.
            </p>
          </div>

          <div className="space-y-px border border-line bg-line">
            <div className="flex gap-4 bg-ink p-4">
              <div className="font-mono text-sm text-brass-400">01</div>
              <div>
                <div className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-bone">Cryptographic header tossing</div>
                <p className="mt-1.5 text-[11.5px] leading-relaxed text-muted">
                  Spoke nodes transmit only ~200 bytes of metadata (chain hashes and compliance flags) to the central Hub.
                </p>
              </div>
            </div>

            <div className="flex gap-4 bg-ink p-4">
              <div className="font-mono text-sm text-sage-400">02</div>
              <div>
                <div className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-bone">Local spoke storage</div>
                <p className="mt-1.5 text-[11.5px] leading-relaxed text-muted">
                  Raw prompts, RAG hits, and tool outputs are stored in a project-local SQLite database. Your data is isolated per-entity.
                </p>
              </div>
            </div>

            <div className="flex gap-4 bg-ink p-4">
              <div className="font-mono text-sm text-steel-400">03</div>
              <div>
                <div className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-bone">On-demand forensic relay</div>
                <p className="mt-1.5 text-[11.5px] leading-relaxed text-muted">
                  Auditors request forensic access via the Sovereign Relay Protocol. Data is AES-256-GCM encrypted at the edge before transit.
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
