import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getContent } from "@/lib/content";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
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
  const notes = getContent("notes");
  const note = notes.find((n) => n.slug === slug);
  if (!note) return {};

  return {
    title: `${note.title} | AnimusLab Research`,
    description: note.excerpt,
    alternates: {
      canonical: `/research/${slug}`,
    },
  };
}

export default async function ResearchNotePage({ params }: Props) {
  const { slug } = await params;

  const notes = getContent("notes");
  const note = notes.find((n) => n.slug === slug);

  if (!note) {
    notFound();
  }

  const isAnchorNote =
    note.slug.includes("anchor") ||
    note.tags?.some(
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
            href="/research"
            className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-faint transition-colors hover:text-brass-300"
          >
            ← Research archive
          </Link>
        </div>

        <header className="shell border-b border-line pb-12 pt-10 md:pb-16 md:pt-14">
          <div className="mx-auto max-w-4xl">
            <Eyebrow>Research note</Eyebrow>
            <h1 className="display mt-6 text-[clamp(2.1rem,4.4vw,3.7rem)]">
              {note.title}
            </h1>
            <div className="mt-7 flex flex-wrap items-baseline gap-x-6 gap-y-2">
              <span className="text-base text-bone">
                {note.author || "AnimusLab"}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-faint">
                Research Division
              </span>
            </div>
            {note.excerpt && (
              <p className="mt-8 max-w-3xl border-l border-brass-500/50 pl-6 text-lg leading-relaxed text-bone-dim">
                {note.excerpt}
              </p>
            )}
          </div>
        </header>

        <div className="shell py-12 md:py-16">
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[minmax(0,1fr)_260px] lg:gap-16">
            <article className="institution-content min-w-0">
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
                      <code className={className} {...props}>
                        {children}
                      </code>
                    );
                  },
                }}
              >
                {note.content}
              </ReactMarkdown>
            </article>

            <aside>
              <div className="lg:sticky lg:top-32">
                <Panel className="p-6">
                  <Eyebrow line={false}>Record</Eyebrow>
                  <div className="mt-4">
                    <MetaRow label="Note ID">{note.id}</MetaRow>
                    <MetaRow label="Published">{note.date}</MetaRow>
                    <MetaRow label="Author">
                      {note.author || "AnimusLab"}
                    </MetaRow>
                    <MetaRow label="Division">Research Division</MetaRow>
                  </div>

                  {note.tags?.length > 0 && (
                    <div className="mt-5 border-t border-line pt-5">
                      <Eyebrow line={false}>Tags</Eyebrow>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {note.tags.map((tag) => (
                          <Badge key={tag}>{tag}</Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="mt-5 flex flex-col gap-3 border-t border-line pt-5">
                    {isAnchorNote && <ArrowLink href="/anchor">Anchor program</ArrowLink>}
                    <ArrowLink href="/research">Research archive</ArrowLink>
                    <ArrowLink href="/research/index">Publication catalog</ArrowLink>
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
