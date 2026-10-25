import type { Metadata } from "next";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ResearchClient from "./ResearchClient";
import { ArrowLink, PageHero } from "../components/SiteUI";

import { getContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "Publications & Research | AnimusLab",
  alternates: {
    canonical: "/research",
  },
};

export default function ResearchPage() {
  const notes = getContent("notes");
  const papers = getContent("papers");
  const consultations = getContent("consultations");

  const allOutputs = [...papers, ...consultations];
  allOutputs.sort(
    (a, b) =>
      new Date(b.date || "").getTime() - new Date(a.date || "").getTime()
  );

  notes.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const statusRows = [
    { name: "Anchor", status: "Active Development", type: "Research System" },
    { name: "Canon", status: "Released v0.1.0", type: "Research System" },
    {
      name: "FSB Consultation Response",
      status: "Submitted",
      type: "Regulatory Submission",
    },
    {
      name: "RBI Consultation Comments",
      status: "Submitted",
      type: "Regulatory Submission",
    },
    {
      name: "ICAIF Paper",
      status: "Under Preparation",
      type: "Research Paper",
    },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        <PageHero
          eyebrow="Research archive"
          title="Publications, submissions, and system status."
          lead="Academic papers, regulatory consultation responses, implementation notes, and system status tracking from AnimusLab."
          meta={[
            { label: "Outputs", value: String(allOutputs.length) },
            { label: "Notes", value: String(notes.length) },
            { label: "Tracked systems", value: String(statusRows.length) },
            { label: "Access", value: "Open" },
          ]}
          actions={
            <>
              <ArrowLink href="/papers">Papers & preprints</ArrowLink>
              <ArrowLink href="/research/index">Publication catalog</ArrowLink>
            </>
          }
        />

        <ResearchClient
          initialOutputs={allOutputs}
          initialNotes={notes}
          statusRows={statusRows}
        />
      </main>

      <Footer />
    </div>
  );
}
