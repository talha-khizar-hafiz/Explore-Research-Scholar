import Link from "next/link";
import Icon from "@/components/Icons";
import Rosette from "@/components/Rosette";
import {
  courses,
  education,
  experience,
  hobbies,
  interests,
  languages,
  profile,
  publications,
  skills,
  stats,
  thesis,
} from "@/data/profile";

function Chapter({ no, title, kicker }: { no: string; title: string; kicker?: string }) {
  return (
    <header className="chapter">
      <span className="chapter-no">Chapter {no}</span>
      <h2>{title}</h2>
      {kicker && <p className="chapter-kicker">{kicker}</p>}
      <span className="chapter-rule" aria-hidden="true">
        <i />
        <Rosette className="rule-star" />
        <i />
      </span>
    </header>
  );
}

const article = publications[0];

export default function Home() {
  return (
    <>
      {/* ── Hero ─────────────────────────────── */}
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="kicker">
              {profile.title} · {profile.field}
            </p>
            <h1>{profile.name}</h1>
            <p className="motto">
              <span lang="ar" dir="rtl" className="arabic">
                {profile.arabicMotto}
              </span>
              <span className="motto-tr">{profile.mottoTranslation}</span>
            </p>
            <p className="lede">{profile.intro}</p>
            <div className="cta-row">
              <Link className="btn btn-primary" href="/publications/">
                Read my research
              </Link>
              <a className="btn" href="#contact">
                Get in touch
              </a>
            </div>
          </div>

          <aside className="plate" aria-label="Current position">
            <div className="plate-art">
              <Rosette spin label="Islamic geometric rosette" />
              <span className="plate-initials">{profile.initials}</span>
            </div>
            <dl className="plate-meta">
              <div>
                <dt>Currently</dt>
                <dd>Lecturer, Naseem Ijaz Memorial College of Health Sciences</dd>
              </div>
              <div>
                <dt>Discipline</dt>
                <dd>Islamic Studies · Comparative Religion</dd>
              </div>
              <div>
                <dt>Based in</dt>
                <dd>{profile.location}</dd>
              </div>
            </dl>
          </aside>
        </div>

        <div className="wrap">
          <ul className="stats">
            {stats.map((s) => (
              <li key={s.label}>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── About ─────────────────────────────── */}
      <section id="about" className="section">
        <div className="wrap">
          <Chapter no="I" title="About" />
          <div className="about-grid">
            <div className="prose">
              {profile.about.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <aside className="card side-card">
              <h3 className="card-label">Languages</h3>
              <ul className="lang-list">
                {languages.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
              <h3 className="card-label">Teaching subjects</h3>
              <ul className="dot-list">
                {courses.map((c) => (
                  <li key={c.name}>{c.name}</li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      </section>

      {/* ── Research ─────────────────────────────── */}
      <section id="research" className="section section-alt">
        <div className="wrap">
          <Chapter no="II" title="Research" kicker="Comparative religion, Qur'anic studies and the figure of Sayyidah Maryam." />
          <ul className="interest-grid">
            {interests.map((it) => (
              <li key={it.title} className="interest">
                <span className="interest-icon">
                  <Icon name={it.icon} />
                </span>
                <h3>{it.title}</h3>
                <p>{it.text}</p>
              </li>
            ))}
          </ul>

          <div className="works">
            <article className="work">
              <p className="work-type">{thesis.type}</p>
              <h3>“{thesis.title}”</h3>
              <p className="work-meta">
                {thesis.institution} · {thesis.year}
              </p>
              <p>{thesis.summary}</p>
            </article>
            <article className="work">
              <p className="work-type">{article.type} · Peer reviewed</p>
              <h3>“{article.title}”</h3>
              <p className="work-meta">
                <em>{article.journal}</em>, {article.volume}({article.issue}), {article.pages} · {article.year}
              </p>
              <p>{article.summary}</p>
              <p className="work-links">
                <Link href="/publications/">Full citation →</Link>
                <a href={article.url} target="_blank" rel="noopener noreferrer">
                  Read the article ↗
                </a>
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* ── Teaching ─────────────────────────────── */}
      <section id="teaching" className="section">
        <div className="wrap">
          <Chapter no="III" title="Teaching" kicker="Over seven years in classrooms, from high school to BS level." />
          <ul className="course-grid">
            {courses.map((c) => (
              <li key={c.name} className="course">
                <span className="course-ar" lang="ur" dir="rtl">
                  {c.arabic}
                </span>
                <h3>{c.name}</h3>
                <p>{c.level}</p>
              </li>
            ))}
          </ul>

          <ol className="timeline">
            {experience.map((r) => (
              <li key={r.org + r.start} className={`tl-item${r.current ? " current" : ""}`}>
                <span className="tl-node" aria-hidden="true" />
                <div className="tl-when">
                  {r.start} – {r.current ? "Present" : r.end}
                </div>
                <div className="tl-body">
                  <h3>
                    {r.role}
                    {r.current && <span className="badge">Current</span>}
                    {r.kind === "Internship" && <span className="badge muted">Internship</span>}
                  </h3>
                  <p className="tl-org">
                    {r.org}, {r.place}
                  </p>
                  {r.subjects && <p className="tl-subjects">{r.subjects}</p>}
                  {r.points && (
                    <ul>
                      {r.points.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Education ─────────────────────────────── */}
      <section id="education" className="section section-alt">
        <div className="wrap">
          <Chapter no="IV" title="Education" />
          <ol className="edu-grid">
            {education.map((e) => (
              <li key={e.degree} className={e.highlight ? "edu highlight" : "edu"}>
                <span className="edu-year">{e.year}</span>
                <h3>{e.degree}</h3>
                <p>{e.school}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Beyond ─────────────────────────────── */}
      <section className="section">
        <div className="wrap">
          <Chapter no="V" title="Skills & Pursuits" />
          <div className="beyond-grid">
            <div className="card">
              <h3 className="card-label">Skills</h3>
              <ul className="chips">
                {skills.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
            <div className="card">
              <h3 className="card-label">Beyond the classroom</h3>
              <ul className="chips">
                {hobbies.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── Contact ─────────────────────────────── */}
      <section id="contact" className="section contact">
        <div className="wrap">
          <Chapter no="VI" title="Correspondence" kicker="For teaching, research collaboration or speaking invitations." />
          <ul className="contact-grid">
            <li>
              <a className="contact-card" href={`mailto:${profile.email}`}>
                <span className="contact-icon">
                  <Icon name="mail" />
                </span>
                <span>
                  <span className="card-label">Email</span>
                  <span className="contact-value">{profile.email}</span>
                </span>
              </a>
            </li>
            <li>
              <a className="contact-card" href={profile.whatsapp} target="_blank" rel="noopener noreferrer">
                <span className="contact-icon">
                  <Icon name="phone" />
                </span>
                <span>
                  <span className="card-label">Phone / WhatsApp</span>
                  <span className="contact-value">{profile.phone}</span>
                </span>
              </a>
            </li>
            <li>
              <div className="contact-card">
                <span className="contact-icon">
                  <Icon name="pin" />
                </span>
                <span>
                  <span className="card-label">Location</span>
                  <span className="contact-value">{profile.location}</span>
                </span>
              </div>
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}
