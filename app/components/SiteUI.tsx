import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";

/* --------------------------------------------------------------------------
   Layout primitives
   -------------------------------------------------------------------------- */

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`shell ${className}`}>{children}</div>;
}

export function Section({
  children,
  className = "",
  tone = "default",
  bordered = true,
  id,
}: {
  children: ReactNode;
  className?: string;
  tone?: "default" | "raised" | "quiet";
  bordered?: boolean;
  id?: string;
}) {
  const background =
    tone === "raised"
      ? "bg-ink-2/55"
      : tone === "quiet"
        ? "bg-ink-3/35"
        : "";

  return (
    <section
      id={id}
      className={`${bordered ? "border-t border-line" : ""} ${background} ${className}`}
    >
      <div className="shell py-20 md:py-28">{children}</div>
    </section>
  );
}

/* --------------------------------------------------------------------------
   Typographic labels
   -------------------------------------------------------------------------- */

export function Eyebrow({
  children,
  index,
  className = "",
  line = true,
}: {
  children: ReactNode;
  index?: string;
  className?: string;
  line?: boolean;
}) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {index && (
        <span className="font-mono text-[10px] font-medium tracking-[0.12em] text-brass-400">
          {index}
        </span>
      )}
      {line && <span className="h-px w-7 bg-vermilion-600/80" aria-hidden />}
      <span className="font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-muted">
        {children}
      </span>
    </div>
  );
}

export function SectionHead({
  eyebrow,
  index,
  title,
  description,
  aside,
  className = "",
}: {
  eyebrow: string;
  index?: string;
  title: ReactNode;
  description?: ReactNode;
  aside?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`flex flex-col gap-8 md:flex-row md:items-end md:justify-between ${className}`}
    >
      <div className="max-w-3xl">
        <Eyebrow index={index}>{eyebrow}</Eyebrow>
        <h2 className="display mt-5 text-[clamp(2rem,3.6vw,3.2rem)]">
          {title}
        </h2>
        {description && (
          <p className="mt-5 max-w-2xl text-[0.98rem] leading-relaxed text-bone-dim/80">
            {description}
          </p>
        )}
      </div>
      {aside && <div className="shrink-0">{aside}</div>}
    </div>
  );
}

/* --------------------------------------------------------------------------
   Painted display type helpers
   -------------------------------------------------------------------------- */

/** A two-pass brush stroke, used as a painted rule under labels. */
export function BrushStroke({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 320 24"
      className={`brush-stroke ${className}`}
      fill="none"
      aria-hidden
    >
      <path
        d="M4 15C42 9 82 18 124 13C168 8 210 4 252 9C278 12 300 15 316 11"
        stroke="#92965b"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M18 19C64 15 112 21 158 17C204 13 250 11 292 16"
        stroke="#9f2028"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  );
}

/**
 * Splits a plain-text title into words so each one can surface with a
 * restrained fade. Rich titles animate as a single painted block.
 */
export function PaintedTitle({ title }: { title: ReactNode }) {
  if (typeof title !== "string") {
    return <span className="paint-block">{title}</span>;
  }

  let index = 0;

  return (
    <>
      {title.split(/(\s+)/).map((chunk, position) => {
        if (chunk.trim() === "") return chunk;
        return (
          <span
            key={`${chunk}-${position}`}
            className="paint-word"
            style={{ "--i": index++ } as CSSProperties}
          >
            {chunk}
          </span>
        );
      })}
    </>
  );
}

/* --------------------------------------------------------------------------
   Page hero
   -------------------------------------------------------------------------- */

export interface HeroMeta {
  label: string;
  value: string;
  note?: string;
}

export function PageHero({
  eyebrow,
  title,
  lead,
  meta,
  actions,
  children,
  className = "",
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  meta?: HeroMeta[];
  actions?: ReactNode;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <section className={`shell relative overflow-hidden pb-14 pt-14 md:pb-20 md:pt-20 ${className}`}>
      <span className="hero-bloom" aria-hidden />
      <div
        className={`relative grid gap-10 ${
          meta?.length
            ? "lg:grid-cols-[minmax(0,1fr)_minmax(220px,300px)] lg:items-end lg:gap-16"
            : ""
        }`}
      >
        <div className="reveal">
          <Eyebrow>{eyebrow}</Eyebrow>
          <BrushStroke className="mt-4 h-2.5 w-24 opacity-80" />
          <h1 className="display paint-title mt-5 max-w-5xl text-[clamp(2.6rem,5.4vw,4.9rem)]">
            <PaintedTitle title={title} />
          </h1>
          {lead && (
            <p className="mt-7 max-w-2xl text-base leading-relaxed text-bone-dim/85 md:text-lg">
              {lead}
            </p>
          )}
          {actions && (
            <div className="mt-9 flex flex-wrap items-center gap-3">
              {actions}
            </div>
          )}
          {children}
        </div>

        {meta && meta.length > 0 && (
          <dl className="reveal reveal-2 border-t border-line pt-5 lg:border-l lg:border-l-brass-500/35 lg:border-t-0 lg:pl-8 lg:pt-0">
            {meta.map((item) => (
              <div
                key={item.label}
                className="flex items-baseline justify-between gap-6 border-b border-line/70 py-3 first:pt-0 last:border-b-0"
              >
                <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-faint">
                  {item.label}
                </dt>
                <dd className="text-right">
                  <span className="block font-mono text-xs text-bone">
                    {item.value}
                  </span>
                  {item.note && (
                    <span className="mt-0.5 block text-[11px] text-faint">
                      {item.note}
                    </span>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------
   Links and buttons
   -------------------------------------------------------------------------- */

type ButtonVariant = "primary" | "secondary" | "ghost";

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
  external,
}: {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
  external?: boolean;
}) {
  const classes = `btn btn-${variant} ${className}`;
  const isExternal =
    external ?? /^(https?:|mailto:|tel:)/.test(href);

  if (isExternal) {
    return (
      <a
        href={href}
        className={classes}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}

export function ArrowLink({
  href,
  children,
  external,
  className = "",
}: {
  href: string;
  children: ReactNode;
  external?: boolean;
  className?: string;
}) {
  const isExternal = external ?? /^https?:/.test(href);
  const content = (
    <>
      <span>{children}</span>
      <span aria-hidden className="text-brass-400">
        {isExternal ? "↗" : "→"}
      </span>
    </>
  );

  if (isExternal) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`link-arrow ${className}`}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={`link-arrow ${className}`}>
      {content}
    </Link>
  );
}

/* --------------------------------------------------------------------------
   Badges, stats, panels
   -------------------------------------------------------------------------- */

type Tone = "neutral" | "brass" | "sage" | "vermilion" | "ochre" | "steel" | "plum";

const TONE_CLASSES: Record<Tone, string> = {
  neutral: "border-line text-muted",
  brass: "border-brass-500/30 bg-brass-500/[0.06] text-brass-300",
  sage: "border-sage-500/30 bg-sage-500/[0.06] text-sage-300",
  vermilion: "border-vermilion-500/30 bg-vermilion-500/[0.06] text-vermilion-300",
  ochre: "border-ochre-500/30 bg-ochre-500/[0.06] text-ochre-300",
  steel: "border-steel-500/30 bg-steel-500/[0.06] text-steel-300",
  plum: "border-plum-500/30 bg-plum-500/[0.06] text-plum-300",
};

export function Badge({
  children,
  tone = "neutral",
  className = "",
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 border px-2 py-0.5 font-mono text-[9.5px] font-medium uppercase tracking-[0.12em] ${TONE_CLASSES[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

export function StatusDot({ tone = "sage" }: { tone?: Tone }) {
  const dot: Record<Tone, string> = {
    neutral: "bg-muted",
    brass: "bg-brass-400",
    sage: "bg-sage-400",
    vermilion: "bg-vermilion-400",
    ochre: "bg-ochre-400",
    steel: "bg-steel-400",
    plum: "bg-plum-400",
  };
  return (
    <span className="relative flex h-1.5 w-1.5" aria-hidden>
      <span className={`h-1.5 w-1.5 rounded-full ${dot[tone]}`} />
    </span>
  );
}

export function StatStrip({
  items,
  className = "",
}: {
  items: { value: string; label: string; note?: string }[];
  className?: string;
}) {
  return (
    <div
      className={`grid grid-cols-2 border-y border-line md:grid-cols-4 ${className}`}
    >
      {items.map((item, index) => (
        <div
          key={item.label}
          className={`border-line px-5 py-6 md:px-7 md:py-8 ${
            index >= 2 ? "border-t md:border-t-0" : ""
          } ${index % 2 === 1 ? "border-l" : ""} ${
            index > 0 ? "md:border-l" : ""
          }`}
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-faint">
            {item.label}
          </p>
          <p className="mt-3 font-display text-3xl leading-none text-bone md:text-4xl">
            {item.value}
          </p>
          {item.note && (
            <p className="mt-2 text-[11px] leading-snug text-muted">{item.note}</p>
          )}
        </div>
      ))}
    </div>
  );
}

export function Panel({
  children,
  className = "",
  interactive = false,
}: {
  children: ReactNode;
  className?: string;
  interactive?: boolean;
}) {
  return (
    <div
      className={`panel ${interactive ? "panel-interactive" : ""} ${className}`}
    >
      {children}
    </div>
  );
}

export function MetaRow({
  label,
  children,
  className = "",
}: {
  label: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`flex items-start justify-between gap-6 border-b border-line py-3 last:border-b-0 ${className}`}
    >
      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-faint">
        {label}
      </span>
      <span className="text-right text-sm text-bone-dim">{children}</span>
    </div>
  );
}

/* --------------------------------------------------------------------------
   Content index row — used for programs, portfolio, timeline
   -------------------------------------------------------------------------- */

export function IndexRow({
  index,
  title,
  subtitle,
  description,
  href,
  meta,
  tone = "brass",
  external,
}: {
  index: string;
  title: string;
  subtitle?: string;
  description: string;
  href: string;
  meta?: string;
  tone?: Tone;
  external?: boolean;
}) {
  const tones: Record<Tone, string> = {
    neutral: "text-muted",
    brass: "text-brass-300",
    sage: "text-sage-300",
    vermilion: "text-vermilion-300",
    ochre: "text-ochre-300",
    steel: "text-steel-300",
    plum: "text-plum-300",
  };

  const inner = (
    <>
      <span className="font-mono text-[10px] tracking-[0.14em] text-faint">
        {index}
      </span>
      <div className="min-w-0">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h3 className="font-display text-2xl leading-tight text-bone transition-colors group-hover:text-brass-200 md:text-[1.7rem]">
            {title}
          </h3>
          {subtitle && (
            <span className={`font-mono text-[10px] uppercase tracking-[0.14em] ${tones[tone]}`}>
              {subtitle}
            </span>
          )}
        </div>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
          {description}
        </p>
      </div>
      <div className="col-start-2 row-start-2 flex items-center justify-between gap-4 md:col-start-3 md:row-start-1 md:justify-end">
        {meta && (
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-faint">
            {meta}
          </span>
        )}
        <span
          aria-hidden
          className="font-mono text-sm text-brass-400 transition-transform duration-200 group-hover:translate-x-1"
        >
          {external ? "↗" : "→"}
        </span>
      </div>
    </>
  );

  const className =
    "group grid grid-cols-[2.5rem_minmax(0,1fr)] items-start gap-x-4 gap-y-4 border-b border-line py-6 transition-colors hover:bg-bone/[0.02] md:grid-cols-[3.5rem_minmax(0,1fr)_auto] md:items-center md:gap-6 md:px-2";

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {inner}
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {inner}
    </Link>
  );
}
