import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getContent } from "@/lib/content";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { ArrowLink, Badge, Eyebrow, MetaRow, Panel } from "../../components/SiteUI";

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const dispatches = getContent("dispatches");
  const dispatch = dispatches.find((d) => d.slug === slug);
  if (!dispatch) return {};

  return {
    title: `${dispatch.title} | AnimusLab Engineering Journal`,
    description: dispatch.excerpt,
    alternates: {
      canonical: `/news/${slug}`,
    },
  };
}

export default async function NewsDispatchPage({ params }: Props) {
  const { slug } = await params;
  const dispatches = getContent("dispatches");
  const dispatch = dispatches.find((d) => d.slug === slug);

  if (!dispatch) {
    notFound();
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        <div className="shell pt-10">
          <Link
            href="/news"
            className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-faint transition-colors hover:text-brass-300"
          >
            ← Dispatches
          </Link>
        </div>

        <article>
          <header className="shell border-b border-line pb-12 pt-10 md:pb-16 md:pt-14">
            <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-16">
              <div className="reveal">
                <Eyebrow>Engineering journal · Dispatch</Eyebrow>
                <h1 className="display mt-6 max-w-4xl text-[clamp(2.2rem,4.6vw,3.9rem)]">
                  {dispatch.title}
                </h1>
                {dispatch.excerpt && (
                  <p className="mt-7 max-w-2xl text-base leading-relaxed text-bone-dim/85 md:text-lg">
                    {dispatch.excerpt}
                  </p>
                )}
              </div>

              <aside className="reveal reveal-2">
                <Panel className="p-6">
                  <div>
                    <MetaRow label="ID">{dispatch.id || "—"}</MetaRow>
                    <MetaRow label="Published">{dispatch.date}</MetaRow>
                    <MetaRow label="Category">
                      {dispatch.category ? (
                        <Badge tone="brass">{dispatch.category}</Badge>
                      ) : (
                        "Dispatch"
                      )}
                    </MetaRow>
                    {dispatch.tags && dispatch.tags.length > 0 && (
                      <MetaRow label="Tags">
                        <span className="flex flex-wrap justify-end gap-1.5">
                          {dispatch.tags.map((tag) => (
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
            <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-16">
              <div className="institution-content max-w-none">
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
                  }}
                >
                  {dispatch.content}
                </ReactMarkdown>
              </div>

              <aside className="hidden lg:block">
                <div className="sticky top-32 border-t border-line pt-5">
                  <p className="label text-brass-400">On this page</p>
                  <p className="mt-3 text-[12.5px] leading-relaxed text-faint">
                    Dispatch records are published verbatim and never
                    retroactively edited. Corrections are issued as new entries.
                  </p>
                  <div className="mt-6 flex flex-col gap-3">
                    <ArrowLink href="/news">All dispatches</ArrowLink>
                    <ArrowLink href="/log">Development log</ArrowLink>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
