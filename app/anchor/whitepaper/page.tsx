import type { Metadata } from "next";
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
  ArrowLink,
  Badge,
  ButtonLink,
  Eyebrow,
  MetaRow,
  Panel,
} from "../../components/SiteUI";

export const metadata: Metadata = {
  title: "Whitepaper | AnimusLab",
  alternates: {
    canonical: "https://animuslab.dev/anchor/whitepaper",
  },
};

export default function AnchorWhitepaper() {
  const papers = getContent("papers");
  const paper = papers.find(
    (p) => p.slug === "anchor-deterministic-runtime-governance"
  );

  if (!paper) {
    return (
      <div className="border border-line bg-ink-2/40 p-10 text-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-faint">
          Error · Anchor whitepaper source not found.
        </p>
      </div>
    );
  }

  return (
    <div>
      {/* Masthead */}
      <header className="pb-12 md:pb-16">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(250px,320px)] lg:items-end lg:gap-16">
          <div className="reveal">
            <Eyebrow>Anchor / Technical whitepaper</Eyebrow>

            <h1 className="display mt-6 max-w-4xl text-[clamp(2.4rem,4.6vw,3.9rem)]">
              {paper.title}
            </h1>

            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[10px] uppercase tracking-[0.12em]">
              <span className="text-faint">ID {paper.id}</span>
              <span aria-hidden className="h-3 w-px bg-line-strong" />
              <span className="text-sage-300">Kernel v6.0.1</span>
              <span aria-hidden className="h-3 w-px bg-line-strong" />
              <span className="text-faint">{paper.readingTime} min read</span>
            </div>

            {paper.excerpt && (
              <p className="mt-8 max-w-3xl border-l border-brass-500 pl-6 font-display text-xl leading-relaxed text-bone-dim md:text-[1.4rem]">
                {paper.excerpt}
              </p>
            )}

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <ButtonLink
                href="/papers/AnimusLab_Anchor_SSRN_Paper.pdf"
                external
              >
                Download SSRN PDF ↓
              </ButtonLink>
              <ArrowLink href="https://doi.org/10.5281/zenodo.19734724">
                Zenodo DOI
              </ArrowLink>
            </div>
          </div>

          <div className="reveal reveal-2">
            <Panel className="p-5 md:p-6">
              <Eyebrow line={false}>Record</Eyebrow>
              <div className="mt-3">
                <MetaRow label="Author">{paper.author}</MetaRow>
                <MetaRow label="Date">{paper.date}</MetaRow>
                <MetaRow label="Reading">{paper.readingTime} minutes</MetaRow>
                <MetaRow label="Preprint">
                  <a
                    href="https://zenodo.org/records/19734724"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brass-300 underline decoration-brass-500/40 underline-offset-4 hover:decoration-brass-300"
                  >
                    SSRN / Zenodo ↗
                  </a>
                </MetaRow>
                <MetaRow label="DOI">
                  <a
                    href="https://doi.org/10.5281/zenodo.19734724"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sage-300 underline decoration-sage-500/40 underline-offset-4 hover:decoration-sage-300"
                  >
                    10.5281/zenodo.19734724 ↗
                  </a>
                </MetaRow>
                <MetaRow label="PDF">
                  <a
                    href="/papers/AnimusLab_Anchor_SSRN_Paper.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ochre-300 underline decoration-ochre-500/40 underline-offset-4 hover:decoration-ochre-300"
                  >
                    Download ↗
                  </a>
                </MetaRow>
              </div>
              <div className="mt-5 border-t border-line pt-4">
                <Badge tone="sage">Ed25519 sealed</Badge>
              </div>
            </Panel>
          </div>
        </div>
      </header>

      {/* Reader */}
      <div className="grid gap-12 border-t border-line pt-12 lg:grid-cols-[minmax(0,1fr)_minmax(180px,220px)] lg:gap-16">
        <article className="institution-content w-full min-w-0 max-w-[860px]">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              // The paper title is already the page <h1>; skip the duplicate
              // heading embedded at the top of the markdown source.
              h1() {
                return null;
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
                    <div className="no-scrollbar scroll-fade-x my-8 w-full overflow-x-auto border border-line bg-ink-2/60 px-6 py-4 text-center font-mono text-xs whitespace-nowrap text-steel-300 md:text-sm">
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
                const matchChain = /language-diagram-chain/.exec(className || "");
                const matchMermaid = /language-mermaid/.exec(className || "");

                if (matchArchitecture) return <ArchitectureDiagram />;
                if (matchRelay) return <SovereignRelayDiagram />;
                if (matchSandbox) return <DiamondCageDiagram />;
                if (matchChain) return <DecisionAuditChainDiagram />;

                if (matchMermaid) {
                  return (
                    <div className="my-8 border border-line bg-ink-2/40 p-5 md:p-6">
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
                    <pre className="no-scrollbar my-8 overflow-x-auto border border-line bg-[#050603] p-5 font-mono text-xs md:p-6 md:text-[13px]">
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

        <aside className="order-first lg:order-none lg:sticky lg:top-32 lg:self-start">
          <Eyebrow line={false}>Document</Eyebrow>
          <div className="mt-4 border-t border-line pt-4">
            {[
              ["Class", "Technical whitepaper"],
              ["Series", "Anchor / SSRN"],
              ["Kernel", "v6.0.1"],
              ["Status", "Published"],
            ].map(([label, value]) => (
              <div
                key={label}
                className="flex items-baseline justify-between gap-4 border-b border-line py-2.5 font-mono text-[10px] uppercase tracking-[0.1em]"
              >
                <span className="text-faint">{label}</span>
                <span className="text-right text-bone-dim">{value}</span>
              </div>
            ))}
          </div>

          <div className="mt-6">
            <Badge tone="steel">Anchor v6.0.1</Badge>
          </div>

          <div className="mt-6 space-y-3">
            <ArrowLink href="/anchor/research">Research archive</ArrowLink>
            <div>
              <ArrowLink href="/anchor/architecture">Architecture</ArrowLink>
            </div>
            <div>
              <ArrowLink href="/anchor/manifesto">Manifesto</ArrowLink>
            </div>
          </div>
        </aside>
      </div>

      {/* Citation */}
      <section className="mt-16 max-w-[860px] border-t border-line pt-10">
        <Eyebrow line={false}>Citation metadata</Eyebrow>
        <Panel className="mt-4 p-5 md:p-6">
          <pre className="overflow-x-auto font-mono text-[11.5px] leading-relaxed whitespace-pre-wrap text-bone-dim">
            {`${paper.author}. (${paper.date}).\n"${paper.title}".\nAnimusLab Research. DOI: ${paper.doi}`}
          </pre>
        </Panel>
      </section>
    </div>
  );
}
