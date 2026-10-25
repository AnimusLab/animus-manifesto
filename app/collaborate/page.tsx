import type { Metadata } from "next";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Link from "next/link";
import {
  ButtonLink,
  Eyebrow,
  PageHero,
  Section,
  SectionHead,
} from "../components/SiteUI";

export const metadata: Metadata = {
  title: "Collaborate | AnimusLab",
  alternates: {
    canonical: "/collaborate",
  },
};

const TRACKS = [
  {
    index: "01",
    label: "Academic research",
    title: "Academic collaborations",
    body: "We partner with computer science, cryptography, and artificial intelligence departments to explore neuro-symbolic reasoning boundaries, formal verification of runtime guardrails, and compiler optimizations.",
    href: "/collaborate/academic",
    tone: "brass" as const,
  },
  {
    index: "02",
    label: "Policy & regulatory",
    title: "Regulatory discussions",
    body: "We contribute structured feedback to central banking, financial stability, and sovereign AI consultation bodies (like the Financial Stability Board) regarding deterministic policy enforcement and cryptographic auditing.",
    href: "/collaborate/regulatory",
    tone: "ochre" as const,
  },
  {
    index: "03",
    label: "Industry pilots",
    title: "Enterprise pilots",
    body: "We deploy Anchor and Canon in high-assurance financial, security, and medical agentic pipelines to validate empirical latency, security bounds, and audit trail resilience.",
    href: "/collaborate/pilots",
    tone: "sage" as const,
  },
  {
    index: "04",
    label: "Open source",
    title: "Contributors",
    body: "AnimusLab infrastructure systems are Apache-2.0 licensed. We welcome pull requests, new source adapters, compiler improvements, and policy definitions from the engineering community.",
    href: "/collaborate/contributors",
    tone: "steel" as const,
  },
];

export default function CollaboratePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        <PageHero
          eyebrow="Engagements & research partnerships"
          title="Collaborate with AnimusLab."
          lead="We are an independent AI research lab. We actively collaborate with academic labs, regulatory committees, industry pilot programs, and open-source contributors to build verifiable, deterministic safety infrastructure."
          meta={[
            { label: "Tracks", value: "04" },
            { label: "Licence", value: "Apache 2.0" },
            { label: "Engagement", value: "Direct" },
            { label: "Response", value: "Within days" },
          ]}
          actions={
            <>
              <ButtonLink href="mailto:tan@animuslab.dev?subject=AnimusLab%20-%20Collaboration%20Inquiry" external>
                Inquire via email
              </ButtonLink>
              <ButtonLink href="/institutions" variant="secondary">
                For institutions
              </ButtonLink>
            </>
          }
        />

        <Section bordered>
          <SectionHead
            index="§ 01"
            eyebrow="Collaboration tracks"
            title="Four ways to engage."
            description="Each track has a defined scope, review process, and expected commitment. We prefer a small number of serious engagements over a broad surface of shallow ones."
          />

          <div className="mt-14 grid gap-px border border-line bg-line md:grid-cols-2">
            {TRACKS.map((track) => (
              <Link
                key={track.index}
                href={track.href}
                className="group flex flex-col justify-between bg-ink p-8 transition-colors hover:bg-ink-3/70 md:p-10"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-brass-400">
                      Track {track.index}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-faint">
                      {track.label}
                    </span>
                  </div>

                  <h3 className="mt-7 font-display text-2xl leading-snug text-bone transition-colors group-hover:text-brass-200 md:text-[1.75rem]">
                    {track.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-muted">
                    {track.body}
                  </p>
                </div>

                <span className="mt-8 inline-flex items-center gap-2 border-t border-line pt-4 font-mono text-[10px] uppercase tracking-[0.12em] text-bone-dim transition-colors group-hover:text-brass-300">
                  Read track
                  <span
                    aria-hidden
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </Section>

        <Section bordered tone="raised">
          <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
            <div className="max-w-2xl">
              <Eyebrow index="§ 02">Get in touch</Eyebrow>
              <h2 className="display mt-6 text-[clamp(2rem,3.6vw,3.1rem)]">
                If it is serious, we will answer.
              </h2>
              <p className="mt-5 max-w-xl text-sm leading-relaxed text-bone-dim/80">
                If you are interested in researching, testing, or integrating
                deterministic governance systems, contact us directly.
              </p>
            </div>
            <ButtonLink href="mailto:tan@animuslab.dev?subject=AnimusLab%20-%20Collaboration%20Inquiry" external>
              Inquire via email
            </ButtonLink>
          </div>
        </Section>
      </main>

      <Footer />
    </div>
  );
}
