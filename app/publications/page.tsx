import type { Metadata } from "next";
import Citation from "@/components/Citation";
import Highlight from "@/components/Highlight";
import { profile, publications, siteUrl, thesis } from "@/data/profile";

const description =
  "Publications of Talha Khizar Hafiz: a peer-reviewed article in Al-Adwā (2021) and an M.Phil. thesis on the status of Maryam in the Semitic religions (GCU Lahore, 2020).";

export const metadata: Metadata = {
  title: "Publications",
  description,
  alternates: { canonical: "/publications/" },
  openGraph: { title: "Publications", description, url: "/publications/" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    ...publications.map((p) => ({
      "@type": "ScholarlyArticle",
      headline: p.title,
      author: p.authors.map((a) => ({ "@type": "Person", name: `${a.given} ${a.family}` })),
      datePublished: String(p.year),
      isPartOf: {
        "@type": "PublicationIssue",
        issueNumber: p.issue,
        isPartOf: { "@type": "PublicationVolume", volumeNumber: p.volume, isPartOf: { "@type": "Periodical", name: p.journal } },
      },
      pagination: p.pages,
      url: p.url,
    })),
    {
      "@type": "Thesis",
      name: thesis.title,
      inSupportOf: thesis.type,
      datePublished: thesis.year,
      author: { "@type": "Person", name: profile.name, url: siteUrl },
      sourceOrganization: { "@type": "CollegeOrUniversity", name: thesis.institution },
    },
  ],
};

export default function PublicationsPage() {
  return (
    <div className="wrap">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <h1 className="page-title">Publications</h1>
      <p className="lede">Peer-reviewed writing and postgraduate research in Islamic Studies.</p>

      <section>
        <h2 className="section-title">Journal articles</h2>
        {publications.map((p) => (
          <article key={p.id} className="pub pub-full">
            <div className="gutter">
              <span className="pill pill-venue">Al-Adwā &apos;{String(p.year).slice(2)}</span>
            </div>
            <div className="pub-body">
              <a className="pub-title" href={p.url} target="_blank" rel="noopener noreferrer">
                {p.title}
              </a>
              <div className="pub-authors">
                {p.authors.map((a, i) => (
                  <span key={a.family}>
                    {i > 0 && (i === p.authors.length - 1 ? " & " : ", ")}
                    {"self" in a && a.self ? <strong>{`${a.given} ${a.family}`}</strong> : `${a.given} ${a.family}`}
                  </span>
                ))}
              </div>
              <div className="pub-venue">
                <em>{p.journal}</em>, Vol. {p.volume}, Issue {p.issue}, pp. {p.pages}, {p.year}
              </div>
              <p className="pub-actions">
                <a href={p.url} target="_blank" rel="noopener noreferrer">
                  Read the article ↗
                </a>
              </p>
              <Citation pub={p} />
            </div>
          </article>
        ))}
      </section>

      <section id="thesis">
        <h2 className="section-title">Thesis</h2>
        <article className="pub pub-full">
          <div className="gutter">
            <span className="pill pill-thesis">M.Phil. &apos;{thesis.year.slice(2)}</span>
          </div>
          <div className="pub-body">
            <span className="pub-title">{thesis.title}</span>
            <div className="pub-authors">
              <strong>{profile.name}</strong>
            </div>
            <div className="pub-venue">
              {thesis.type}, <Highlight text={thesis.institution} />, {thesis.year}
            </div>
            <p className="pub-summary">{thesis.summary}</p>
          </div>
        </article>
      </section>
    </div>
  );
}
