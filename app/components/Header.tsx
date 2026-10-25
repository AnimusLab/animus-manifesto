'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

const PRIMARY_LINKS = [
  { name: 'Research', href: '/research', match: ['/research', '/papers'] },
  { name: 'Programs', href: '/programs', match: ['/programs'] },
  { name: 'Anchor', href: '/anchor', match: ['/anchor'] },
  { name: 'Evidence', href: '/cases', match: ['/cases', '/rules'] },
  { name: 'Institute', href: '/about', match: ['/about', '/institute', '/constitution', '/collaborate'] },
];

const MENU_GROUPS = [
  {
    label: 'Research',
    links: [
      { name: 'Research archive', href: '/research', note: 'Publications, notes & status' },
      { name: 'Papers & preprints', href: '/papers', note: 'Academic output' },
      { name: 'Canon', href: '/canon', note: 'Governance integrity engine' },
      { name: 'Research roadmap', href: '/research-roadmap', note: 'Programs & horizons' },
    ],
  },
  {
    label: 'Evidence',
    links: [
      { name: 'Case studies', href: '/cases', note: 'Forensic incident archive' },
      { name: 'Statutory rules', href: '/rules', note: 'Machine-enforced policy matrix' },
      { name: 'For institutions', href: '/institutions', note: 'Deployment & assurance' },
    ],
  },
  {
    label: 'Institution',
    links: [
      { name: 'About AnimusLab', href: '/about', note: 'Mandate & stewardship' },
      { name: 'Constitution', href: '/constitution', note: 'Design principles & invariants' },
      { name: 'Institute profile', href: '/institute', note: 'Formal record' },
      { name: 'Development log', href: '/log', note: 'Chronology of work' },
      { name: 'Dispatches', href: '/news', note: 'Journal & announcements' },
      { name: 'Collaborate', href: '/collaborate', note: 'Research & enterprise tracks' },
    ],
  },
  {
    label: 'Systems',
    links: [
      { name: 'Programs', href: '/programs', note: 'Long-term research' },
      { name: 'Studio architecture', href: '/architecture', note: 'Portfolio topology' },
      { name: 'Anchor overview', href: '/anchor', note: 'Flagship governance engine' },
      { name: 'Anchor architecture', href: '/anchor/architecture', note: 'Sovereign topology' },
      { name: 'Anchor whitepaper', href: '/anchor/whitepaper', note: 'Technical paper' },
    ],
  },
] as const;

const PORTALS = [
  { name: 'Enterprise Hub', href: 'https://hub.animuslab.dev/login', tone: 'text-vermilion-300' },
  { name: 'Oversight Portal', href: 'https://oversight.animuslab.dev/oversight/login', tone: 'text-brass-300' },
  { name: 'Admin Gateway', href: 'https://admin.animuslab.dev/admin/login', tone: 'text-ochre-300' },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };

    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <header className="site-header sticky top-0 z-50">
        {/* Register strip */}
        <div className="border-b border-line bg-ink">
          <div className="shell flex h-9 items-center justify-between gap-6">
            <p className="truncate font-mono text-[9px] uppercase tracking-[0.18em] text-brass-500/90">
              <span className="hidden sm:inline">
                Independent systems research institute
              </span>
              <span className="sm:hidden">Research institute</span>
              <span className="mx-2 text-line-strong">/</span>
              <span className="hidden sm:inline">Est. 2026</span>
              <span className="sm:hidden">2026</span>
            </p>
            <div className="flex items-center gap-5 font-mono text-[9px] uppercase tracking-[0.16em] text-brass-500/80">
              <span className="hidden items-center gap-1.5 sm:flex">
                <span
                  className="h-1 w-1 rounded-full bg-vermilion-500 shadow-[0_0_8px_rgba(159,32,40,0.85)]"
                  aria-hidden
                />
                Systems operational
              </span>
              <a
                href="https://github.com/AnimusLab"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-bone-dim"
              >
                GitHub ↗
              </a>
            </div>
          </div>
        </div>

        {/* Masthead */}
        <div className="border-b border-line bg-ink">
          <div className="shell flex h-[4.25rem] items-center justify-between gap-5">
            <Link href="/" className="group flex items-center gap-3" aria-label="AnimusLab home">
              <span className="grid h-8 w-8 place-items-center border border-line-strong text-brass-400 transition-colors group-hover:border-brass-500/60 group-hover:text-brass-300">
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  aria-hidden
                >
                  <rect x="3.25" y="3.25" width="17.5" height="17.5" />
                  <path d="M12 6.5v11M8 10h8M8 14h8" />
                </svg>
              </span>
              <span className="wordmark text-[1.55rem] leading-none tracking-[-0.02em]">
                AnimusLab
              </span>
              <span className="hidden border-l border-line pl-3 font-mono text-[9px] uppercase leading-relaxed tracking-[0.18em] text-faint lg:block">
                Research
                <br />
                Institute
              </span>
            </Link>

            <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
              {PRIMARY_LINKS.map((link) => {
                const active = link.match.some(
                  (prefix) =>
                    pathname === prefix || pathname.startsWith(`${prefix}/`),
                );
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`relative py-2 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors ${
                      active
                        ? 'text-brass-300'
                        : 'text-brass-500 hover:text-bone'
                    }`}
                  >
                    {link.name}
                    {active && (
                      <span
                        className="absolute inset-x-0 -bottom-[1.36rem] h-[2px] bg-gradient-to-r from-transparent via-brass-400 to-transparent"
                        aria-hidden
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-2">
              <Link
                href="/collaborate"
                className="hidden border border-brass-500/35 px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.12em] text-bone-dim transition-colors hover:border-vermilion-500/80 hover:text-bone md:inline-flex"
              >
                Request briefing
              </Link>
              <button
                type="button"
                onClick={() => setOpen(true)}
                aria-label="Open site index"
                aria-expanded={open}
                className="inline-flex h-10 items-center gap-3 border border-line-strong px-4 font-mono text-[10px] uppercase tracking-[0.12em] text-bone transition-colors hover:border-brass-500/60 hover:text-brass-200"
              >
                <span>Index</span>
                <span className="flex flex-col gap-[3px]" aria-hidden>
                  <span className="block h-px w-4 bg-current" />
                  <span className="block h-px w-4 bg-current" />
                  <span className="block h-px w-2.5 bg-current" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Full index overlay */}
      {open && (
        <div
          className="fixed inset-0 z-[80] overflow-y-auto overflow-x-hidden bg-ink animate-fadeIn"
          role="dialog"
          aria-modal="true"
          aria-label="Site index"
        >
          <span
            aria-hidden
            className="overlay-ghost pointer-events-none absolute -right-6 top-[18%] z-0 select-none text-[24vw]"
          >
            INDEX
          </span>
          <div className="sticky top-0 z-10 border-b border-line bg-ink">
            <div className="shell flex h-[4.25rem] items-center justify-between gap-6">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                AnimusLab — Site Index
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="inline-flex h-10 items-center gap-3 border border-line-strong px-4 font-mono text-[10px] uppercase tracking-[0.12em] text-bone transition-colors hover:border-brass-500/60 hover:text-brass-200"
              >
                Close
                <span aria-hidden className="text-brass-400">
                  ✕
                </span>
              </button>
            </div>
          </div>

          <div className="shell relative z-10 py-12 md:py-16">
            <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-20">
              <div className="grid gap-12 sm:grid-cols-2">
                {MENU_GROUPS.map((group) => (
                  <div key={group.label}>
                    <p className="label text-brass-400">{group.label}</p>
                    <ul className="mt-5 border-t border-line">
                      {group.links.map((link) => (
                        <li key={link.href} className="border-b border-line">
                          <Link
                            href={link.href}
                            onClick={() => setOpen(false)}
                            className="group flex items-baseline justify-between gap-4 py-3.5 transition-colors"
                          >
                            <span>
                              <span className="block text-[15px] text-bone-dim transition-colors group-hover:text-bone">
                                {link.name}
                              </span>
                              <span className="mt-0.5 block font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">
                                {link.note}
                              </span>
                            </span>
                            <span
                              aria-hidden
                              className="font-mono text-xs text-faint transition-all group-hover:translate-x-1 group-hover:text-brass-400"
                            >
                              →
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <aside className="border-t border-line pt-8 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
                <p className="label text-brass-400">Sovereign portals</p>
                <ul className="mt-5 space-y-4">
                  {PORTALS.map((portal) => (
                    <li key={portal.name}>
                      <a
                        href={portal.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between gap-4 border-b border-line pb-4 font-mono text-[10px] uppercase tracking-[0.12em]"
                      >
                        <span className={portal.tone}>{portal.name}</span>
                        <span className="text-faint transition-colors group-hover:text-bone">
                          ↗
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>

                <div className="mt-10 border border-line bg-ink-2/60 p-5">
                  <p className="label">Direct line</p>
                  <a
                    href="mailto:tan@animuslab.dev?subject=AnimusLab%20-%20Technical%20Briefing"
                    className="mt-3 block font-display text-xl leading-snug text-bone transition-colors hover:text-brass-200"
                  >
                    Request a private technical briefing
                  </a>
                  <p className="mt-3 text-xs leading-relaxed text-muted">
                    Institutional evaluations, regulatory review, research
                    collaboration, and enterprise pilots.
                  </p>
                  <a
                    href="mailto:tan@animuslab.dev"
                    className="mt-4 inline-block font-mono text-[10px] uppercase tracking-[0.12em] text-brass-300 hover:text-brass-200"
                  >
                    tan@animuslab.dev →
                  </a>
                </div>

                <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[9.5px] uppercase tracking-[0.12em] text-faint">
                  <a
                    href="https://pypi.org/project/anchor-audit/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-bone"
                  >
                    PyPI ↗
                  </a>
                  <a
                    href="https://github.com/AnimusLab"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-bone"
                  >
                    GitHub ↗
                  </a>
                  <Link href="/news" onClick={() => setOpen(false)} className="hover:text-bone">
                    Dispatches
                  </Link>
                </div>
              </aside>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
