import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Newsreader, Instrument_Serif } from "next/font/google";
import "./globals.css";
import PaintField from "./components/PaintField";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const viewport: Viewport = {
  themeColor: "#080907",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.animuslab.dev"),
  title: {
    default: "AnimusLab — Independent Systems Research",
    template: "%s | AnimusLab",
  },
  description:
    "An independent systems research institution exploring deterministic governance, reasoning infrastructure, and trust observability for intelligent systems.",
  openGraph: {
    title: "AnimusLab — Independent Systems Research",
    description:
      "Deterministic governance, reasoning infrastructure, and trust observability for intelligent systems.",
    url: "https://www.animuslab.dev",
    siteName: "AnimusLab",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${newsreader.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <PaintField />
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ResearchOrganization",
              name: "AnimusLab",
              url: "https://www.animuslab.dev",
              description:
                "Independent research institute exploring governance, reasoning, and institutional infrastructure for intelligent systems.",
              foundingDate: "2026",
              sameAs: ["https://github.com/AnimusLab"],
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Tanishq Dasari",
              url: "https://www.animuslab.dev",
              jobTitle: "Founding Steward",
              worksFor: {
                "@type": "ResearchOrganization",
                name: "AnimusLab",
              },
              sameAs: [
                "https://www.linkedin.com/in/tanishq-dasari10/",
                "https://github.com/Tanishq1030",
                "https://orcid.org/0009-0008-1597-1834",
              ],
            }),
          }}
        />
      </body>
    </html>
  );
}
