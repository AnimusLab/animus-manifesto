'use client';

import { useEffect, useRef, useState } from 'react';
import mermaid from 'mermaid';

// Chart sources (including authored markdown) sometimes carry colours from
// the old neon palette. Re-map those tokens at render time so every diagram
// inherits the institutional palette without rewriting the documents.
const LEGACY_COLOURS: Record<string, string> = {
  '#0f0f15': '#0c0d09',
  '#14141b': '#11120c',
  '#0b0b14': '#14150e',
  '#111827': '#14150e',
  '#1c3d1c': '#1d1d13',
  '#0d1b2a': '#11120c',
  '#2a1212': '#2c0a0d',
  '#4f1c1c': '#2c0a0d',
  '#14532d': '#11120c',
  '#1f190d': '#1f1b10',
  '#08080c': '#050603',
  '#2e2e3f': '#4a4a35',
  '#2a2a35': '#343526',
  '#374151': '#4a4a35',
  '#1f2937': '#343526',
  '#7f1d1d': '#841a21',
  '#ef4444': '#cb5258',
  '#ff6b6b': '#dd8185',
  '#22c55e': '#b4b27f',
  '#6bff6b': '#c9c79b',
  '#34d399': '#c9c79b',
  '#3b82f6': '#92965b',
  '#6366f1': '#92965b',
  '#f59e0b': '#b8a160',
  '#818cf8': '#c9c3ad',
  '#38bdf8': '#b0b098',
  '#e5e5e5': '#c9c3ad',
  '#f87171': '#ebb0b2',
  '#fca5a5': '#ebb0b2',
  '#86efac': '#c9c79b',
  '#fde68a': '#e0d2a8',
  '#c7d2fe': '#dcdbb7',
  '#a7f3d0': '#c9c79b',
};

function harmonizeChart(source: string) {
  return source.replace(/#[0-9a-fA-F]{6}\b/g, (match) => {
    return LEGACY_COLOURS[match.toLowerCase()] ?? match;
  });
}

// Initialize once at module level
let initialized = false;
let idSeq = 0;

function ensureInit() {
  if (initialized) return;
  initialized = true;
  mermaid.initialize({
    startOnLoad: false,
    theme: 'base',
    fontFamily: '"Geist Mono", ui-monospace, SFMono-Regular, Menlo, monospace',
    fontSize: 13,
    themeVariables: {
      background: '#080907',
      primaryColor: '#14150e',
      primaryTextColor: '#e6e0cc',
      primaryBorderColor: '#4a4a35',
      secondaryColor: '#1a1b12',
      secondaryTextColor: '#c9c3ad',
      secondaryBorderColor: '#4a4a35',
      tertiaryColor: '#11120c',
      tertiaryTextColor: '#c9c3ad',
      tertiaryBorderColor: '#343526',
      lineColor: '#7c7b66',
      textColor: '#c9c3ad',
      mainBkg: '#14150e',
      nodeBorder: '#4a4a35',
      clusterBkg: '#0c0d09',
      clusterBorder: '#343526',
      edgeLabelBackground: '#080907',
      actorBkg: '#14150e',
      actorBorder: '#4a4a35',
      actorTextColor: '#e6e0cc',
      signalColor: '#96967d',
      signalTextColor: '#c9c3ad',
      labelBoxBkgColor: '#14150e',
      labelBoxBorderColor: '#4a4a35',
      labelTextColor: '#e6e0cc',
      noteBkgColor: '#1f1b10',
      noteBorderColor: '#9d854a',
      noteTextColor: '#e0d2a8',
    },
    flowchart: {
      useMaxWidth: true,
      htmlLabels: true,
      curve: 'basis',
    },
    sequence: {
      useMaxWidth: true,
      boxMargin: 4,
      messageMargin: 35,
      mirrorActors: false,
    },
    er: {
      useMaxWidth: true,
    },
    securityLevel: 'loose',
  });
}

export default function MermaidDiagram({
  chart,
  label,
}: {
  chart: string;
  label?: string;
}) {
  const [svg, setSvg] = useState('');
  const [err, setErr] = useState('');
  const [expanded, setExpanded] = useState(false);
  const [scale, setScale] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const dragging = useRef(false);
  const lastPos = useRef({ x: 0, y: 0 });
  const uid = useRef(`mmd-${++idSeq}`);

  // Render diagram
  useEffect(() => {
    ensureInit();
    let alive = true;
    const renderId = `${uid.current}-${Date.now()}`;

    mermaid
      .render(renderId, harmonizeChart(chart).trim())
      .then(({ svg: s }) => {
        if (alive) setSvg(s);
      })
      .catch((e) => {
        if (alive) {
          console.error('Mermaid error:', e);
          setErr(String(e));
        }
      });

    return () => {
      alive = false;
    };
  }, [chart]);

  // Escape key closes modal
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setExpanded(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // ── Viewport ref for non-passive wheel listener ─────────────────────
  const viewportRef = useRef<HTMLDivElement>(null);

  // Attach wheel listener as non-passive so preventDefault() actually works.
  // Only zoom when Ctrl (Windows/Linux) or Meta (Mac) is held — otherwise
  // let the browser scroll the page normally.
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const handler = (e: WheelEvent) => {
      if (!e.ctrlKey && !e.metaKey) return; // no modifier → scroll page
      e.preventDefault();
      setScale((s) => Math.max(0.15, Math.min(5, s - e.deltaY * 0.0015)));
    };
    el.addEventListener('wheel', handler, { passive: false });
    return () => el.removeEventListener('wheel', handler);
  }, []);

  const onMouseDown = (e: React.MouseEvent) => {
    if (e.button !== 0) return;
    dragging.current = true;
    lastPos.current = { x: e.clientX, y: e.clientY };
  };

  const onMouseMove = (e: React.MouseEvent) => {
    if (!dragging.current) return;
    const dx = e.clientX - lastPos.current.x;
    const dy = e.clientY - lastPos.current.y;
    lastPos.current = { x: e.clientX, y: e.clientY };
    setPan((p) => ({ x: p.x + dx, y: p.y + dy }));
  };

  const onMouseUp = () => {
    dragging.current = false;
  };

  const resetView = () => {
    setScale(1);
    setPan({ x: 0, y: 0 });
  };

  // ── Loading state ─────────────────────────────────────────────────
  if (!svg && !err) {
    return (
      <div className="flex items-center gap-2 py-8 font-mono text-[10px] uppercase tracking-[0.12em] text-faint">
        <span className="h-1.5 w-1.5 rounded-full bg-brass-400 animate-pulse" />
        Rendering diagram…
      </div>
    );
  }

  // ── Error fallback: show raw code ─────────────────────────────────
  if (err) {
    return (
      <pre className="overflow-x-auto whitespace-pre-wrap font-mono text-[11.5px] leading-relaxed text-muted">
        {chart}
      </pre>
    );
  }

  return (
    <>
      {/* ── Inline diagram ──────────────────────────────────────── */}
      <div className="group relative">
        {/* Hover controls */}
        <div className="pointer-events-none absolute right-2 top-2 z-10 flex gap-1 opacity-0 transition-all duration-200 group-hover:pointer-events-auto group-hover:opacity-100">
          <button
            onClick={resetView}
            title="Reset zoom & pan"
            className="border border-line-strong bg-ink/95 px-2 py-0.5 font-mono text-[10px] text-muted transition-colors hover:text-bone"
          >
            ⟲ reset
          </button>
          <button
            onClick={() => setExpanded(true)}
            title="Expand fullscreen"
            className="border border-line-strong bg-ink/95 px-2 py-0.5 font-mono text-[10px] text-muted transition-colors hover:text-bone"
          >
            ⤢ expand
          </button>
        </div>

        {/* Hint bar */}
        <p className="mb-1.5 select-none font-mono text-[9.5px] uppercase tracking-[0.08em] text-faint">
          Ctrl+scroll to zoom · drag to pan
        </p>

        {/* Viewport */}
        <div
          ref={viewportRef}
          className="min-h-[80px] cursor-grab overflow-hidden border border-line bg-ink active:cursor-grabbing"
          onMouseDown={onMouseDown}
          onMouseMove={onMouseMove}
          onMouseUp={onMouseUp}
          onMouseLeave={onMouseUp}
        >
          <div
            style={{
              transform: `translate(${pan.x}px, ${pan.y}px) scale(${scale})`,
              transformOrigin: 'top center',
              willChange: 'transform',
            }}
            dangerouslySetInnerHTML={{ __html: svg }}
            className="[&>svg]:mx-auto [&>svg]:block [&>svg]:h-auto [&>svg]:max-w-full [&>svg]:py-4"
          />
        </div>
      </div>

      {/* ── Fullscreen modal ─────────────────────────────────────── */}
      {expanded && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center overflow-auto bg-black/90 p-4"
          onClick={() => setExpanded(false)}
        >
          <div
            className="mt-6 w-full max-w-7xl border border-line bg-ink"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal header */}
            <div className="flex items-center justify-between border-b border-line px-5 py-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                {label ?? 'Diagram'}
              </span>
              <div className="flex items-center gap-3">
                <span className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">ESC to close</span>
                <button
                  onClick={() => setExpanded(false)}
                  className="font-mono text-xs text-muted transition-colors hover:text-bone"
                >
                  [ ✕ ]
                </button>
              </div>
            </div>

            {/* Modal content — full SVG no transforms */}
            <div
              className="overflow-auto p-5 [&>svg]:mx-auto [&>svg]:block [&>svg]:h-auto [&>svg]:max-w-full"
              dangerouslySetInnerHTML={{ __html: svg }}
            />
          </div>
        </div>
      )}
    </>
  );
}
