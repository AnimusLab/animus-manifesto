"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ContentItem } from "@/lib/content";
import {
  Badge,
  PageHero,
  Section,
  SectionHead,
} from "../components/SiteUI";

interface Props {
  rules: ContentItem[];
}

type Tab = "ALL" | "EU_AI_ACT" | "SEC_MARKET_ACCESS" | "SECURITY_STANDARDS";

const TABS: { key: Tab; label: string }[] = [
  { key: "ALL", label: "All rules" },
  { key: "EU_AI_ACT", label: "EU AI Act" },
  { key: "SEC_MARKET_ACCESS", label: "SEC Rules" },
  { key: "SECURITY_STANDARDS", label: "Security standards" },
];

export default function RulesClient({ rules }: Props) {
  const [selectedTab, setSelectedTab] = useState<Tab>("ALL");
  const [searchQuery, setSearchQuery] = useState("");

  const counts = useMemo(() => {
    const count = (tab: Tab) =>
      rules.filter((rule) => {
        if (tab === "ALL") return true;
        if (tab === "EU_AI_ACT")
          return (
            rule.jurisdiction === "European Union" ||
            rule.category === "Prohibited Practice"
          );
        if (tab === "SEC_MARKET_ACCESS")
          return (
            rule.jurisdiction === "United States" ||
            rule.category === "Market Access Control"
          );
        return (
          rule.category === "Open Source Security Standard" ||
          rule.tags.includes("OWASP")
        );
      }).length;

    return Object.fromEntries(TABS.map((tab) => [tab.key, count(tab.key)])) as Record<
      Tab,
      number
    >;
  }, [rules]);

  const filteredRules = rules
    .filter((rule) => {
      const matchesTab =
        selectedTab === "ALL" ||
        (selectedTab === "EU_AI_ACT" &&
          (rule.jurisdiction === "European Union" ||
            rule.category === "Prohibited Practice")) ||
        (selectedTab === "SEC_MARKET_ACCESS" &&
          (rule.jurisdiction === "United States" ||
            rule.category === "Market Access Control")) ||
        (selectedTab === "SECURITY_STANDARDS" &&
          (rule.category === "Open Source Security Standard" ||
            rule.tags.includes("OWASP")));

      const query = searchQuery.toLowerCase();
      const matchesSearch =
        searchQuery === "" ||
        rule.title.toLowerCase().includes(query) ||
        rule.id?.toLowerCase().includes(query) ||
        rule.statuteRef?.toLowerCase().includes(query) ||
        rule.tags.some((tag) => tag.toLowerCase().includes(query));

      return matchesTab && matchesSearch;
    })
    .sort((a, b) =>
      a.slug.localeCompare(b.slug, undefined, { numeric: true })
    );

  return (
    <>
      <PageHero
        eyebrow="Statutory rules matrix"
        title="Statutory rules & governance catalog."
        lead="The compiled .anchor policy matrix translating EU AI Act Articles 5–99, SEC Rules 15c3-5/Reg SCI, OWASP LLM Top 10, and RBI Model Risk guidelines into machine-enforced AST invariants."
        meta={[
          { label: "Rules", value: String(rules.length) },
          { label: "Frameworks", value: "4" },
          { label: "Enforcement", value: "Compile-time" },
        ]}
      />

      <Section bordered>
        <SectionHead
          index="§ 01"
          eyebrow="Catalog"
          title="Browse the enforced set."
          aside={
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-faint">
              {filteredRules.length} of {rules.length} rules
            </span>
          }
        />

        <div className="mt-10 border-y border-line py-6">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2">
              {TABS.map((tab) => {
                const active = selectedTab === tab.key;
                return (
                  <button
                    key={tab.key}
                    onClick={() => setSelectedTab(tab.key)}
                    className={`inline-flex items-center gap-2 border px-3.5 py-2 font-mono text-[9.5px] uppercase tracking-[0.1em] transition-colors ${
                      active
                        ? "border-brass-500/60 bg-brass-500/[0.08] text-brass-200"
                        : "border-line text-muted hover:border-line-strong hover:text-bone"
                    }`}
                  >
                    {tab.label}
                    <span
                      className={
                        active ? "text-brass-400" : "text-faint"
                      }
                    >
                      {counts[tab.key]}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="lg:w-80">
              <label htmlFor="rule-search" className="sr-only">
                Search rules
              </label>
              <input
                id="rule-search"
                type="text"
                placeholder="Search rule ID, statute, or keyword…"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full border border-line bg-ink-2/60 px-3.5 py-2.5 font-mono text-[11px] text-bone placeholder:text-faint focus:border-brass-500/60 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {filteredRules.length === 0 ? (
          <div className="border-b border-line px-4 py-16 text-center font-mono text-xs text-faint">
            No rules matching query “{searchQuery}”.
          </div>
        ) : (
          <div className="grid gap-px border-x border-b border-line bg-line md:grid-cols-2">
            {filteredRules.map((rule) => {
              const isEU =
                rule.jurisdiction === "European Union" ||
                rule.category === "Prohibited Practice";
              const isSEC =
                rule.jurisdiction === "United States" ||
                rule.category === "Market Access Control";
              const isSecurity =
                rule.category === "Open Source Security Standard" ||
                rule.tags.includes("OWASP");

              const tone = isEU
                ? "vermilion"
                : isSEC
                  ? "brass"
                  : isSecurity
                    ? "sage"
                    : "ochre";

              return (
                <article
                  key={rule.slug}
                  className="group flex flex-col justify-between bg-ink p-7 transition-colors hover:bg-ink-3/60 md:p-8"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <Badge tone={tone}>{rule.category}</Badge>
                      <span className="font-mono text-[10px] tracking-[0.1em] text-faint">
                        {rule.id}
                      </span>
                    </div>

                    <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.1em] text-faint">
                      {rule.statuteRef}
                    </p>
                    <h2 className="mt-2 font-display text-xl leading-snug text-bone transition-colors group-hover:text-brass-200">
                      {rule.title}
                    </h2>

                    <p className="mt-3 text-[13px] leading-relaxed text-muted">
                      {rule.excerpt}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {rule.tags.map((tag) => (
                        <span
                          key={tag}
                          className="border border-line px-2 py-0.5 font-mono text-[9px] tracking-[0.06em] text-faint"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-baseline justify-between gap-3 border-t border-line pt-4">
                    <span className="font-mono text-[10px] text-muted">
                      Mitigation:{" "}
                      <code className="text-sage-300">
                        {rule.mitigationAction}
                      </code>
                    </span>
                    <Link
                      href={`/rules/${rule.slug}`}
                      className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-bone-dim transition-colors group-hover:text-brass-300"
                    >
                      Full rule spec
                      <span
                        aria-hidden
                        className="transition-transform duration-200 group-hover:translate-x-1"
                      >
                        →
                      </span>
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </Section>
    </>
  );
}
