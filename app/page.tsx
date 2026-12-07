import Highlight from "@/components/Highlight";
import {
  basePath,
  computerSkills,
  education,
  experience,
  interests,
  languages,
  profile,
  publications,
  sections,
  teaching,
  thesis,
  writing,
} from "@/data/profile";

const article = publications[0];

/** Numbered section heading, e.g. "01 / Research Interests". */
function SectionTitle({ id }: { id: string }) {
  const i = sections.findIndex((s) => s.id === id);
  return (
    <h2 className="section-title">
      <span className="section-num">{String(i + 1).padStart(2, "0")} /</span> {sections[i].label}
    </h2>
  );
}

export default function Home() {
  return (
    <div className="wrap home">
      {/* ── Intro ─────────────────────────────── */}
      <section className="intro">
        <img
          className="portrait"
          src={`${basePath}/portrait-sm.webp`}
          srcSet={`${basePath}/portrait-sm.webp 380w, ${basePath}/portrait.webp 760w`}
          sizes="180px"
          alt={`Photo of ${profile.name}`}
          width={180}
          height={190}
          fetchPriority="high"
        />
        <div>
          <p className="tag">{profile.tag}</p>
          <h1>{profile.name}</h1>
          <p className="role">{profile.role}</p>
          <p className="contact">
            <Highlight text={profile.location} /> · <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </p>
        </div>
      </section>

      {/* ── Academic Profile ─────────────────────────────── */}
      <section id="profile" className="bio prose">
        <h2 className="section-title">Academic Profile</h2>
        {profile.about.map((p, i) => (
          <p key={i} className={i === 0 ? "lead" : undefined}>
            <Highlight text={p} />
          </p>
        ))}
      </section>

      {/* ── 01 Research Interests ─────────────────────────────── */}
      <section id="research-interests">
        <SectionTitle id="research-interests" />
        <p className="section-lede">Areas of Research</p>
        <div className="cards">
          {interests.map((it) => (
            <article key={it.title} className="card">
              <h3>{it.title}</h3>
              <p>{it.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ── 02 Research & Scholarly Work ─────────────────────────────── */}
      <section id="scholarly-work">
        <SectionTitle id="scholarly-work" />
        <div className="cards">
          <article className="card">
            <p className="card-label">
              {thesis.label} | {thesis.year}
            </p>
            <h3>{thesis.title}</h3>
            <p className="card-meta">
              {thesis.type}
              <br />
              <Highlight text={thesis.institution} />
            </p>
            <p>{thesis.summary}</p>
          </article>

          <article className="card">
            <p className="card-label">
              {article.label} | {article.year}
            </p>
            <p>
              <strong>Hafiz, T. K., &amp; Shah, M. S. ({article.year}).</strong> {article.title}.{" "}
              <em>
                {article.journal}, {article.volume}
              </em>
              ({article.issue}), {article.pages}.
            </p>
            <a className="btn" href={article.url} target="_blank" rel="noopener noreferrer">
              Read the published article ↗
            </a>
          </article>

          <article className="card">
            <h3>{writing.label}</h3>
            <p className="card-label">
              {writing.role} – {writing.since}
            </p>
            <p>
              I write articles for <strong>{writing.outlet}</strong> {writing.text}
            </p>
          </article>
        </div>
      </section>

      {/* ── 03 Academic & Educational Work ─────────────────────────────── */}
      <section id="educational-work">
        <SectionTitle id="educational-work" />
        <p>{teaching.intro}</p>
        <p className="section-lede">{teaching.topicsLead}</p>
        <ul className="topics">
          {teaching.topics.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <p>{teaching.closing}</p>
      </section>

      {/* ── 04 Professional Experience ─────────────────────────────── */}
      <section id="experience">
        <SectionTitle id="experience" />
        <ol className="timeline">
          {experience.map((r) => (
            <li key={r.org}>
              <p className="when">{r.dates}</p>
              <span className="entry-title">{r.role}</span>
              {r.current && <span className="pill pill-now">Current</span>}
              <div className="entry-sub">
                <Highlight text={r.org} />
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* ── 05 Academic Qualifications ─────────────────────────────── */}
      <section id="qualifications">
        <SectionTitle id="qualifications" />
        <ol className="timeline">
          {education.map((e) => (
            <li key={e.degree}>
              <p className="when">{e.year}</p>
              <span className="entry-title">{e.degree}</span>
              <div className="entry-sub">
                <Highlight text={e.school} />
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* ── 06 Additional Skills & Languages ─────────────────────────────── */}
      <section id="skills">
        <SectionTitle id="skills" />
        <div className="cards two">
          <article className="card">
            <h3>Computer Skills</h3>
            {computerSkills.map((s) => (
              <p key={s}>{s}</p>
            ))}
          </article>
          <article className="card">
            <h3>Languages</h3>
            <p>{languages.join(" · ")}</p>
          </article>
        </div>
      </section>

      {/* ── 07 Contact ─────────────────────────────── */}
      <section id="contact">
        <SectionTitle id="contact" />
        <article className="card">
          <h3>{profile.name}</h3>
          <p className="card-meta">
            <Highlight text={profile.location} />
          </p>
          <p>
            Email: <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <br />
            Phone: <a href={profile.phoneHref}>{profile.phone}</a>
          </p>
          <p>{profile.contactNote}</p>
        </article>
      </section>
    </div>
  );
}
