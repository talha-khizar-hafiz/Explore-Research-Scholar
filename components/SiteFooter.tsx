import { profile } from "@/data/profile";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <p>
          © {new Date().getFullYear()} {profile.name} · {profile.location} ·{" "}
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </p>
        <p className="footer-motto">
          <span lang="ar" dir="rtl" className="arabic">
            {profile.arabicMotto}
          </span>{" "}
          <span>{profile.mottoTranslation}</span>
        </p>
      </div>
    </footer>
  );
}
