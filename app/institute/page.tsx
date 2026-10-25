import type { Metadata } from "next";
import Header from "../components/Header";
import Footer from "../components/Footer";
import {
  ArrowLink,
  Badge,
  Eyebrow,
  MetaRow,
  PageHero,
  Panel,
  Section,
} from "../components/SiteUI";

export const metadata: Metadata = {
  title: "Institute Profile | AnimusLab",
  description:
    "AnimusLab is an independent systems research and engineering institution focused on reasoning, governance, and observability for intelligent systems.",
  alternates: {
    canonical: "/institute",
  },
};

const PROGRAMS = [
  {
    name: "ANIMUS",
    note: "Neuro-symbolic reasoning kernel",
    href: "/programs",
  },
  {
    name: "Anchor",
    note: "Deterministic runtime governance & auditability layer",
    href: "/anchor",
  },
  {
    name: "Shadow Watch",
    note: "Behavioural verification & institutional accountability",
    href: "/programs",
  },
];

export default function InstitutePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        <PageHero
          eyebrow="Institutional profile"
          title="AnimusLab, on the record."
          lead="A formal statement of establishment, stewardship, and program structure. This page is the canonical institutional reference."
          meta={[
            { label: "Reference", value: "INST-2026-01" },
            { label: "Established", value: "2026" },
            { label: "Status", value: "Founding stewardship" },
            { label: "Jurisdiction", value: "Independent" },
          ]}
        />

        <Section bordered tone="raised">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,340px)] lg:gap-20">
            <div className="max-w-2xl">
              <Eyebrow index="§ 01">Establishment</Eyebrow>
              <p className="display mt-6 text-[clamp(1.7rem,2.8vw,2.4rem)]">
                An independent research institute established in 2026.
              </p>
              <div className="mt-8 space-y-5 text-[1.0625rem] leading-[1.85] text-bone-dim">
                <p>
                  AnimusLab is an independent research institute established in
                  2026.
                </p>
                <p>
                  The institute currently operates under founding stewardship
                  while formal governance structures are developed.
                </p>
              </div>

              <div className="mt-12 border-t border-line pt-8">
                <h2 className="font-display text-2xl text-bone">
                  Core programs
                </h2>
                <ul className="mt-6">
                  {PROGRAMS.map((program) => (
                    <li key={program.name} className="border-b border-line">
                      <ArrowLink
                        href={program.href}
                        className="flex w-full items-baseline justify-between gap-6 py-4 normal-case tracking-normal"
                      >
                        <span className="flex flex-wrap items-baseline gap-x-4">
                          <span className="font-display text-lg text-bone">
                            {program.name}
                          </span>
                          <span className="font-sans text-xs normal-case tracking-normal text-muted">
                            {program.note}
                          </span>
                        </span>
                      </ArrowLink>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <aside className="lg:sticky lg:top-32 lg:self-start">
              <Panel className="p-6">
                <Eyebrow line={false}>Record</Eyebrow>
                <div className="mt-4">
                  <MetaRow label="Designation">Institute</MetaRow>
                  <MetaRow label="Established">2026</MetaRow>
                  <MetaRow label="Model">Independent · self-funded</MetaRow>
                  <MetaRow label="Steward">Tanishq Dasari</MetaRow>
                  <MetaRow label="Programs">3</MetaRow>
                  <MetaRow label="Charter">
                    <a
                      href="/constitution"
                      className="text-brass-300 hover:text-brass-200"
                    >
                      Constitution v1.0
                    </a>
                  </MetaRow>
                  <MetaRow label="Disclosure">
                    <Badge tone="sage">Public</Badge>
                  </MetaRow>
                </div>
              </Panel>

              <Panel className="mt-5 p-6">
                <Eyebrow line={false}>Stewardship</Eyebrow>
                <p className="mt-4 font-display text-2xl text-bone">
                  Tanishq Dasari
                </p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-brass-300">
                  Founding steward
                </p>
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  Custodian of the charter and accountable operator of the
                  institute until formal governance structures are constituted.
                </p>
              </Panel>
            </aside>
          </div>
        </Section>
      </main>

      <Footer />
    </div>
  );
}
