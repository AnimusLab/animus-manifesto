import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getContent } from "@/lib/content";
import Link from "next/link";
import React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import YouTubePlayer from "../../components/YouTubePlayer";
import MermaidDiagram from "../../components/MermaidDiagram";
import ExportPDFButton from "../../components/ExportPDFButton";
import AnchorPlayground from "../../components/AnchorPlayground";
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
  const cases = getContent("cases");
  const item = cases.find((c) => c.slug === slug);
  if (!item) return {};

  return {
    title: `${item.title} | AnimusLab Case Studies`,
    description: item.excerpt,
    alternates: {
      canonical: `https://case.animuslab.dev/${slug}`,
    },
  };
}

export async function generateStaticParams() {
  const cases = getContent("cases");
  return cases.map((item) => ({
    slug: item.slug,
  }));
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const cases = getContent("cases");
  const item = cases.find((c) => c.slug === slug);

  if (!item) {
    notFound();
  }

  const systemLayer =
    item.systemLayer ||
    (item.slug.includes("authority")
      ? "Anchor (Runtime Enforcement)"
      : "Anchor Engine");
  const analysisType =
    item.analysisType ||
    (item.slug.includes("authority")
      ? "Historical Incident Analysis"
      : "Technical Overview");
  const domain =
    item.domain ||
    (item.slug.includes("authority") ? "Financial Markets" : "System Safety");

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1 print:py-4">
        <div className="shell pt-10 print:hidden">
          <Link
            href="/cases"
            className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-faint transition-colors hover:text-brass-300"
          >
            ← Governance archive
          </Link>
        </div>

        <header className="shell border-b border-line pb-12 pt-10 md:pb-16 md:pt-14">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-16">
            <div className="reveal">
              <Eyebrow>Case analysis · {item.id}</Eyebrow>
              <h1 className="display mt-6 max-w-4xl text-[clamp(2.1rem,4.4vw,3.7rem)]">
                {item.title}
              </h1>
              {item.excerpt && (
                <p className="mt-7 max-w-2xl border-l border-brass-500/50 pl-6 text-base leading-relaxed text-bone-dim md:text-lg">
                  {item.excerpt}
                </p>
              )}
            </div>

            <aside className="reveal reveal-2 print:hidden">
              <Panel className="p-6">
                <Eyebrow line={false}>Case record</Eyebrow>
                <div className="mt-4">
                  <MetaRow label="Case ID">{item.id}</MetaRow>
                  <MetaRow label="Published">{item.date}</MetaRow>
                  <MetaRow label="System layer">{systemLayer}</MetaRow>
                  <MetaRow label="Analysis">{analysisType}</MetaRow>
                  <MetaRow label="Domain">{domain}</MetaRow>
                  {item.tags?.length > 0 && (
                    <MetaRow label="Keywords">
                      <span className="flex flex-wrap justify-end gap-1.5">
                        {item.tags.map((tag) => (
                          <Badge key={tag}>{tag}</Badge>
                        ))}
                      </span>
                    </MetaRow>
                  )}
                </div>

                <p className="mt-5 border-t border-line pt-4 text-[12px] leading-relaxed text-muted">
                  These analyses demonstrate why runtime policy verification is
                  a foundational requirement for high-reliability systems.
                </p>

                <div className="mt-5 flex flex-col gap-3">
                  <ButtonLink
                    href={`mailto:tan@animuslab.dev?subject=Case%20${item.id}%20-%20Governance%20Assessment`}
                    variant="secondary"
                    external
                  >
                    Request review
                  </ButtonLink>
                  <ExportPDFButton />
                </div>
              </Panel>
            </aside>
          </div>
        </header>

        <div className="shell py-12 md:py-16">
          <div className="mx-auto max-w-4xl">
            <article className="institution-content">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                  pre({ children }) {
                    return <>{children}</>;
                  },
                  code({ className, children, ...props }) {
                    const matchMermaid = /language-mermaid/.exec(
                      className || ""
                    );
                    if (matchMermaid) {
                      return (
                        <div className="my-8 print:break-inside-avoid">
                          <MermaidDiagram
                            chart={String(children).trim()}
                            label="GOVERNANCE_FLOW"
                          />
                        </div>
                      );
                    }
                    const matchPlayground = /language-playground-(.*)/.exec(
                      className || ""
                    );
                    if (matchPlayground) {
                      const type = matchPlayground[1];
                      let presetIdx = 0;
                      if (type === "policy-drift") presetIdx = 1;
                      else if (type === "audit-reconstruction") presetIdx = 2;
                      else if (type === "tsb-migration") presetIdx = 3;
                      else if (type === "citibank-transfer") presetIdx = 4;
                      return (
                        <div className="my-8 print:hidden">
                          <AnchorPlayground defaultPresetIndex={presetIdx} />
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
                      <code
                        className="border border-brass-500/15 bg-brass-500/[0.08] px-1.5 py-0.5 font-mono text-[0.86em] text-brass-200"
                        {...props}
                      >
                        {children}
                      </code>
                    );
                  },
                  h1: ({ children }) => (
                    <h2 className="mb-6 mt-12 border-b border-line pb-2 font-display text-3xl leading-snug text-bone">
                      {children}
                    </h2>
                  ),
                  h2: ({ children }) => (
                    <h3 className="mb-4 mt-10 font-display text-2xl leading-snug text-bone">
                      {children}
                    </h3>
                  ),
                  h3: ({ children }) => (
                    <h4 className="mb-3 mt-8 font-sans text-base font-semibold text-bone">
                      {children}
                    </h4>
                  ),
                  hr: () => <hr className="my-10 border-line" />,
                  table: ({ children }) => (
                    <div className="my-8 overflow-x-auto border border-line scroll-fade-x">
                      <table className="w-full border-collapse text-left font-mono text-[12px]">
                        {children}
                      </table>
                    </div>
                  ),
                  thead: ({ children }) => (
                    <thead className="border-b border-line bg-ink-3/40">
                      {children}
                    </thead>
                  ),
                  th: ({ children }) => (
                    <th className="p-4 font-mono text-[10px] uppercase tracking-[0.1em] text-faint">
                      {children}
                    </th>
                  ),
                  tr: ({ children }) => (
                    <tr className="border-b border-line/70 last:border-b-0">
                      {children}
                    </tr>
                  ),
                  td: ({ children }) => (
                    <td className="p-4 leading-relaxed text-bone-dim">
                      {children}
                    </td>
                  ),
                  ul: ({ children }) => (
                    <ul className="my-4 list-disc space-y-2 pl-6">{children}</ul>
                  ),
                  ol: ({ children }) => (
                    <ol className="my-4 list-decimal space-y-2 pl-6">
                      {children}
                    </ol>
                  ),
                  li: ({ children }) => (
                    <li className="leading-relaxed text-bone-dim">
                      {children}
                    </li>
                  ),
                  blockquote({ children }) {
                    let alertType: "note" | "important" | "warning" | "tip" | "caution" | null =
                      null;
                    let found = false;

                    function recurse(node: React.ReactNode): React.ReactNode {
                      if (found) return node;

                      if (typeof node === "string") {
                        const trimmed = node.trimStart();
                        const match = trimmed.match(
                          /^\[!(IMPORTANT|NOTE|WARNING|TIP|CAUTION)\]/i
                        );
                        if (match) {
                          alertType = match[1].toLowerCase() as typeof alertType;
                          found = true;
                          const tagLength = match[0].length;
                          const startIndex = node.indexOf(match[0]);
                          const before = node.slice(0, startIndex);
                          const after = node
                            .slice(startIndex + tagLength)
                            .replace(/^\s+/, "");
                          return before + after;
                        }
                        return node;
                      }

                      if (React.isValidElement(node)) {
                        const childrenProps = (node.props as { children?: React.ReactNode }).children;
                        if (!childrenProps) return node;

                        if (Array.isArray(childrenProps)) {
                          const newChildren = [...childrenProps];
                          for (let i = 0; i < newChildren.length; i++) {
                            const res = recurse(newChildren[i]);
                            if (found) {
                              newChildren[i] = res;
                              return React.cloneElement(
                                node as React.ReactElement<{ children?: React.ReactNode }>,
                                {
                                  children: newChildren,
                                }
                              );
                            }
                          }
                        } else {
                          const res = recurse(childrenProps);
                          if (found) {
                            return React.cloneElement(
                              node as React.ReactElement<{ children?: React.ReactNode }>,
                              {
                                children: res,
                              }
                            );
                          }
                        }
                      }

                      return node;
                    }

                    const cleanNodes = React.Children.map(children, (child) =>
                      recurse(child)
                    );

                    if (alertType) {
                      let borderClass =
                        "border-l-2 border-brass-500 bg-brass-500/[0.05] text-bone-dim";
                      let label = "IMPORTANT";
                      let iconColor = "text-brass-300";

                      if (alertType === "note") {
                        borderClass =
                          "border-l-2 border-line-strong bg-bone/[0.03] text-bone-dim";
                        label = "NOTE";
                        iconColor = "text-muted";
                      } else if (alertType === "warning") {
                        borderClass =
                          "border-l-2 border-ochre-500 bg-ochre-500/[0.05] text-bone-dim";
                        label = "WARNING";
                        iconColor = "text-ochre-300";
                      } else if (alertType === "caution") {
                        borderClass =
                          "border-l-2 border-vermilion-500 bg-vermilion-500/[0.05] text-bone-dim";
                        label = "CAUTION";
                        iconColor = "text-vermilion-300";
                      } else if (alertType === "tip") {
                        borderClass =
                          "border-l-2 border-sage-500 bg-sage-500/[0.05] text-bone-dim";
                        label = "TIP";
                        iconColor = "text-sage-300";
                      }

                      return (
                        <div
                          className={`my-6 border-t border-r border-b border-line/60 p-5 print:break-inside-avoid ${borderClass}`}
                        >
                          <div
                            className={`mb-2 font-mono text-[9.5px] uppercase tracking-[0.16em] ${iconColor}`}
                          >
                            {label}
                          </div>
                          <div className="text-[14px] leading-relaxed">
                            {cleanNodes}
                          </div>
                        </div>
                      );
                    }

                    return (
                      <blockquote className="my-6 border-l border-line-strong pl-5 font-display text-lg italic leading-relaxed text-bone-dim print:break-inside-avoid">
                        {children}
                      </blockquote>
                    );
                  },
                  p({ children }) {
                    const childrenArray = React.Children.toArray(children);

                    const hasLinks = childrenArray.some((child) => {
                      if (
                        React.isValidElement(child) &&
                        child.props &&
                        (child.props as { href?: string }).href
                      ) {
                        const href = (child.props as { href?: string }).href || "";
                        return (
                          href.includes("channel=") || href.includes("title=")
                        );
                      }
                      return false;
                    });

                    const isVideoGrid =
                      hasLinks &&
                      childrenArray.every((child) => {
                        if (typeof child === "string") {
                          return !child.trim();
                        }
                        if (React.isValidElement(child)) {
                          const href =
                            (child.props as { href?: string })?.href || "";
                          return (
                            href.includes("channel=") || href.includes("title=")
                          );
                        }
                        return false;
                      });

                    if (isVideoGrid) {
                      return (
                        <div className="my-8 grid grid-cols-1 gap-6 md:grid-cols-2">
                          {childrenArray.filter((child) => {
                            if (typeof child === "string" && !child.trim())
                              return false;
                            return true;
                          })}
                        </div>
                      );
                    }

                    return (
                      <p className="mb-6 leading-[1.85] text-bone-dim">
                        {children}
                      </p>
                    );
                  },
                  a({ href, children, ...props }) {
                    if (!href) {
                      return <a {...props}>{children}</a>;
                    }

                    const isVideo =
                      href.includes("channel=") || href.includes("title=");
                    if (isVideo) {
                      try {
                        const url = new URL(href);
                        const channel = url.searchParams.get("channel") || "";
                        const title = url.searchParams.get("title") || "";
                        const notes = url.searchParams.get("notes") || "";

                        let videoId = "";
                        if (
                          href.includes("youtube.com") ||
                          href.includes("youtu.be")
                        ) {
                          if (url.hostname.includes("youtu.be")) {
                            videoId = url.pathname.slice(1);
                          } else if (href.includes("/shorts/")) {
                            const parts = url.pathname.split("/");
                            videoId = parts[parts.length - 1];
                          } else {
                            videoId = url.searchParams.get("v") || "";
                          }
                        }

                        return (
                          <YouTubePlayer
                            url={href}
                            videoId={videoId || undefined}
                            channel={channel}
                            title={title}
                            notes={notes}
                          />
                        );
                      } catch (e) {
                        console.error(
                          "Error parsing video URL in custom renderer:",
                          e
                        );
                      }
                    }

                    return (
                      <a
                        href={href}
                        className="text-brass-300 underline decoration-brass-500/35 underline-offset-[3px] hover:decoration-brass-300"
                        target="_blank"
                        rel="noopener noreferrer"
                        {...props}
                      >
                        {children}
                      </a>
                    );
                  },
                }}
              >
                {item.content}
              </ReactMarkdown>
            </article>

            <div className="mt-16 border border-line bg-ink-2/50 p-8 print:hidden">
              <Eyebrow line={false}>Institutional review</Eyebrow>
              <h2 className="mt-5 font-display text-2xl leading-snug text-bone">
                Interested in an institutional governance assessment?
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
                Schedule a technical review to evaluate your system&apos;s
                runtime invariants, policy compliance requirements, and audit
                verification trees.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <ButtonLink
                  href={`mailto:tan@animuslab.dev?subject=Case%20${item.id}%20-%20Governance%20Assessment`}
                  external
                >
                  Request assessment
                </ButtonLink>
                <ButtonLink href="/cases" variant="secondary">
                  Case archive
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
