interface InstitutionSidebarProps {
  id: string;
  author?: string;
  date?: string;
  doi?: string;
  pdf?: string;
  github?: string;
  tags?: string[];
}

export default function InstitutionSidebar({
  id,
  author,
  date,
  doi,
  pdf,
  github,
  tags,
}: InstitutionSidebarProps) {
  return (
    <aside className="w-full shrink-0 lg:w-[260px]">
      <div className="sticky top-32">
        <p className="mb-8 font-mono text-[10px] uppercase tracking-[0.18em] text-faint">
          {id}
        </p>

        <div className="space-y-8">
          {author && (
            <div>
              <p className="institution-meta-label">Author</p>
              <p className="text-bone">{author}</p>
            </div>
          )}

          {date && (
            <div>
              <p className="institution-meta-label">Published</p>
              <p className="text-bone">{date}</p>
            </div>
          )}

          {doi && (
            <div>
              <p className="institution-meta-label">DOI</p>
              <p className="break-all font-mono text-[11.5px] text-bone-dim">{doi}</p>
            </div>
          )}

          {tags && tags.length > 0 && (
            <div>
              <p className="institution-meta-label">Topics</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-line px-2 py-1 font-mono text-[9.5px] uppercase tracking-[0.08em] text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {(pdf || github) && (
            <div>
              <p className="institution-meta-label">Resources</p>
              <div className="mt-3 flex flex-col gap-2.5">
                {pdf && (
                  <a
                    href={pdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-arrow"
                  >
                    PDF
                    <span aria-hidden className="text-brass-400">↗</span>
                  </a>
                )}

                {github && (
                  <a
                    href={github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-arrow"
                  >
                    GitHub
                    <span aria-hidden className="text-brass-400">↗</span>
                  </a>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
