"use client";

import { useState } from "react";

type Pub = {
  id: string;
  authors: { family: string; given: string; initials: string }[];
  year: number;
  title: string;
  journal: string;
  volume: string;
  issue: string;
  pages: string;
  url: string;
};

const apa = (p: Pub) => {
  const names = p.authors.map((a) => `${a.family}, ${a.initials}`);
  const list = names.length > 1 ? `${names.slice(0, -1).join(", ")}, & ${names[names.length - 1]}` : names[0];
  return `${list} (${p.year}). ${p.title}. ${p.journal}, ${p.volume}(${p.issue}), ${p.pages}. ${p.url}`;
};

const bibtex = (p: Pub) =>
  [
    `@article{${p.id},`,
    `  author  = {${p.authors.map((a) => `${a.family}, ${a.given}`).join(" and ")}},`,
    `  title   = {${p.title}},`,
    `  journal = {${p.journal}},`,
    `  year    = {${p.year}},`,
    `  volume  = {${p.volume}},`,
    `  number  = {${p.issue}},`,
    `  pages   = {${p.pages.replace("–", "--")}},`,
    `  url     = {${p.url}}`,
    `}`,
  ].join("\n");

/** Citation box with APA / BibTeX tabs and a copy button. */
export default function Citation({ pub }: { pub: Pub }) {
  const [format, setFormat] = useState<"APA" | "BibTeX">("APA");
  const [copied, setCopied] = useState(false);
  const text = format === "APA" ? apa(pub) : bibtex(pub);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="citation">
      <div className="citation-bar">
        <div className="citation-tabs" role="tablist" aria-label="Citation format">
          {(["APA", "BibTeX"] as const).map((f) => (
            <button key={f} type="button" role="tab" aria-selected={format === f} onClick={() => setFormat(f)}>
              {f}
            </button>
          ))}
        </div>
        <button type="button" className="copy-btn" onClick={copy} aria-live="polite">
          {copied ? "Copied ✓" : "Copy citation"}
        </button>
      </div>
      <pre className={format === "APA" ? "citation-text apa" : "citation-text"}>{text}</pre>
    </div>
  );
}
