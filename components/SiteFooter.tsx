import { profile } from "@/data/profile";

export default function SiteFooter() {
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <p className="footer-motto" lang="ar" dir="rtl">
          {profile.arabicMotto}
        </p>
        <p>
          © {new Date().getFullYear()} {profile.name} · {profile.location}
        </p>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
