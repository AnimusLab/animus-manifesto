import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ReplayDemo from "./components/ReplayDemo";
import AnchorPlayground from "./components/AnchorPlayground";
import {
  ArrowLink,
  Badge,
  ButtonLink,
  Eyebrow,
  IndexRow,
  Panel,
  Section,
  SectionHead,
  StatStrip,
} from "./components/SiteUI";

export const metadata: Metadata = {
  title: "AnimusLab — Independent Systems Research",
  description:
    "An independent systems research institution investigating deterministic governance, reasoning infrastructure, and trust observability for autonomous systems.",
  alternates: {
    canonical: "/",
  },
};

const PROGRAMS = [
  {
    index: "01",
    title: "Anchor",
    subtitle: "Active system",
    description:
      "Deterministic runtime governance: AST compilation, capability isolation, sub-millisecond interception, and cryptographically sealed audit trails.",
    href: "/anchor",
    meta: "v6.0.2 / PyPI",
    tone: "sage" as const,
  },
  {
    index: "02",
    title: "ANIMUS",
    subtitle: "Research program",
    description:
      "Neuro-symbolic reasoning architectures, formal verification, and domain-agnostic cognitive infrastructure for constrained intelligence.",
    href: "/programs",
    meta: "Reasoning",
    tone: "brass" as const,
  },
  {
    index: "03",
    title: "Shadow Watch",
    subtitle: "Research program",
    description:
      "Continuous behavioural trust, institutional observability, and zero-knowledge forensic replay for distributed autonomous systems.",
    href: "/programs",
    meta: "Observability",
    tone: "steel" as const,
  },
];

const PORTFOLIO = [
  {
    index: "01",
    name: "Anchor",
    category: "AI governance & verification",
    status: "Open-source core",
    description:
      "A zero-copy Rust/PyO3 runtime that compiles statutory obligations into executable policy matrices and seals every decision into a signed audit chain.",
    href: "/anchor",
    tone: "sage" as const,
  },
  {
    index: "02",
    name: "AnchorGrid-Hub",
    category: "Federated model network",
    status: "Active development",
    description:
      "BitTorrent-style distribution of base weights and LoRA adapters, with local fine-tuning and no raw data leaving the enterprise boundary.",
    href: "/architecture",
    tone: "brass" as const,
  },
  {
    index: "03",
    name: "QuantForge",
    category: "Financial execution terminal",
    status: "Active development",
    description:
      "A keyboard-driven TUI workstation and quantitative reasoning agent built for researchers, scripts, and autonomous execution.",
    href: "/architecture",
    tone: "steel" as const,
  },
  {
    index: "04",
    name: "Shadow Watch",
    category: "Continuous behavioural trust",
    status: "Python library",
    description:
      "Multi-signal anomaly scoring that replaces repetitive second factors with continuous, frictionless session assurance.",
    href: "/architecture",
    tone: "ochre" as const,
  },
  {
    index: "05",
    name: "FORGE",
    category: "File-oriented storage engine",
    status: "Rust core",
    description:
      "Turns unmetered cloud file storage into an authenticated, queryable database through a compact binary format and write-ahead log.",
    href: "/architecture",
    tone: "plum" as const,
  },
];

const CONSTRAINT_SECTIONS = [
  {
    label: "Section I",
    title: "Institutional framework",
    body: "Articles I–VI establish research independence, governance-first co-development, and long-term objective alignment.",
    articles: "I Mission · II Independence · III Transparency · IV Governance first · V Programs · VI Objectives",
    tone: "text-brass-300",
  },
  {
    label: "Section II",
    title: "System design invariants",
    body: "Articles VII–XII enforce truth over optics, semantics before representation, constraints as clarity, and failure as state.",
    articles: "VII Truth · VIII Semantics · IX Constraints · X Failure states · XI Domain-agnostic · XII Integrity",
    tone: "text-ochre-300",
  },
  {
    label: "Section III",
    title: "Architectural invariants",
    body: "Articles XIII–XVIII mandate constitutional supremacy, capability ring isolation, and evidence over authority.",
    articles: "XIII Supremacy · XIV Capability isolation · XV Evidence · XVI Long-term · XVII Systems · XVIII Publishing",
    tone: "text-sage-300",
  },
];

const PORTALS = [
  {
    domain: "admin.animuslab.dev",
    label: "Node whitelist cockpit",
    description:
      "Reviews pending Ed25519 keypair registrations and provisions sovereign telemetry streams.",
    href: "https://admin.animuslab.dev/admin/login",
    tone: "ochre" as const,
  },
  {
    domain: "hub.animuslab.dev",
    label: "Live violation stream",
    description:
      "Parses EU AI Act and SEC compliance breaches into a real-time risk and telemetry feed.",
    href: "https://hub.animuslab.dev/login",
    tone: "vermilion" as const,
  },
  {
    domain: "oversight.animuslab.dev",
    label: "Zero-knowledge replay",
    description:
      "Gated mission replay for auditors, with raw paths and proprietary payloads sanitized.",
    href: "https://oversight.animuslab.dev/oversight/login",
    tone: "steel" as const,
  },
];

const TIMELINE = [
  {
    date: "2026.08.09",
    title: "anchor-audit v6.0.1 released to PyPI",
    description:
      "High-velocity PyO3 AST scanner, Click CLI suite, and a non-blocking telemetry client pushing breach frames to the enterprise hub.",
    href: "https://pypi.org/project/anchor-audit/",
    link: "Package ↗",
    external: true,
  },
  {
    date: "2026.08.07",
    title: "Multi-tenant control plane deployed",
    description:
      "Admin, hub, and oversight portals brought online alongside the complete 32-rule statutory matrix across EU, SEC, and OWASP frameworks.",
    href: "/rules",
    link: "Rules matrix",
    external: false,
  },
  {
    date: "2026.07.15",
    title: "Anchor whitepaper published to SSRN & Zenodo",
    description:
      "Formal proofs covering sub-millisecond execution boundaries, zero-copy stream interception, and Diamond Cage WASM sandboxing.",
    href: "/anchor/whitepaper",
    link: "Read paper",
    external: false,
  },
  {
    date: "2026.06.20",
    title: "Five forensic failure cases completed",
    description:
      "Post-mortems of Knight Capital, Air Canada, TSB Bank, Citibank Revlon, and audit reconstruction, each mapped to enforceable policy.",
    href: "/cases",
    link: "Case archive",
    external: false,
  },
];

const TONE_TEXT: Record<string, string> = {
  sage: "text-sage-300",
  brass: "text-brass-300",
  steel: "text-steel-300",
  ochre: "text-ochre-300",
  plum: "text-plum-300",
  vermilion: "text-vermilion-300",
};

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        {/* ── HERO ─────────────────────────────────────────────────────── */}
        <section className="shell pb-16 pt-14 md:pb-24 md:pt-20">
          <div className="grid gap-14 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:items-end lg:gap-20">
            <div className="reveal">
              <Eyebrow>Independent systems research institution</Eyebrow>

              <h1 className="display paint-title mt-8 text-[clamp(2.75rem,6.1vw,5.6rem)]">
                <span className="paint-word" style={{ "--i": 0 } as CSSProperties}>
                  Building
                </span>{" "}
                <span className="paint-word" style={{ "--i": 1 } as CSSProperties}>
                  systems
                </span>{" "}
                <span className="paint-word" style={{ "--i": 2 } as CSSProperties}>
                  that
                </span>{" "}
                <span className="paint-word" style={{ "--i": 3 } as CSSProperties}>
                  remain
                </span>{" "}
                <em className="paint-word" style={{ "--i": 4 } as CSSProperties}>
                  truthful,
                </em>{" "}
                <em className="paint-word red" style={{ "--i": 5 } as CSSProperties}>
                  auditable,
                </em>{" "}
                <em className="paint-word" style={{ "--i": 6 } as CSSProperties}>
                  governable
                </em>{" "}
                <span className="paint-word" style={{ "--i": 7 } as CSSProperties}>
                  under
                </span>{" "}
                <span className="paint-word" style={{ "--i": 8 } as CSSProperties}>
                  scrutiny.
                </span>
              </h1>

              <p className="mt-8 max-w-2xl text-base leading-relaxed text-bone-dim/85 md:text-lg">
                AnimusLab is an independent research institution and product
                studio. We investigate deterministic AI governance, federated
                intelligence, financial execution, behavioural trust, and
                file-oriented storage — and publish the evidence behind them.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-3">
                <ButtonLink href="/research">
                  Read the research <span aria-hidden>→</span>
                </ButtonLink>
                <ButtonLink href="/architecture" variant="secondary">
                  Studio architecture
                </ButtonLink>
                <ButtonLink
                  href="https://pypi.org/project/anchor-audit/"
                  variant="ghost"
                >
                  anchor-audit v6.0.2 ↗
                </ButtonLink>
              </div>
            </div>

            <aside className="reveal reveal-2 border-t border-line pt-6 lg:border-l lg:border-l-brass-500/40 lg:border-t-0 lg:pl-8 lg:pt-0">
              <div className="flex items-center justify-between gap-4">
                <p className="label text-brass-400">Current register</p>
                <Badge tone="vermilion">
                  <span
                    className="h-1 w-1 rounded-full bg-vermilion-500 shadow-[0_0_8px_rgba(159,32,40,0.85)]"
                    aria-hidden
                  />
                  Live
                </Badge>
              </div>

              <dl className="mt-5">
                <div className="flex items-baseline justify-between gap-6 border-b border-line py-3">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-faint">
                    Active kernel
                  </dt>
                  <dd className="font-mono text-[11px] text-bone">
                    Anchor v6.0.2
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-6 border-b border-line py-3">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-faint">
                    Statutory gates
                  </dt>
                  <dd className="font-mono text-[11px] text-bone">32 compiled</dd>
                </div>
                <div className="flex items-baseline justify-between gap-6 border-b border-line py-3">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-faint">
                    Interception
                  </dt>
                  <dd className="font-mono text-[11px] text-bone">under 0.8 ms</dd>
                </div>
                <div className="flex items-baseline justify-between gap-6 py-3">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-faint">
                    Forensic cases
                  </dt>
                  <dd className="font-mono text-[11px] text-bone">5 published</dd>
                </div>
              </dl>

              <p className="mt-4 border-t border-line pt-4 font-mono text-[9.5px] uppercase tracking-[0.14em] text-faint">
                Last register update — 2026.08.09
              </p>
            </aside>
          </div>
        </section>

        <StatStrip
          items={[
            {
              value: "18",
              label: "Constitutional articles",
              note: "Three sections of binding design law",
            },
            {
              value: "32",
              label: "Statutory gates",
              note: "EU AI Act · SEC · OWASP",
            },
            {
              value: "0.8ms",
              label: "Inspection bound",
              note: "Zero-copy runtime interception",
            },
            {
              value: "5",
              label: "Forensic case studies",
              note: "Failure analysed, then encoded",
            },
          ]}
        />

        {/* ── PREMISE ──────────────────────────────────────────────────── */}
        <Section tone="raised">
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <div>
              <Eyebrow index="01">The premise</Eyebrow>
              <h2 className="display mt-5 text-[clamp(2rem,3.8vw,3.35rem)]">
                Capability is not the hard problem.{" "}
                <em className="text-brass-300">Governance is.</em>
              </h2>
            </div>

            <div>
              <p className="font-display text-[1.4rem] leading-snug text-bone md:text-[1.65rem]">
                As intelligent systems become more capable, the primary
                challenge shifts from capability to governance.
              </p>

              <div className="mt-7 space-y-5 text-[0.98rem] leading-relaxed text-bone-dim/80">
                <p>
                  The dominant industry approach relies on probabilistic safety
                  layers, soft prompts, and confidence scores — techniques that
                  cannot survive strict central bank or regulatory scrutiny.
                </p>
                <p>
                  AnimusLab explores architectural alternatives grounded in
                  determinism, zero-copy performance, and mathematical proof
                  boundaries. We build instruments that can be inspected,
                  constrained, and reconstructed after the fact.
                </p>
              </div>

              <div className="mt-8">
                <ArrowLink href="/about">Why the institute exists</ArrowLink>
              </div>
            </div>
          </div>
        </Section>

        {/* ── PROGRAMS ─────────────────────────────────────────────────── */}
        <Section>
          <SectionHead
            index="02"
            eyebrow="Programs"
            title={
              <>
                Three programs.{" "}
                <em className="text-brass-300">One standard of evidence.</em>
              </>
            }
            description="Long-horizon research organised around distinct problem spaces, each contributing to the same mandate: systems whose behaviour can be governed and defended."
            aside={<ArrowLink href="/programs">All programs</ArrowLink>}
          />

          <div className="mt-12 border-t border-line">
            {PROGRAMS.map((program) => (
              <IndexRow key={program.index} {...program} />
            ))}
          </div>
        </Section>

        {/* ── PORTFOLIO ────────────────────────────────────────────────── */}
        <Section tone="raised">
          <SectionHead
            index="03"
            eyebrow="Product studio"
            title={
              <>
                Independent engines,{" "}
                <em className="text-brass-300">not a monolithic platform.</em>
              </>
            }
            description="Every system is standalone, independently deployable, and built from first principles. They interoperate through explicit contracts and dogfooding — not forced dependencies."
            aside={<ArrowLink href="/architecture">Studio topology</ArrowLink>}
          />

          <div className="mt-12 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {PORTFOLIO.map((product) => (
              <Link
                key={product.index}
                href={product.href}
                className="group flex min-h-[260px] flex-col justify-between bg-ink-2/80 p-6 transition-colors hover:bg-surface md:p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[10px] tracking-[0.14em] text-faint">
                      {product.index}
                    </span>
                    <span
                      className={`font-mono text-[9px] uppercase tracking-[0.12em] ${TONE_TEXT[product.tone]}`}
                    >
                      {product.status}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-2xl leading-tight text-bone transition-colors group-hover:text-brass-200">
                    {product.name}
                  </h3>
                  <p className="mt-1 font-mono text-[9.5px] uppercase tracking-[0.12em] text-faint">
                    {product.category}
                  </p>
                  <p className="mt-4 text-[13px] leading-relaxed text-muted">
                    {product.description}
                  </p>
                </div>

                <span className="mt-6 inline-flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.12em] text-bone-dim">
                  Inspect
                  <span
                    aria-hidden
                    className="text-brass-400 transition-transform group-hover:translate-x-1"
                  >
                    →
                  </span>
                </span>
              </Link>
            ))}

            <Link
              href="/architecture"
              className="group flex min-h-[260px] flex-col justify-between bg-brass-950/80 p-6 ring-1 ring-inset ring-brass-500/25 transition-colors hover:bg-brass-900/50 md:p-7"
            >
              <div>
                <span className="font-mono text-[10px] tracking-[0.14em] text-brass-400">
                  06
                </span>
                <h3 className="mt-6 font-display text-2xl leading-tight text-bone transition-colors group-hover:text-brass-200">
                  Studio topology
                </h3>
                <p className="mt-1 font-mono text-[9.5px] uppercase tracking-[0.12em] text-brass-400">
                  Dogfooding &amp; independence matrix
                </p>
                <p className="mt-4 text-[13px] leading-relaxed text-bone-dim/70">
                  How the five engines consume one another — and why each can
                  operate without the others.
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.12em] text-brass-300">
                View topology
                <span
                  aria-hidden
                  className="transition-transform group-hover:translate-x-1"
                >
                  →
                </span>
              </span>
            </Link>
          </div>
        </Section>

        {/* ── CONSTITUTION ─────────────────────────────────────────────── */}
        <Section>
          <SectionHead
            index="04"
            eyebrow="Binding design framework"
            title="The Constitution of AnimusLab"
            description="Eighteen articles across three sections govern every active research codebase, sandbox, and compiler. Implementation changes when it violates the principles; the principles do not."
            aside={
              <ArrowLink href="/constitution">
                Read all 18 articles
              </ArrowLink>
            }
          />

          <div className="mt-12 grid gap-px border border-line bg-line md:grid-cols-3">
            {CONSTRAINT_SECTIONS.map((section) => (
              <div key={section.label} className="bg-ink-2/70 p-7 md:p-8">
                <p
                  className={`font-mono text-[10px] uppercase tracking-[0.16em] ${section.tone}`}
                >
                  {section.label}
                </p>
                <h3 className="mt-4 font-display text-2xl leading-tight text-bone">
                  {section.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  {section.body}
                </p>
                <p className="mt-6 border-t border-line pt-4 font-mono text-[10px] leading-relaxed tracking-[0.04em] text-faint">
                  {section.articles}
                </p>
              </div>
            ))}
          </div>
        </Section>

        {/* ── REPLAY ───────────────────────────────────────────────────── */}
        <Section tone="quiet">
          <SectionHead
            index="05"
            eyebrow="Live governance terminal"
            title="Watch an attack meet the policy boundary."
            description="A recorded simulation of a prompt-injection and retrieval-poisoning chain, intercepted before execution and sealed into a cryptographic audit record."
            aside={
              <Badge tone="vermilion">
                <span className="h-1 w-1 rounded-full bg-vermilion-400" aria-hidden />
                Deterministic replay
              </Badge>
            }
          />
          <Panel className="mt-10 p-4 md:p-7">
            <ReplayDemo />
          </Panel>
        </Section>

        {/* ── PLAYGROUND ───────────────────────────────────────────────── */}
        <Section>
          <SectionHead
            index="06"
            eyebrow="Rule evaluator"
            title="Test a policy against a real execution trace."
            description="Select a documented failure — Knight Capital, Air Canada, Citibank — edit the policy or payload, and execute a live check against the Anchor evaluation endpoint."
            aside={<ArrowLink href="/rules">Statutory rule matrix</ArrowLink>}
          />
          <Panel className="mt-10 p-4 md:p-7">
            <AnchorPlayground />
          </Panel>
        </Section>

        {/* ── PORTALS ──────────────────────────────────────────────────── */}
        <Section tone="raised">
          <SectionHead
            index="07"
            eyebrow="Multi-tenant control plane"
            title="Sovereign control portals."
            description="Three gated surfaces for the institutions that operate, observe, and audit governed systems."
          />

          <div className="mt-12 grid gap-px border border-line bg-line md:grid-cols-3">
            {PORTALS.map((portal, index) => (
              <a
                key={portal.domain}
                href={portal.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between bg-ink-2/80 p-7 transition-colors hover:bg-surface md:p-8"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] tracking-[0.14em] text-faint">
                      0{index + 1}
                    </span>
                    <span
                      className={`font-mono text-[9px] uppercase tracking-[0.12em] ${TONE_TEXT[portal.tone]}`}
                    >
                      {portal.label}
                    </span>
                  </div>
                  <h3 className="mt-6 font-mono text-sm text-bone transition-colors group-hover:text-brass-200">
                    {portal.domain}
                  </h3>
                  <p className="mt-3 text-[13px] leading-relaxed text-muted">
                    {portal.description}
                  </p>
                </div>
                <span className="mt-8 inline-flex items-center gap-2 border-t border-line pt-4 font-mono text-[9.5px] uppercase tracking-[0.12em] text-bone-dim">
                  Enter portal
                  <span
                    aria-hidden
                    className="text-brass-400 transition-transform group-hover:translate-x-1"
                  >
                    ↗
                  </span>
                </span>
              </a>
            ))}
          </div>
        </Section>

        {/* ── TIMELINE ─────────────────────────────────────────────────── */}
        <Section>
          <SectionHead
            index="08"
            eyebrow="Institutional record"
            title="Chronology of work."
            description="Releases, regulatory contributions, infrastructure milestones, and published failures — kept in public view."
            aside={
              <div className="flex items-center gap-6">
                <ArrowLink href="/log">Development log</ArrowLink>
                <ArrowLink href="/news">Dispatches</ArrowLink>
              </div>
            }
          />

          <ol className="mt-12 border-t border-line">
            {TIMELINE.map((item) => (
              <li
                key={item.title}
                className="grid gap-4 border-b border-line py-7 md:grid-cols-[150px_minmax(0,1fr)_auto] md:items-start md:gap-8 md:px-2"
              >
                <span className="font-mono text-[10px] tracking-[0.14em] text-brass-300">
                  {item.date}
                </span>
                <div>
                  <h3 className="font-display text-xl leading-snug text-bone md:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </div>
                <a
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  className="inline-flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.12em] text-faint transition-colors hover:text-brass-300"
                >
                  {item.link}
                </a>
              </li>
            ))}
          </ol>
        </Section>

        {/* ── COLLABORATE ──────────────────────────────────────────────── */}
        <section className="border-t border-line">
          <div className="shell py-20 md:py-28">
            <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
              <div>
                <Eyebrow>Collaboration</Eyebrow>
                <h2 className="display mt-5 max-w-3xl text-[clamp(2rem,4.2vw,3.5rem)]">
                  Work with an institution that publishes{" "}
                  <em className="text-brass-300">its reasoning.</em>
                </h2>
                <p className="mt-5 max-w-2xl text-[0.98rem] leading-relaxed text-bone-dim/80">
                  We welcome academic research partnerships, central bank and
                  regulatory discussions, open-source contributions, and
                  selective enterprise pilots.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <ButtonLink href="/collaborate">
                  Explore collaboration <span aria-hidden>→</span>
                </ButtonLink>
                <ButtonLink
                  href="mailto:tan@animuslab.dev?subject=AnimusLab%20-%20Collaboration%20Inquiry"
                  variant="secondary"
                >
                  Write directly
                </ButtonLink>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
