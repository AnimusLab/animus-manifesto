import type { Metadata } from "next";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Link from "next/link";
import { getContent, ContentItem } from "@/lib/content";
import { ArrowLink, Badge, PageHero, Section } from "../components/SiteUI";

export const metadata: Metadata = {
  title: "Engineering Journal & News | AnimusLab",
  alternates: {
    canonical: "/news",
  },
};

export default function NewsIndexPage() {
  const dispatches = getContent("dispatches");

  dispatches.sort(
    (a, b) =>
      new Date(b.date || "").getTime() - new Date(a.date || "").getTime()
  );

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        <PageHero
          eyebrow="Dispatches"
          title="Engineering journal & lab notebook."
          lead="Updates, release notes, research progress, and development dispatches from the AnimusLab team."
          meta={[
            { label: "Entries", value: String(dispatches.length) },
            { label: "Order", value: "Newest first" },
            { label: "Access", value: "Public" },
          ]}
        />

        <Section bordered>
          {dispatches.length === 0 ? (
            <p className="font-mono text-sm text-muted">No dispatches found.</p>
          ) : (
            <div className="border-t border-line">
              {dispatches.map((item: ContentItem) => (
                <article
                  key={item.slug}
                  className="group grid gap-5 border-b border-line py-9 md:grid-cols-[10rem_minmax(0,1fr)] md:gap-12 md:py-11"
                >
                  <div>
                    <time className="font-mono text-[10px] uppercase tracking-[0.14em] text-brass-400">
                      {item.date}
                    </time>
                    {item.category && (
                      <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.12em] text-faint">
                        {item.category}
                      </p>
                    )}
                  </div>

                  <div>
                    <h2 className="font-display text-2xl leading-snug text-bone transition-colors group-hover:text-brass-200 md:text-[1.9rem]">
                      <Link href={`/news/${item.slug}`}>{item.title}</Link>
                    </h2>

                    {item.excerpt && (
                      <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted">
                        {item.excerpt}
                      </p>
                    )}

                    {item.tags.length > 0 && (
                      <div className="mt-5 flex flex-wrap gap-2">
                        {item.tags.map((tag) => (
                          <Badge key={tag}>{tag}</Badge>
                        ))}
                      </div>
                    )}

                    <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-4">
                      <ArrowLink href={`/news/${item.slug}`}>
                        Read dispatch
                      </ArrowLink>

                      {item.title.includes("Anchor") && (
                        <>
                          <a
                            href="https://pypi.org/project/anchor-audit/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-mono text-[10px] uppercase tracking-[0.1em] text-sage-300 hover:text-sage-200"
                          >
                            PyPI: anchor-audit v6.0.1 ↗
                          </a>
                          <a
                            href="https://github.com/AnimusLab/Anchor"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-mono text-[10px] uppercase tracking-[0.1em] text-faint hover:text-bone"
                          >
                            GitHub ↗
                          </a>
                          <a
                            href="https://anchor.animuslab.dev"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-mono text-[10px] uppercase tracking-[0.1em] text-faint hover:text-bone"
                          >
                            Anchor ↗
                          </a>
                        </>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </Section>
      </main>

      <Footer />
    </div>
  );
}
