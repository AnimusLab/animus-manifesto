"use client";

import React from "react";
import MermaidDiagram from "../../components/MermaidDiagram";
import SovereignBoundary from "../../components/SovereignBoundary";
import { Badge, Eyebrow, Panel } from "../../components/SiteUI";

const CHART_SYSTEM_OVERVIEW = `
graph TB
    subgraph PKG["anchor (PyPI Package)"]
        L1["Layer 1 - Static Compliance Engine"]
        L2["Layer 2 - Runtime Interceptor"]
        DC["Diamond Cage - WASM Sandbox"]
        GOV["Governance Federation\\n9 Domains · 6 Regulators · 3 Frameworks"]
    end

    subgraph MESH["anchor-web (Sovereign Mesh)"]
        HUB["Hub Node - FastAPI Master"]
        SPOKE["Spoke Node - Enterprise Local Data Plane"]
        FE["Frontend Portals - 4 React Apps"]
    end

    L1 -->|"AST violations"| GOV
    L2 -->|"runtime audit chain"| GOV
    DC -->|"behavioral verification"| L1
    L2 -->|"HMAC-signed JSONL"| SPOKE
    SPOKE -->|"WebSocket relay (metadata only)"| HUB
    HUB -->|"REST API"| FE
`;

const CHART_GLOBAL_TOPOLOGY = `
graph TB
    subgraph PUBLIC["Public Internet"]
        USER_ENT["Enterprise User"]
        USER_OVR["Auditor / Regulator"]
    end

    subgraph PORTALS["Frontend Portals"]
        DASH["Dashboard Portal (React 19)"]
        AUDIT["Auditor Oversight Portal"]
    end

    subgraph CLOUD["Sovereign Cloud Hub (Neon Postgres)"]
        HUB_API["Central Hub Gateway"]
        LEDGER["Federated Compliance Ledger"]
    end

    subgraph LOCAL["Enterprise Network Boundary"]
        SPOKE_API["Spoke Local Node"]
        AGENT_RUN["Agent Host Application"]
        SDK["anchor-audit (SDK)"]
        DB_CELL["Local Isolated SQLite Cell"]
    end

    USER_ENT -->|HTTPS| DASH
    USER_OVR -->|HTTPS| AUDIT
    DASH -->|REST API| HUB_API
    AUDIT -->|REST API| HUB_API
    
    AGENT_RUN -->|Imports| SDK
    SDK -->|Tamper-evident logs| DB_CELL
    SPOKE_API -->|Audit synchronization| DB_CELL
    
    SPOKE_API -->|Zero-Knowledge Hash Sync| HUB_API
    HUB_API -->|Neon Transaction| LEDGER
`;

export default function AnchorArchitecture() {
  return (
    <div className="space-y-16">
      <section>
        <Eyebrow>System architecture</Eyebrow>
        <h1 className="display mt-6 max-w-4xl text-[clamp(2rem,3.4vw,3rem)]">
          Sovereign telemetry & network topology.
        </h1>
        <p className="mt-6 max-w-3xl text-[1.0625rem] leading-[1.85] text-bone-dim">
          Anchor uses a decoupled, three-tier architecture designed to keep
          high-sensitivity application data, source code, and developer context
          within the enterprise boundary (the Spoke Node) while transmitting
          cryptographic compliance digests upstream to the regulatory Hub Node.
        </p>
      </section>

      <section>
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5">
          <Eyebrow>Interactive boundary telemetry</Eyebrow>
          <Badge tone="sage">Live model</Badge>
        </div>
        <p className="mt-5 max-w-3xl text-sm leading-relaxed text-muted">
          Interact with the telemetry cell simulator below to inspect how
          sensitive parameters are isolated on-premises, and only temporal
          compliance hashes are relayed to central ledgers.
        </p>
        <div className="mt-8">
          <SovereignBoundary />
        </div>
      </section>

      <section className="border-t border-line pt-10">
        <Eyebrow>Structural flow diagrams</Eyebrow>

        <div className="mt-8 space-y-10">
          <div>
            <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.14em] text-faint">
              Figure 1.0 — Decoupled package & mesh topology
            </p>
            <Panel className="bg-[#050603] p-5 md:p-6">
              <MermaidDiagram
                chart={CHART_SYSTEM_OVERVIEW}
                label="DECOUPLED_MESH"
              />
            </Panel>
          </div>

          <div className="border-t border-line pt-10">
            <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.14em] text-faint">
              Figure 2.0 — Global zero-knowledge telemetry route
            </p>
            <Panel className="bg-[#050603] p-5 md:p-6">
              <MermaidDiagram
                chart={CHART_GLOBAL_TOPOLOGY}
                label="GLOBAL_TELEMETRY"
              />
            </Panel>
          </div>
        </div>
      </section>
    </div>
  );
}
