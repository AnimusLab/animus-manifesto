import type { Metadata } from "next";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Link from "next/link";
import {
  ArrowLink,
  Badge,
  ButtonLink,
  Eyebrow,
  PageHero,
  Panel,
  Section,
  SectionHead,
} from "../components/SiteUI";

export const metadata: Metadata = {
  title: "Canon | AnimusLab",
  alternates: {
    canonical: "/canon",
  },
};

const BENCHMARKS = [
  {
    operation: "Source State Hash (100 rules)",
    mean: "135.36 µs",
    p95: "155.10 µs",
    p99: "253.40 µs",
    throughput: "7,387.9 /s",
  },
  {
    operation: "Diff Engine (100 rules, 5 changes)",
    mean: "88.12 µs",
    p95: "104.10 µs",
    p99: "176.00 µs",
    throughput: "11,347.8 /s",
  },
  {
    operation: "Diff Engine (500 rules, 20 changes)",
    mean: "398.27 µs",
    p95: "548.10 µs",
    p99: "834.10 µs",
    throughput: "2,510.8 /s",
  },
  {
    operation: "Evidence Hash Generation",
    mean: "12.27 µs",
    p95: "11.50 µs",
    p99: "18.70 µs",
    throughput: "81,496.9 /s",
  },
  {
    operation: "Ledger Chain Hashing",
    mean: "1.34 µs",
    p95: "1.20 µs",
    p99: "1.40 µs",
    throughput: "744,990.0 /s",
  },
  {
    operation: "Approval Record Hashing",
    mean: "3.34 µs",
    p95: "3.40 µs",
    p99: "3.70 µs",
    throughput: "299,043.3 /s",
  },
];

const FLOW = [
  {
    step: "1",
    name: "Ingest",
    body: "Canon monitors and pulls external sources.",
    href: "/canon/ingest",
  },
  {
    step: "2",
    name: "Approve",
    body: "Supervisor records signed ledger entry.",
    href: "/canon/approve",
  },
  {
    step: "3",
    name: "Compile",
    body: "Anchor Static lints and compiles policies.",
    href: "/canon/compile",
  },
  {
    step: "4",
    name: "Optimize",
    body: "AnchorJIT compiles enforcement paths.",
    href: "/canon/optimize",
  },
  {
    step: "5",
    name: "Enforce",
    body: "Anchor Runtime isolates and blocks.",
    href: "/canon/enforce",
  },
];

const PRINCIPLES = [
  {
    title: "Deterministic by design",
    body: "Every run on a given repository tree state yields the exact same configuration state and cryptographic hash. There are no stochastic heuristics or probabilistic evaluations.",
  },
  {
    title: "Cryptographic accountability",
    body: "Transitions in policy configurations require signed approvals and are locked into an append-only, chained ledger database. History is immutable.",
  },
  {
    title: "Decoupled execution",
    body: "Governance synchronization (Canon) runs entirely separate from execution compilation (Anchor Static) and runtime checking (Anchor Runtime), eliminating inline performance overhead.",
  },
];

export default function CanonPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        <PageHero
          eyebrow="Governance knowledge integrity engine"
          title="Canon."
          lead="Deterministic, cryptographically verifiable monitoring for AI governance frameworks."
          meta={[
            { label: "Version", value: "v0.1.0" },
            { label: "Engine", value: "Python" },
            { label: "Status", value: "Public release" },
            { label: "Latency", value: "490 µs e2e" },
          ]}
          actions={
            <>
              <ButtonLink href="https://github.com/AnimusLab/Canon" external>
                View on GitHub
              </ButtonLink>
              <ButtonLink
                href="https://github.com/AnimusLab/Canon/releases/tag/v0.1.0"
                variant="secondary"
                external
              >
                v0.1.0 release notes
              </ButtonLink>
            </>
          }
        />

        {/* Benchmarks */}
        <Section bordered tone="raised">
          <SectionHead
            index="§ 01"
            eyebrow="Empirical performance"
            title="ICAIF-2026 benchmarks."
            description="Canon is built for high-assurance applications. In benchmark evaluations executed under Python 3.14, Canon demonstrates sub-millisecond execution times, proving that governance verification introduces negligible overhead."
          />

          <div className="mt-12 overflow-x-auto border border-line scroll-fade-x">
            <table className="w-full min-w-[720px] border-collapse text-left">
              <thead>
                <tr className="border-b border-line bg-ink-3/40">
                  {["Operation", "Mean", "P95", "P99", "Throughput"].map(
                    (label, i) => (
                      <th
                        key={label}
                        className={`px-5 py-3.5 font-mono text-[9.5px] font-medium uppercase tracking-[0.16em] text-faint ${
                          i === 0 ? "" : "text-right"
                        }`}
                      >
                        {label}
                      </th>
                    )
                  )}
                </tr>
              </thead>
              <tbody>
                {BENCHMARKS.map((row) => (
                  <tr
                    key={row.operation}
                    className="border-b border-line/70 last:border-b-0"
                  >
                    <td className="px-5 py-4 text-[13px] text-bone-dim">
                      {row.operation}
                    </td>
                    <td className="px-5 py-4 text-right font-mono text-[12px] text-muted">
                      {row.mean}
                    </td>
                    <td className="px-5 py-4 text-right font-mono text-[12px] text-muted">
                      {row.p95}
                    </td>
                    <td className="px-5 py-4 text-right font-mono text-[12px] text-muted">
                      {row.p99}
                    </td>
                    <td className="px-5 py-4 text-right font-mono text-[12px] text-muted">
                      {row.throughput}
                    </td>
                  </tr>
                ))}
                <tr className="bg-bone/[0.03]">
                  <td className="px-5 py-4 text-[13px] font-semibold text-bone">
                    End-to-end pipeline
                  </td>
                  <td className="px-5 py-4 text-right font-mono text-[12px] text-brass-300">
                    490.10 µs
                  </td>
                  <td className="px-5 py-4 text-right font-mono text-[12px] text-brass-300">
                    734.20 µs
                  </td>
                  <td className="px-5 py-4 text-right font-mono text-[12px] text-brass-300">
                    1,112.60 µs
                  </td>
                  <td className="px-5 py-4 text-right font-mono text-[12px] text-brass-300">
                    2,040.4 /s
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-8 grid gap-6 border-t border-line pt-8 md:grid-cols-[10rem_minmax(0,1fr)] md:gap-10">
            <Eyebrow line={false}>Case validation</Eyebrow>
            <p className="max-w-3xl text-sm leading-relaxed text-muted">
              During internal testing, Canon successfully tracked modifications
              to the EU AI Act between draft versions, identifying 14 new
              obligations and 3 modified requirements. It generated a
              cryptographically signed evidence package and pushed the updated
              policy compilation to connected Anchor instances within 490µs
              end-to-end latency.
            </p>
          </div>
        </Section>

        {/* Problem / solution */}
        <Section bordered>
          <div className="grid gap-px border border-line bg-line md:grid-cols-2">
            <div className="bg-ink p-8 md:p-10">
              <Eyebrow index="§ 02">The problem</Eyebrow>
              <h2 className="display mt-6 text-[clamp(1.6rem,2.6vw,2.2rem)]">
                Manual policy tracking is non-deterministic.
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-muted">
                Regulations, organizational policies, and industry security
                frameworks (e.g. NIST, OWASP, EU AI Act) change over time.
                Organizations cannot manually watch dozens of repositories and
                document sites. When frameworks evolve, there is no verification
                that the code runtime actually matches the updated compliance
                guidelines, introducing regulatory drift and systemic exposure.
              </p>
            </div>
            <div className="bg-ink-3/50 p-8 md:p-10">
              <Eyebrow index="§ 03">The solution</Eyebrow>
              <h2 className="display mt-6 text-[clamp(1.6rem,2.6vw,2.2rem)]">
                Continuous governance integrity verification.
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-muted">
                Canon monitors and fetches external policy definitions,
                generates evidence packages showing rules
                added/removed/modified, and logs all changes into a
                tamper-evident, hash-chained ledger.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                No policy moves to execution without structured evidence and
                explicit, cryptographically signed author approvals.
              </p>
            </div>
          </div>
        </Section>

        {/* Flow */}
        <Section bordered tone="raised">
          <SectionHead
            index="§ 04"
            eyebrow="Governance supply chain"
            title="How Canon integrates into the AnimusLab stack."
          />

          <div className="mt-12 grid gap-px border border-line bg-line md:grid-cols-5">
            {FLOW.map((step, i) => (
              <Link
                key={step.step}
                href={step.href}
                className="group flex flex-col justify-between bg-ink p-6 transition-colors hover:bg-ink-3/70"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[10px] tracking-[0.14em] text-brass-400">
                      {step.step}
                    </span>
                    {i < FLOW.length - 1 && (
                      <span
                        aria-hidden
                        className="font-mono text-[11px] text-line-strong"
                      >
                        →
                      </span>
                    )}
                  </div>
                  <h3 className="mt-5 font-display text-lg leading-tight text-bone transition-colors group-hover:text-brass-200">
                    {step.name}
                  </h3>
                  <p className="mt-2 text-[12.5px] leading-relaxed text-muted">
                    {step.body}
                  </p>
                </div>
                <span className="mt-6 font-mono text-[9px] uppercase tracking-[0.1em] text-faint transition-colors group-hover:text-brass-300">
                  Read more →
                </span>
              </Link>
            ))}
          </div>
        </Section>

        {/* Principles */}
        <Section bordered>
          <SectionHead
            index="§ 05"
            eyebrow="Design principles"
            title="Three commitments."
          />
          <div className="mt-12 grid gap-px border border-line bg-line md:grid-cols-3">
            {PRINCIPLES.map((principle, i) => (
              <div key={principle.title} className="bg-ink p-7 md:p-8">
                <span className="font-mono text-[10px] tracking-[0.14em] text-brass-400">
                  0{i + 1}
                </span>
                <h3 className="mt-5 font-display text-xl leading-snug text-bone">
                  {principle.title}
                </h3>
                <p className="mt-3 text-[13px] leading-relaxed text-muted">
                  {principle.body}
                </p>
              </div>
            ))}
          </div>
        </Section>

        {/* Institutional */}
        <Section bordered tone="quiet">
          <Panel className="flex flex-col gap-6 p-8 md:flex-row md:items-center md:justify-between md:p-10">
            <div className="max-w-2xl">
              <Badge tone="sage">v0.1.0</Badge>
              <p className="mt-4 text-sm leading-relaxed text-bone-dim/85">
                Canon is currently in v0.1.0. We are actively seeking early
                institutional feedback and integration partners.
              </p>
            </div>
            <ArrowLink href="/collaborate">Engage with the institute</ArrowLink>
          </Panel>
        </Section>
      </main>

      <Footer />
    </div>
  );
}
