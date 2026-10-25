import type { Metadata } from "next";
import Header from "../components/Header";
import Footer from "../components/Footer";
import {
  ArrowLink,
  ButtonLink,
  Badge,
  Eyebrow,
  IndexRow,
  PageHero,
  Panel,
  Section,
  SectionHead,
  StatStrip,
} from "../components/SiteUI";

export const metadata: Metadata = {
  title: "About AnimusLab",
  description:
    "AnimusLab is an independent research institute exploring governance systems, constitutional architectures, institutional AI, and reasoning infrastructure.",
  alternates: {
    canonical: "/about",
  },
};

const QUESTIONS = [
  "How are decisions governed?",
  "How are actions constrained?",
  "How are failures audited?",
  "How do institutions maintain trust in systems whose internal behaviour grows increasingly complex?",
];

const RESEARCH_AREAS = [
  {
    index: "01",
    title: "Governance systems",
    body: "Mechanisms that define, enforce, and audit intelligent behaviour — from statutory policy matrices to runtime interception.",
  },
  {
    index: "02",
    title: "Constitutional architectures",
    body: "Systems where principles remain active participants in execution rather than preamble text.",
  },
  {
    index: "03",
    title: "Reasoning infrastructure",
    body: "Representations and architectures that support reliable, inspectable, domain-agnostic reasoning.",
  },
  {
    index: "04",
    title: "Institutional AI",
    body: "Research into accountability, trust, provenance, and the governance requirements institutions actually carry.",
  },
];

const PROGRAMS = [
  {
    index: "01",
    title: "Anchor",
    subtitle: "Deterministic governance",
    description:
      "Research into deterministic runtime governance, capability isolation, and constitutional enforcement inside live systems.",
    href: "/anchor",
    meta: "Active system",
    tone: "sage" as const,
  },
  {
    index: "02",
    title: "ANIMUS",
    subtitle: "Reasoning program",
    description:
      "Research into reasoning systems, symbolic representations, formal verification, and domain-agnostic cognition.",
    href: "/programs",
    meta: "Research program",
    tone: "brass" as const,
  },
  {
    index: "03",
    title: "Shadow Watch",
    subtitle: "Observability program",
    description:
      "Research into continuous behavioural trust, oversight, forensic replay, and institutional confidence in autonomous systems.",
    href: "/programs",
    meta: "Research program",
    tone: "steel" as const,
  },
];

const PRINCIPLES = [
  "Truth over optics",
  "Evidence supremacy",
  "Institutional continuity beyond any individual",
  "No compromise on core invariants",
];

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        <PageHero
          eyebrow="About AnimusLab"
          title={
            <>
              Most AI research focuses on capability. We focus on what happens{" "}
              <em className="not-italic text-brass-200">after</em> capability.
            </>
          }
          lead="AnimusLab is an independent research organisation exploring governance, reasoning, and institutional infrastructure for intelligent systems."
          meta={[
            { label: "Founded", value: "2026", note: "Independent" },
            { label: "Model", value: "Self-funded", note: "No outside capital" },
            { label: "Team", value: "1 full-time", note: "Plus collaborators" },
            { label: "Mandate", value: "Long-horizon", note: "Publicly documented" },
          ]}
          actions={
            <>
              <ButtonLink href="/constitution">Read the constitution</ButtonLink>
              <ButtonLink href="/research" variant="secondary">
                Research archive
              </ButtonLink>
            </>
          }
        />

        <Section bordered tone="raised">
          <StatStrip
            items={[
              { value: "18", label: "Constitutional articles", note: "Binding invariants" },
              { value: "3", label: "Research programs", note: "Plus portfolio systems" },
              { value: "1", label: "Sovereign operator", note: "No external control" },
              { value: "∞", label: "Continuity horizon", note: "Designed past individuals" },
            ]}
          />
        </Section>

        {/* Why we exist */}
        <Section bordered>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,1fr)] lg:gap-20">
            <div className="lg:sticky lg:top-32 lg:self-start">
              <Eyebrow index="§ 01">Why we exist</Eyebrow>
              <p className="display mt-6 text-[clamp(1.8rem,2.8vw,2.6rem)]">
                Capability is no longer the only question.
              </p>
            </div>

            <div>
              <div className="max-w-2xl space-y-5 text-[1.0625rem] leading-[1.85] text-bone-dim">
                <p>
                  Artificial intelligence has entered a phase where capability
                  is no longer the only question.
                </p>
                <p>
                  Models are becoming larger. Systems are becoming more
                  autonomous. Decision making is increasingly delegated to
                  software.
                </p>
                <p>
                  Yet capability alone does not answer the questions that
                  emerge once these systems become useful.
                </p>
              </div>

              <ol className="mt-12 border-t border-line">
                {QUESTIONS.map((question, i) => (
                  <li
                    key={question}
                    className="flex items-baseline gap-6 border-b border-line py-5"
                  >
                    <span className="font-mono text-[10px] tracking-[0.14em] text-brass-400">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-display text-xl leading-snug text-bone md:text-2xl">
                      {question}
                    </span>
                  </li>
                ))}
              </ol>

              <p className="mt-10 font-display text-2xl leading-snug text-bone md:text-3xl">
                AnimusLab exists to explore those questions.
              </p>
            </div>
          </div>
        </Section>

        {/* Our view */}
        <Section bordered tone="quiet">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,1fr)] lg:gap-20">
            <div>
              <Eyebrow index="§ 02">Our view</Eyebrow>
            </div>
            <div>
              <blockquote className="max-w-4xl font-display text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.18] text-bone">
                The next decade of computing will not be defined solely by more
                capable systems. It will be defined by{" "}
                <span className="text-brass-200">governable</span> systems.
              </blockquote>

              <div className="mt-12 max-w-2xl space-y-5 border-t border-line pt-10 text-[1.0625rem] leading-[1.85] text-bone-dim">
                <p>
                  The challenge is no longer whether machines can perform
                  tasks. The challenge is whether their behaviour can be
                  understood, constrained, audited, and aligned with
                  institutional requirements.
                </p>
                <p>
                  Many existing approaches rely primarily on probabilistic
                  safeguards. We are interested in exploring deterministic
                  alternatives.
                </p>
              </div>
            </div>
          </div>
        </Section>

        {/* Research areas */}
        <Section bordered>
          <SectionHead
            index="§ 03"
            eyebrow="Research areas"
            title="Four lines of inquiry, one constraint."
            description="Each area is pursued against the same standard: the system must remain legible to an outside institution without trusting the system's own account of itself."
            aside={<ArrowLink href="/research">Research archive</ArrowLink>}
          />

          <div className="mt-14 grid gap-px border border-line bg-line sm:grid-cols-2">
            {RESEARCH_AREAS.map((area) => (
              <article
                key={area.index}
                className="group bg-ink px-7 py-9 transition-colors hover:bg-ink-3/70"
              >
                <span className="font-mono text-[10px] tracking-[0.16em] text-brass-400">
                  {area.index}
                </span>
                <h3 className="mt-6 font-display text-2xl leading-tight text-bone">
                  {area.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {area.body}
                </p>
              </article>
            ))}
          </div>
        </Section>

        {/* Programs */}
        <Section bordered tone="raised">
          <SectionHead
            index="§ 04"
            eyebrow="Research programs"
            title="Programs and active systems."
            aside={<ArrowLink href="/programs">All programs</ArrowLink>}
          />
          <div className="mt-10 border-t border-line">
            {PROGRAMS.map((program) => (
              <IndexRow key={program.index} {...program} />
            ))}
          </div>
        </Section>

        {/* Founder */}
        <Section bordered>
          <SectionHead
            index="§ 05"
            eyebrow="Founder & team"
            title="Custody, not ownership."
            description="AnimusLab is designed to outlive its founder. Continuity is treated as an engineering requirement, not an aspiration."
          />

          <div className="mt-14 grid gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:gap-16">
            <Panel className="p-8 md:p-10">
              <div className="flex flex-wrap items-center gap-3">
                <Badge tone="brass">Founder</Badge>
                <Badge>Charter custodian</Badge>
              </div>
              <h3 className="display mt-6 text-3xl md:text-4xl">
                Tanishq Dasari
              </h3>
              <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-bone-dim">
                Tanishq is the founder of AnimusLab and the creator of the
                Anchor governance engine. His work focuses on runtime
                enforcement, constitutional AI frameworks, and building
                institutions that can maintain integrity across decades.
              </p>
              <p className="mt-5 max-w-2xl border-l border-brass-500/50 pl-5 font-display text-lg italic leading-relaxed text-bone-dim/90">
                “How do we build systems that remain verifiable and governable
                even as capability scales?”
              </p>
            </Panel>

            <div className="space-y-10">
              <div>
                <Eyebrow line={false}>Current team</Eyebrow>
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  As of July 2026, AnimusLab operates as a focused, independent
                  research lab with a single full-time member. We are actively
                  seeking exceptional collaborators, researchers, and
                  institutional partners who share our commitment to long-term
                  truth-seeking infrastructure.
                </p>
                <div className="mt-6">
                  <ArrowLink href="/collaborate">Collaborate</ArrowLink>
                </div>
              </div>

              <div className="border-t border-line pt-8">
                <Eyebrow line={false}>Operating principles</Eyebrow>
                <ul className="mt-4 space-y-3">
                  {PRINCIPLES.map((principle, i) => (
                    <li
                      key={principle}
                      className="flex items-baseline gap-4 border-b border-line pb-3 text-sm text-bone-dim"
                    >
                      <span className="font-mono text-[10px] text-brass-400">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {principle}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Section>

        {/* CTA */}
        <Section bordered tone="quiet">
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <Eyebrow index="§ 06">Join AnimusLab</Eyebrow>
              <h2 className="display mt-6 text-[clamp(2rem,3.6vw,3.2rem)]">
                Serious collaboration, on institutional terms.
              </h2>
              <p className="mt-5 max-w-xl text-sm leading-relaxed text-bone-dim/80">
                We are open to academic collaborations, regulatory partnerships,
                open-source contributors, and selective enterprise pilots.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/collaborate">
                Explore collaboration
              </ButtonLink>
              <ButtonLink
                href="mailto:tan@animuslab.dev"
                variant="secondary"
                external
              >
                Direct line
              </ButtonLink>
            </div>
          </div>
        </Section>
      </main>

      <Footer />
    </div>
  );
}
