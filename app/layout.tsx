import type { Metadata, Viewport } from "next";
import { Amiri, Cormorant_Garamond, Source_Serif_4 } from "next/font/google";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { education, profile, publications, siteUrl } from "@/data/profile";
import "./globals.css";

const display = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600", "700"], style: ["normal", "italic"], variable: "--font-display", display: "swap" });
const body = Source_Serif_4({ subsets: ["latin"], weight: ["400", "600"], style: ["normal", "italic"], variable: "--font-body", display: "swap" });
const arabic = Amiri({ subsets: ["arabic"], weight: ["400", "700"], variable: "--font-arabic", display: "swap" });

const description =
  "Talha Khizar Hafiz is a Lecturer and Research Scholar in Islamic Studies in Lahore, Pakistan: M.Phil (GCU Lahore), 7+ years of teaching Islamiyat, Tarjuma-tul-Quran and Pakistan Studies, and research on Sayyidah Maryam in the Semitic religions.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl + "/"),
  title: {
    default: `${profile.name} | Lecturer & Research Scholar in Islamic Studies`,
    template: `%s | ${profile.name}`,
  },
  description,
  keywords: [
    "Talha Khizar Hafiz",
    "Islamic Studies",
    "Research Scholar",
    "Lecturer Islamiyat",
    "Tarjuma-tul-Quran",
    "Pakistan Studies",
    "Comparative religion",
    "Sayyidah Maryam",
    "Semitic religions",
    "Al-Adwa",
    "GCU Lahore",
    "Lahore",
  ],
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: `${profile.name}, Research Scholar`,
    title: `${profile.name} | Lecturer & Research Scholar`,
    description,
    locale: "en_US",
    firstName: "Talha Khizar",
    lastName: "Hafiz",
  },
  twitter: { card: "summary", title: `${profile.name} | Lecturer & Research Scholar`, description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5efe2" },
    { media: "(prefers-color-scheme: dark)", color: "#0e1512" },
  ],
};

// schema.org data so search engines can recognise the person and their work.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: "Lecturer in Islamic Studies",
  description,
  url: siteUrl,
  email: `mailto:${profile.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Lahore", addressCountry: "PK" },
  worksFor: { "@type": "CollegeOrUniversity", name: "Naseem Ijaz Memorial College of Health Sciences" },
  alumniOf: education.slice(0, 3).map((e) => ({ "@type": "CollegeOrUniversity", name: e.school })),
  knowsAbout: ["Islamic Studies", "Comparative religion", "Qur'anic studies", "Pakistan Studies"],
  knowsLanguage: ["ur", "en", "ar", "de"],
  hasCredential: education.slice(0, 2).map((e) => ({ "@type": "EducationalOccupationalCredential", name: e.degree })),
  subjectOf: publications.map((p) => ({ "@type": "ScholarlyArticle", name: p.title, url: p.url })),
};

const themeScript = `try{var t=localStorage.getItem('theme');if(t)document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${arabic.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
