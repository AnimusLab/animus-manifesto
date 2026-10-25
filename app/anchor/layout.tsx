"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Header from "../components/Header";
import Footer from "../components/Footer";

const INTERNAL_LINKS = [
  { name: "Overview", href: "/anchor" },
  { name: "Manifesto", href: "/anchor/manifesto" },
  { name: "Whitepaper", href: "/anchor/whitepaper" },
  { name: "Architecture", href: "/anchor/architecture" },
  { name: "Research", href: "/anchor/research" },
  { name: "Roadmap", href: "/anchor/roadmap" },
];

const EXTERNAL_LINKS = [
  { name: "Telemetry hub", href: "https://hub.animuslab.dev" },
  { name: "Oversight portal", href: "https://oversight.animuslab.dev" },
];

export default function AnchorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      {/* Product masthead */}
      <div className="border-b border-line bg-[linear-gradient(120deg,rgba(146,150,91,0.1)_0%,rgba(8,9,7,0.2)_60%)]">
        <div className="shell flex flex-col gap-5 py-7 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-brass-400">
                Anchor / Governance engine
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[9.5px] uppercase tracking-[0.12em] text-vermilion-300">
                <span
                  className="h-1 w-1 rounded-full bg-vermilion-500 shadow-[0_0_8px_rgba(159,32,40,0.8)]"
                  aria-hidden
                />
                v6.0.1
              </span>
            </div>
            <p className="display mt-3 text-2xl leading-tight text-bone md:text-3xl">
              Anchor Governance Infrastructure
            </p>
            <p className="mt-2 max-w-2xl text-[13px] leading-relaxed text-muted">
              Deterministic runtime capability resolution, Abstract Syntax Tree
              validation, and isolation boundaries for autonomous systems.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href="https://pypi.org/project/anchor-audit/"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-sage-500/30 bg-sage-500/[0.06] px-3 py-2 font-mono text-[9.5px] uppercase tracking-[0.1em] text-sage-300 transition-colors hover:border-sage-500/60 hover:text-sage-200"
            >
              PyPI · v6.0.1 ↗
            </a>
            <a
              href="https://github.com/AnimusLab/Anchor"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-line-strong px-3 py-2 font-mono text-[9.5px] uppercase tracking-[0.1em] text-bone-dim transition-colors hover:border-brass-500/60 hover:text-brass-200"
            >
              GitHub ↗
            </a>
          </div>
        </div>
      </div>

      {/* Sub-navigation */}
      <nav
        aria-label="Anchor sections"
        className="sticky top-[104px] z-40 border-b border-line bg-ink"
      >
        <div className="shell">
          <div className="no-scrollbar scroll-fade-x flex items-center gap-6 overflow-x-auto py-3.5">
            {INTERNAL_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative shrink-0 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.12em] transition-colors ${
                    active
                      ? "text-brass-300"
                      : "text-muted hover:text-bone"
                  }`}
                >
                  {link.name}
                  {active && (
                    <span
                      className="absolute inset-x-0 -bottom-[0.92rem] h-[2px] bg-gradient-to-r from-transparent via-brass-400 to-transparent"
                      aria-hidden
                    />
                  )}
                </Link>
              );
            })}

            <span
              className="hidden h-3 w-px shrink-0 bg-line-strong md:block"
              aria-hidden
            />

            <Link
              href="/"
              className="shrink-0 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.12em] text-faint transition-colors hover:text-bone-dim"
            >
              Enterprise system
            </Link>

            {EXTERNAL_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.12em] text-faint transition-colors hover:text-bone-dim"
              >
                {link.name} ↗
              </a>
            ))}
          </div>
        </div>
      </nav>

      <main className="shell w-full flex-1 py-12 md:py-16">{children}</main>

      <Footer />
    </div>
  );
}
