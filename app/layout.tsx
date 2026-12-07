import type { Metadata, Viewport } from "next";
import { Amiri, Source_Serif_4 } from "next/font/google";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { education, profile, publications, siteUrl } from "@/data/profile";
import "./globals.css";

const serif = Source_Serif_4({ subsets: ["latin"], weight: ["400", "600", "700"], style: ["normal", "italic"], variable: "--font-serif", display: "swap" });
const arabic = Amiri({ subsets: ["arabic"], weight: ["400", "700"], variable: "--font-arabic", display: "swap" });

const description =
  "Talha Khizar Hafiz is an Islamic Studies researcher and lecturer in Lahore, Pakistan (M.Phil., Government College University, Lahore) working on Qur’anic studies, comparative religion, Islamic theology and contemporary religious thought.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl + "/"),
  title: {
    default: `${profile.name} | Islamic Studies Researcher · Lecturer`,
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
    siteName: `${profile.name}, Academic & Research Portfolio`,
    title: `${profile.name} | Academic & Research Portfolio`,
    description,
    locale: "en_US",
    firstName: "Talha Khizar",
    lastName: "Hafiz",
    images: [{ url: "/portrait-og.jpg", width: 800, height: 800, alt: `Portrait of ${profile.name}` }],
  },
  twitter: { card: "summary", title: `${profile.name} | Academic & Research Portfolio`, description, images: ["/portrait-og.jpg"] },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fffdf8" },
    { media: "(prefers-color-scheme: dark)", color: "#1a1815" },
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
  image: `${siteUrl}/portrait-og.jpg`,
  email: `mailto:${profile.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Lahore", addressCountry: "PK" },
  worksFor: { "@type": "CollegeOrUniversity", name: "Naseem Ijaz Memorial College of Health Sciences" },
  alumniOf: [...new Set(education.map((e) => e.school))].map((name) => ({ "@type": "CollegeOrUniversity", name })),
  knowsAbout: ["Islamic Studies", "Qur’anic studies", "Comparative religion", "Islamic theology", "Islamic ethics and law", "Digital Islamic Studies"],
  knowsLanguage: ["ur", "en", "ar", "de"],
  hasCredential: education.map((e) => ({ "@type": "EducationalOccupationalCredential", name: e.degree })),
  subjectOf: publications.map((p) => ({ "@type": "ScholarlyArticle", name: p.title, url: p.url })),
};

const themeScript = `try{var t=localStorage.getItem('theme');if(t)document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${serif.variable} ${arabic.variable}`}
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
