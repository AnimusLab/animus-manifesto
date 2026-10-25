import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getContent } from "@/lib/content";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import MermaidDiagram from "../../components/MermaidDiagram";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import {
  ArchitectureDiagram,
  SovereignRelayDiagram,
  DiamondCageDiagram,
  DecisionAuditChainDiagram,
} from "../../components/DocDiagrams";
import {
  ArrowLink,
  Badge,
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
  const papers = getContent("papers");
  const paper = papers.find((p) => p.slug === slug);
  if (!paper) return {};

  return {
    title: `${paper.title} | AnimusLab Research`,
    description: paper.excerpt,
    alternates: {
      canonical: `/papers/${slug}`,
    },
  };
}

export default async function PaperPage({ params }: Props) {
  const { slug } = await params;

  const papers = getContent("papers");
  const paper = papers.find((p) => p.slug === slug);

  if (!paper) {
    notFound();
  }

  const isAnchorPaper =
    paper.slug.includes("anchor") ||
    paper.tags.some(
      (tag) =>
        tag.toLowerCase().includes("anchor") ||
        tag.toLowerCase().includes("governance")
    );

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        <div className="shell pt-10">
          <Link
            href="/papers"
            className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-faint transition-colors hover:text-brass-300"
          >
            ← Papers & preprints
          </Link>
        </div>

        <header className="shell border-b border-line pb-12 pt-10 md:pb-16 md:pt-14">
          <div className="mx-auto max-w-4xl">
            <Eyebrow>{paper.category || "Research paper"}</Eyebrow>
            <h1 className="display mt-6 text-[clamp(2.2rem,4.6vw,3.9rem)]">
              {paper.title}
            </h1>
            <div className="mt-7 flex flex-wrap items-baseline gap-x-6 gap-y-2">
              <span className="text-base text-bone">{paper.author}</span>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-faint">
                Founder · AnimusLab Research
              </span>
            </div>
            {paper.excerpt && (
              <p className="mt-8 max-w-3xl border-l border-brass-500/50 pl-6 text-lg leading-relaxed text-bone-dim">
                {paper.excerpt}
              </p>
            )}
          </div>
        </header>

        <div className="shell py-12 md:py-16">
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[minmax(0,1fr)_260px] lg:gap-16">
            <div className="min-w-0">
              <article className="institution-content">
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
                    p({ children, ...props }) {
                      const firstChild = Array.isArray(children)
                        ? children[0]
                        : children;
                      const isMath =
                        typeof firstChild === "string" &&
                        firstChild.trim().startsWith("$$");
                      if (isMath) {
                        return (
                          <div className="no-scrollbar scroll-fade-x my-8 w-full overflow-x-auto whitespace-nowrap border border-line bg-[#050603] px-6 py-4 text-center font-mono text-[12px] text-brass-200">
                            {children}
                          </div>
                        );
                      }
                      return <p {...props}>{children}</p>;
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
                              label="MERMAID_CHART"
                            />
                          </div>
                        );
                      }

                      const isBlock =
                        className || String(children).includes("\n");
                      if (isBlock) {
                        return (
                          <pre className="no-scrollbar my-8 overflow-x-auto border border-line bg-[#050603] p-5 font-mono text-[12.5px] leading-relaxed md:p-6">
                            <code className={className} {...props}>
                              {children}
                            </code>
                          </pre>
                        );
                      }

                      return (
                        <code className={className} {...props}>
                          {children}
                        </code>
                      );
                    },
                  }}
                >
                  {paper.content}
                </ReactMarkdown>
              </article>

              <section className="mt-16 border-t border-line pt-8">
                <Eyebrow line={false}>Citation</Eyebrow>
                <div className="mt-4 font-mono text-[13px] leading-8 text-bone-dim">
                  {paper.author}. ({paper.date}).<br />
                  <span className="italic text-bone">{paper.title}</span>.
                  <br />
                  AnimusLab Research.
                  <br />
                  DOI: {paper.doi}
                </div>
              </section>
            </div>

            <aside>
              <div className="lg:sticky lg:top-32">
                <Panel className="p-6">
                  <Eyebrow line={false}>Record</Eyebrow>
                  <div className="mt-4">
                    <MetaRow label="Publication ID">{paper.id}</MetaRow>
                    <MetaRow label="Published">{paper.date}</MetaRow>
                    {paper.updated && (
                      <MetaRow label="Updated">{paper.updated}</MetaRow>
                    )}
                    {paper.version && (
                      <MetaRow label="Version">v{paper.version}</MetaRow>
                    )}
                    <MetaRow label="Reading time">
                      {paper.readingTime} min
                    </MetaRow>
                    <MetaRow label="Category">{paper.category}</MetaRow>
                    {paper.doi && (
                      <MetaRow label="DOI">
                        <a
                          href={`https://doi.org/${paper.doi}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="break-all font-mono text-[11px] text-brass-300 hover:text-brass-200"
                        >
                          {paper.doi}
                        </a>
                      </MetaRow>
                    )}
                  </div>

                  {paper.tags.length > 0 && (
                    <div className="mt-5 border-t border-line pt-5">
                      <Eyebrow line={false}>Topics</Eyebrow>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {paper.tags.map((tag) => (
                          <Badge key={tag}>{tag}</Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="mt-5 flex flex-col gap-3 border-t border-line pt-5">
                    {paper.pdf && (
                      <ArrowLink href={paper.pdf} external>
                        Download PDF
                      </ArrowLink>
                    )}
                    {paper.github && (
                      <ArrowLink href={paper.github} external>
                        Source repository
                      </ArrowLink>
                    )}
                    {isAnchorPaper && (
                      <ArrowLink href="/anchor">Anchor program</ArrowLink>
                    )}
                  </div>
                </Panel>
              </div>
            </aside>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
