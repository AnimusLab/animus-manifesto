import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import Link from "next/link";
import { getContent } from "@/lib/content";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import MermaidDiagram from "../../components/MermaidDiagram";
import {
  ArchitectureDiagram,
  SovereignRelayDiagram,
  DiamondCageDiagram,
  DecisionAuditChainDiagram,
} from "../../components/DocDiagrams";
import {
  Badge,
  ButtonLink,
  Eyebrow,
  MetaRow,
  Panel,
} from "../../components/SiteUI";

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const rules = getContent("rules");
  const rule = rules.find((r) => r.slug === slug);
  if (!rule) return {};

  return {
    title: `${rule.id}: ${rule.title} | AnimusLab Rules`,
    description: rule.excerpt || rule.title,
    alternates: {
      canonical: `/rules/${slug}`,
    },
  };
}

export default async function RuleDetailPage({ params }: Props) {
  const { slug } = await params;
  const rules = getContent("rules");
  const rule = rules.find((r) => r.slug === slug);

  if (!rule) {
    notFound();
  }

  const isProhibited = rule.category === "Prohibited Practice";

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        <div className="shell pt-10">
          <Link
            href="/rules"
            className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-faint transition-colors hover:text-brass-300"
          >
            ← Statutory rules catalog
          </Link>
        </div>

        <header className="shell border-b border-line pb-12 pt-10 md:pb-16 md:pt-14">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-16">
            <div className="reveal">
              <div className="flex flex-wrap items-center gap-3">
                <Badge tone={isProhibited ? "vermilion" : "brass"}>
                  {rule.category}
                </Badge>
                <span className="font-mono text-[10px] tracking-[0.12em] text-faint">
                  {rule.id}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-faint">
                  · {rule.jurisdiction}
                </span>
              </div>

              <h1 className="display mt-6 max-w-4xl text-[clamp(2.1rem,4.2vw,3.6rem)]">
                {rule.title}
              </h1>

              {rule.excerpt && (
                <p className="mt-6 max-w-2xl text-base leading-relaxed text-bone-dim/85">
                  {rule.excerpt}
                </p>
              )}
            </div>

            <aside className="reveal reveal-2">
              <Panel className="p-6">
                <Eyebrow line={false}>Rule record</Eyebrow>
                <div className="mt-4">
                  <MetaRow label="Statutory ref">{rule.statuteRef}</MetaRow>
                  <MetaRow label="Severity">
                    <span
                      className={
                        isProhibited ? "text-vermilion-300" : "text-brass-300"
                      }
                    >
                      {rule.severity}
                    </span>
                  </MetaRow>
                  <MetaRow label="Mitigation">
                    <span className="font-mono text-[11px] text-sage-300">
                      {rule.mitigationAction}
                    </span>
                  </MetaRow>
                  <MetaRow label="Jurisdiction">{rule.jurisdiction}</MetaRow>
                  {rule.tags?.length > 0 && (
                    <MetaRow label="Tags">
                      <span className="flex flex-wrap justify-end gap-1.5">
                        {rule.tags.map((tag) => (
                          <Badge key={tag}>{tag}</Badge>
                        ))}
                      </span>
                    </MetaRow>
                  )}
                </div>
              </Panel>
            </aside>
          </div>
        </header>

        <div className="shell py-12 md:py-16">
          <article className="institution-content max-w-none">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                // The page hero owns the <h1>; the document title in the
                // markdown becomes the opening section heading.
                h1({ children }) {
                  return <h2 style={{ marginTop: 0 }}>{children}</h2>;
                },
                pre({ children }) {
                  return <>{children}</>;
                },
                code({ className, children, ...props }) {
                  const matchArchitecture =
                    /language-diagram-architecture/.exec(className || "");
                  const matchRelay =
                    /language-diagram-relay/.exec(className || "");
                  const matchSandbox =
                    /language-diagram-sandbox/.exec(className || "");
                  const matchChain =
                    /language-diagram-chain/.exec(className || "");
                  const matchMermaid =
                    /language-mermaid/.exec(className || "");

                  if (matchArchitecture) return <ArchitectureDiagram />;
                  if (matchRelay) return <SovereignRelayDiagram />;
                  if (matchSandbox) return <DiamondCageDiagram />;
                  if (matchChain) return <DecisionAuditChainDiagram />;

                  if (matchMermaid) {
                    return (
                      <div className="my-8 border border-line bg-[#050603] p-5 md:p-6">
                        <MermaidDiagram
                          chart={String(children).replace(/\n$/, "")}
                          label="MERMAID_RULE_DIAGRAM"
                        />
                      </div>
                    );
                  }

                  const isBlock =
                    className || String(children).includes("\n");
                  if (isBlock) {
                    return (
                      <pre className="no-scrollbar my-8 overflow-x-auto border border-line bg-[#050603] p-5 font-mono text-[12.5px] leading-relaxed text-brass-200 md:p-6">
                        <code className={className} {...props}>
                          {children}
                        </code>
                      </pre>
                    );
                  }

                  return (
                    <code
                      className="border border-brass-500/15 bg-brass-500/[0.08] px-1.5 py-0.5 font-mono text-[0.86em] text-brass-200"
                      {...props}
                    >
                      {children}
                    </code>
                  );
                },
              }}
            >
              {rule.content}
            </ReactMarkdown>
          </article>

          <footer className="mt-14 flex flex-wrap gap-3 border-t border-line pt-8">
            <ButtonLink href="/rules" variant="secondary">
              ← Rules catalog
            </ButtonLink>
            <ButtonLink
              href="https://github.com/AnimusLab/Anchor/tree/main/governance"
              external
            >
              .anchor rule DSL
            </ButtonLink>
          </footer>
        </div>
      </main>

      <Footer />
    </div>
  );
}
