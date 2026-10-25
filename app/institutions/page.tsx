import type { Metadata } from "next";
import Header from "../components/Header";
import Footer from "../components/Footer";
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
  title: "For Institutions | AnimusLab",
  alternates: {
    canonical: "/institutions",
  },
};

const CAPABILITIES = [
  {
    index: "01",
    title: "Sovereign relay architecture",
    body: "Raw prompts, responses, and agent actions never leave your infrastructure.",
  },
  {
    index: "02",
    title: "Cryptographic decision audit chain",
    body: "Tamper-evident, hash-chained record of every decision and approval.",
  },
  {
    index: "03",
    title: "Regulatory polyglottism",
    body: "One unified record satisfies EU AI Act, RBI, SEC, CFPA, FINOS, and other frameworks.",
  },
  {
    index: "04",
    title: "On-prem / air-gapped support",
    body: "Full deployment flexibility for the most sensitive environments.",
  },
  {
    index: "05",
    title: "Sub-second enforcement",
    body: "Suitable for high-frequency trading and real-time systems.",
  },
];

const AUDIENCE = [
  "Tier-1 investment banks and asset managers",
  "Quantitative trading funds",
  "Central banks and sovereign wealth funds",
  "Regulated fintech platforms scaling agentic workflows",
];

const STATUS = [
  "Technical preprint published on Zenodo",
  "Open-source Python package available (pip install anchor-governance)",
  "Active institutional outreach and technical evaluation program",
];

export default function InstitutionsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        <PageHero
          eyebrow="For institutional partners"
          title="Sovereign intelligence infrastructure."
          lead="Deterministic governance for agentic AI in high-stakes environments."
          meta={[
            { label: "Built for", value: "Regulated finance" },
            { label: "Deployment", value: "On-prem / sovereign" },
            { label: "Status", value: "Evaluation open" },
          ]}
          actions={
            <>
              <ButtonLink href="mailto:tan@animuslab.dev?subject=Anchor%20Institutional%20Review" external>
                Request a review
              </ButtonLink>
              <ButtonLink href="/anchor" variant="secondary">
                Anchor overview
              </ButtonLink>
            </>
          }
        />

        <Section bordered>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,1fr)] lg:gap-20">
            <div className="lg:sticky lg:top-32 lg:self-start">
              <Eyebrow index="§ 01">The premise</Eyebrow>
              <p className="display mt-6 text-[clamp(1.8rem,2.8vw,2.6rem)]">
                Verification over probabilistic trust.
              </p>
            </div>
            <div className="max-w-2xl space-y-5 text-[1.0625rem] leading-[1.85] text-bone-dim">
              <p>
                As financial institutions, sovereign funds, and regulated
                enterprises increasingly deploy autonomous agents, the need for
                verifiable, auditable, and cryptographically enforceable
                governance has become critical.
              </p>
              <p>
                Anchor provides a production-ready runtime governance layer that
                gives institutions mathematical guarantees instead of
                probabilistic trust.
              </p>
            </div>
          </div>
        </Section>

        <Section bordered tone="raised">
          <SectionHead
            index="§ 02"
            eyebrow="Key capabilities"
            title="What the layer actually guarantees."
            aside={<ArrowLink href="/anchor/architecture">Architecture</ArrowLink>}
          />
          <div className="mt-14 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {CAPABILITIES.map((capability) => (
              <article
                key={capability.index}
                className="bg-ink px-7 py-9 transition-colors hover:bg-ink-3/70"
              >
                <span className="font-mono text-[10px] tracking-[0.16em] text-brass-400">
                  {capability.index}
                </span>
                <h3 className="mt-6 font-display text-xl leading-snug text-bone">
                  {capability.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {capability.body}
                </p>
              </article>
            ))}
            <article className="flex flex-col justify-between bg-ink px-7 py-9">
              <div>
                <Badge tone="sage">Evaluation</Badge>
                <h3 className="mt-6 font-display text-xl leading-snug text-bone">
                  Reference walkthrough
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Private technical review, governance assessment, or scoped
                  pilot with the founding team.
                </p>
              </div>
              <div className="mt-6">
                <ArrowLink href="/collaborate">Engagement tracks</ArrowLink>
              </div>
            </article>
          </div>
        </Section>

        <Section bordered>
          <div className="grid gap-12 md:grid-cols-2 md:gap-16">
            <div>
              <Eyebrow index="§ 03">Who this is for</Eyebrow>
              <ul className="mt-8 border-t border-line">
                {AUDIENCE.map((item, i) => (
                  <li
                    key={item}
                    className="flex items-baseline gap-5 border-b border-line py-4 text-[15px] text-bone-dim"
                  >
                    <span className="font-mono text-[10px] text-brass-400">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <Eyebrow index="§ 04">Current status</Eyebrow>
              <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.16em] text-faint">
                As of June 2026
              </p>
              <ul className="mt-4 border-t border-line">
                {STATUS.map((item) => (
                  <li
                    key={item}
                    className="flex items-baseline gap-4 border-b border-line py-4 text-[15px] text-bone-dim"
                  >
                    <span
                      className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-sage-400"
                      aria-hidden
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        <Section bordered tone="quiet">
          <Panel className="flex flex-col gap-8 p-8 md:flex-row md:items-center md:justify-between md:p-10">
            <div className="max-w-xl">
              <Eyebrow line={false}>Direct engagement</Eyebrow>
              <h2 className="display mt-5 text-[clamp(1.6rem,2.6vw,2.3rem)]">
                Interested in a governance assessment or research collaboration?
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                Reach out directly to arrange a private technical reference
                walkthrough, governance review, or pilot.
              </p>
            </div>
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <ButtonLink href="mailto:tan@animuslab.dev?subject=Anchor%20Institutional%20Review" external>
                Contact us
              </ButtonLink>
              <ButtonLink href="/cases" variant="secondary">
                Case studies
              </ButtonLink>
            </div>
          </Panel>
        </Section>
      </main>

      <Footer />
    </div>
  );
}
