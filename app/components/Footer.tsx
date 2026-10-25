import Link from 'next/link';
import { ButtonLink, ArrowLink } from './SiteUI';

const COLUMNS = [
  {
    label: 'Research',
    links: [
      { name: 'Research archive', href: '/research' },
      { name: 'Papers & preprints', href: '/papers' },
      { name: 'Canon', href: '/canon' },
      { name: 'Research roadmap', href: '/research-roadmap' },
    ],
  },
  {
    label: 'Institution',
    links: [
      { name: 'About', href: '/about' },
      { name: 'Constitution', href: '/constitution' },
      { name: 'Development log', href: '/log' },
      { name: 'Dispatches', href: '/news' },
      { name: 'Collaborate', href: '/collaborate' },
    ],
  },
  {
    label: 'Systems',
    links: [
      { name: 'Programs', href: '/programs' },
      { name: 'Studio architecture', href: '/architecture' },
      { name: 'Anchor', href: '/anchor' },
      { name: 'Case studies', href: '/cases' },
      { name: 'Rules matrix', href: '/rules' },
    ],
  },
];

const EXTERNAL = [
  { name: 'Enterprise Hub', href: 'https://hub.animuslab.dev/login' },
  { name: 'Oversight Portal', href: 'https://oversight.animuslab.dev/oversight/login' },
  { name: 'Admin Gateway', href: 'https://admin.animuslab.dev/admin/login' },
  { name: 'GitHub', href: 'https://github.com/AnimusLab' },
  { name: 'PyPI', href: 'https://pypi.org/project/anchor-audit/' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-auto overflow-hidden border-t border-line bg-[linear-gradient(180deg,rgba(20,21,14,0.55)_0%,rgba(8,9,7,0.96)_100%)]">
      <span
        aria-hidden
        className="wordmark pointer-events-none absolute -bottom-8 right-0 select-none text-[clamp(5rem,16vw,14rem)] leading-none opacity-[0.07]"
      >
        AnimusLab
      </span>
      <div className="shell relative z-10 py-14 md:py-20">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
          <div>
            <div className="flex items-center gap-3">
              <span className="grid h-7 w-7 place-items-center border border-line-strong text-brass-400">
                <svg
                  viewBox="0 0 24 24"
                  className="h-3.5 w-3.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  aria-hidden
                >
                  <rect x="3.25" y="3.25" width="17.5" height="17.5" />
                  <path d="M12 6.5v11M8 10h8M8 14h8" />
                </svg>
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                AnimusLab / Est. 2026
              </span>
            </div>

            <p className="display mt-7 max-w-lg text-[clamp(1.9rem,3.2vw,2.8rem)]">
              Systems that remain legible under scrutiny.
            </p>

            <p className="mt-5 max-w-md text-sm leading-relaxed text-muted">
              An independent research institution building deterministic
              governance, reasoning infrastructure, and trust observability for
              intelligent systems.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <ButtonLink href="/collaborate" variant="primary">
                Start a conversation
              </ButtonLink>
              <ArrowLink href="/constitution">Read the constitution</ArrowLink>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4">
            {COLUMNS.map((column) => (
              <div key={column.label}>
                <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-brass-400">
                  {column.label}
                </p>
                <ul className="mt-4 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-[13px] text-muted transition-colors hover:text-bone"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div>
              <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-brass-400">
                Portals
              </p>
              <ul className="mt-4 space-y-2.5">
                {EXTERNAL.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[13px] text-muted transition-colors hover:text-bone"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-line pt-6 text-[10px] text-faint md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono uppercase tracking-[0.1em]">
            <span>© {year} AnimusLab</span>
            <span className="hidden text-line-strong sm:inline">/</span>
            <span>All rights reserved</span>
            <span className="hidden text-line-strong sm:inline">/</span>
            <span className="flex items-center gap-1.5">
              <span className="h-1 w-1 rounded-full bg-vermilion-500" aria-hidden />
              Sovereign WSS active
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono uppercase tracking-[0.1em]">
            <span>Independent · Self-funded · Publicly documented</span>
            <a
              href="https://github.com/AnimusLab"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-bone-dim"
            >
              Source ↗
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
