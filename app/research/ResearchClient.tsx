"use client";

import React, { useState } from "react";
import { ContentItem } from "@/lib/content";
import {
  ArrowLink,
  Badge,
  Section,
  SectionHead,
} from "../components/SiteUI";

interface ResearchClientProps {
  initialOutputs: ContentItem[];
  initialNotes: ContentItem[];
  statusRows: Array<{ name: string; status: string; type: string }>;
}

function statusTone(status: string) {
  if (status === "Published" || status.includes("Released")) return "sage";
  if (status === "Submitted") return "steel";
  if (status.toLowerCase().includes("preparation")) return "ochre";
  return "brass";
}

export default function ResearchClient({
  initialOutputs,
  initialNotes,
  statusRows,
}: ResearchClientProps) {
  const [expandedSlugs, setExpandedSlugs] = useState<Record<string, boolean>>(
    {}
  );

  const toggleExpand = (slug: string) => {
    setExpandedSlugs((prev) => ({
      ...prev,
      [slug]: !prev[slug],
    }));
  };

  return (
    <>
      {/* STATUS */}
      <Section bordered tone="raised">
        <SectionHead
          index="§ 01"
          eyebrow="Active momentum"
          title="Research & systems status."
          aside={
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-faint">
              Updated continuously
            </span>
          }
        />

        <div className="mt-12 overflow-x-auto border border-line scroll-fade-x">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead>
              <tr className="border-b border-line bg-ink-3/40">
                <th className="px-6 py-3.5 font-mono text-[9.5px] font-medium uppercase tracking-[0.18em] text-faint">
                  Project / paper
                </th>
                <th className="px-6 py-3.5 font-mono text-[9.5px] font-medium uppercase tracking-[0.18em] text-faint">
                  Type
                </th>
                <th className="px-6 py-3.5 text-right font-mono text-[9.5px] font-medium uppercase tracking-[0.18em] text-faint">
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {statusRows.map((row) => (
                <tr
                  key={row.name}
                  className="border-b border-line/70 last:border-b-0"
                >
                  <td className="px-6 py-4 text-sm text-bone">{row.name}</td>
                  <td className="px-6 py-4 font-mono text-[11px] uppercase tracking-[0.08em] text-faint">
                    {row.type}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Badge tone={statusTone(row.status)}>{row.status}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      {/* OUTPUTS */}
      <Section bordered>
        <SectionHead
          index="§ 02"
          eyebrow="Publications & submissions"
          title="Dynamic outputs."
          aside={
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-faint">
              {initialOutputs.length} records
            </span>
          }
        />

        <div className="mt-12 border-t border-line">
          {initialOutputs.map((item: ContentItem) => {
            const isExpanded = !!expandedSlugs[item.slug];
            return (
              <article
                key={item.slug}
                className="border-b border-line py-8 md:py-10"
              >
                <div className="flex flex-wrap items-center gap-3">
                  {item.category && (
                    <Badge tone="brass">{item.category}</Badge>
                  )}
                  {item.date && (
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-faint">
                      {item.date}
                    </span>
                  )}
                  {item.id && (
                    <span className="font-mono text-[10px] tracking-[0.12em] text-faint">
                      {item.id}
                    </span>
                  )}
                </div>

                <h3 className="mt-4 max-w-3xl font-display text-2xl leading-snug text-bone md:text-[1.7rem]">
                  {item.title}
                </h3>

                {item.excerpt && !isExpanded && (
                  <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted">
                    {item.excerpt}
                  </p>
                )}

                {isExpanded && (
                  <div className="mt-6 max-w-3xl whitespace-pre-wrap border border-line bg-ink-2/60 p-5 font-mono text-[12.5px] leading-relaxed text-bone-dim">
                    {item.content}
                  </div>
                )}

                <div className="mt-5 flex flex-wrap gap-2">
                  {item.status && (
                    <Badge tone={statusTone(item.status)}>
                      Status: {item.status}
                    </Badge>
                  )}
                  {item.venue && <Badge>Venue: {item.venue}</Badge>}
                  {item.publisher && <Badge>Publisher: {item.publisher}</Badge>}
                  {item.doi && <Badge tone="sage">DOI: {item.doi}</Badge>}
                  <Badge>Open source</Badge>
                  <Badge>Apache 2.0</Badge>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-4">
                  <button
                    onClick={() => toggleExpand(item.slug)}
                    className="font-mono text-[10px] uppercase tracking-[0.12em] text-bone transition-colors hover:text-brass-300"
                  >
                    {isExpanded ? "Collapse brief" : "Read content / brief"}
                  </button>
                  {item.pdf && (
                    <a
                      href={item.pdf}
                      download
                      className="font-mono text-[10px] uppercase tracking-[0.12em] text-brass-300 hover:text-brass-200"
                    >
                      Download PDF
                    </a>
                  )}
                  {item.doi && (
                    <a
                      href={`https://doi.org/${item.doi}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-[10px] uppercase tracking-[0.12em] text-faint hover:text-bone"
                    >
                      DOI citation ↗
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </Section>

      {/* NOTES */}
      <Section bordered tone="quiet">
        <SectionHead
          index="§ 03"
          eyebrow="Research notes"
          title="Working notes."
          aside={
            <div className="flex items-center gap-6">
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-faint">
                {initialNotes.length} notes
              </span>
              <ArrowLink href="/research/index">Full catalog</ArrowLink>
            </div>
          }
        />

        <div className="mt-12 grid gap-px border border-line bg-line md:grid-cols-2">
          {initialNotes.map((note: ContentItem) => {
            const isExpanded = !!expandedSlugs[note.slug];
            return (
              <article
                key={note.slug}
                className="flex flex-col bg-ink p-7 md:p-8"
              >
                <div className="flex flex-wrap items-center gap-3">
                  {note.date && (
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-brass-400">
                      {note.date}
                    </span>
                  )}
                  {note.id && (
                    <span className="font-mono text-[10px] tracking-[0.12em] text-faint">
                      {note.id}
                    </span>
                  )}
                </div>

                <h3 className="mt-4 font-display text-xl leading-snug text-bone">
                  {note.title}
                </h3>

                {note.excerpt && !isExpanded && (
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {note.excerpt}
                  </p>
                )}

                {isExpanded && (
                  <div className="mt-4 whitespace-pre-wrap border border-line bg-ink-2/60 p-4 font-mono text-[12px] leading-relaxed text-bone-dim">
                    {note.content}
                  </div>
                )}

                <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-line pt-4">
                  <button
                    onClick={() => toggleExpand(note.slug)}
                    className="font-mono text-[10px] uppercase tracking-[0.12em] text-bone transition-colors hover:text-brass-300"
                  >
                    {isExpanded ? "Collapse log" : "Read content"}
                  </button>
                  {note.pdf && (
                    <a
                      href={note.pdf}
                      download
                      className="font-mono text-[10px] uppercase tracking-[0.12em] text-brass-300 hover:text-brass-200"
                    >
                      PDF
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </Section>
    </>
  );
}
