import type { Metadata } from "next";
import Link from "next/link";
import Citation from "@/components/Citation";
import Rosette from "@/components/Rosette";
import { profile, publications, siteUrl, thesis } from "@/data/profile";

const description =
  "Research and publications of Talha Khizar Hafiz: M.Phil thesis on the status of Maryam in the Semitic religions (GCU Lahore, 2020) and a peer-reviewed article in Al-Adwā (2021).";

export const metadata: Metadata = {
  title: "Research & Publications",
  description,
  alternates: { canonical: "/publications/" },
  openGraph: { title: "Research & Publications", description, url: "/publications/" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    ...publications.map((p) => ({
      "@type": "ScholarlyArticle",
      headline: p.title,
      author: p.authors.map((a) => ({ "@type": "Person", name: `${a.given} ${a.family}` })),
      datePublished: String(p.year),
      isPartOf: { "@type": "PublicationIssue", issueNumber: p.issue, isPartOf: { "@type": "PublicationVolume", volumeNumber: p.volume, isPartOf: { "@type": "Periodical", name: p.journal } } },
      pagination: p.pages,
      url: p.url,
    })),
    {
      "@type": "Thesis",
      name: thesis.title,
      inSupportOf: "M.Phil Islamic Studies",
      datePublished: thesis.year,
      author: { "@type": "Person", name: profile.name, url: siteUrl },
      sourceOrganization: { "@type": "CollegeOrUniversity", name: thesis.institution },
    },
  ],
};

export default function PublicationsPage() {
  return (
    <div className="page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="wrap narrow">
        <nav aria-label="Breadcrumb" className="crumbs">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span> <span>Publications</span>
        </nav>

        <header className="page-head">
          <Rosette className="page-mark" />
          <p className="kicker">Research &amp; Publications</p>
          <h1>Scholarship</h1>
          <p className="lede">
            Peer-reviewed writing and postgraduate research in Islamic Studies, with full citations to copy into your own
            work.
          </p>
        </header>

        <section aria-labelledby="articles-h" className="pub-section">
          <h2 id="articles-h" className="list-head">
            Journal articles <span>{publications.length}</span>
          </h2>
          <ol className="pub-list">
            {publications.map((p) => (
              <li key={p.id} className="pub">
                <p className="pub-year">{p.year}</p>
                <div>
                  <h3>{p.title}</h3>
                  <p className="pub-authors">
                    {p.authors.map((a, i) => (
                      <span key={a.family}>
                        {i > 0 && (i === p.authors.length - 1 ? " & " : ", ")}
                        {"self" in a && a.self ? <strong>{`${a.family}, ${a.initials}`}</strong> : `${a.family}, ${a.initials}`}
                      </span>
                    ))}
                  </p>
                  <p className="pub-venue">
                    <em>{p.journal}</em>, Vol. {p.volume}, Issue {p.issue}, pp. {p.pages}
                  </p>
                  <p className="pub-summary">{p.summary}</p>
                  <p className="work-links">
                    <a href={p.url} target="_blank" rel="noopener noreferrer">
                      Read the article ↗
                    </a>
                  </p>
                  <Citation pub={p} />
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="thesis-h" className="pub-section">
          <h2 id="thesis-h" className="list-head">
            Thesis <span>1</span>
          </h2>
          <article className="pub">
            <p className="pub-year">{thesis.year}</p>
            <div>
              <h3>{thesis.title}</h3>
              <p className="pub-venue">
                {thesis.type}, {thesis.institution}
              </p>
              <p className="pub-summary">{thesis.summary}</p>
            </div>
          </article>
        </section>

        <p className="back-row">
          <Link className="btn" href="/#research">
            ← Back to research
          </Link>
          <Link className="btn btn-primary" href="/#contact">
            Discuss this work
          </Link>
        </p>
      </div>
    </div>
  );
}
