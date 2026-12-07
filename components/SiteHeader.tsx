"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeToggle from "@/components/ThemeToggle";
import { nav, profile } from "@/data/profile";

export default function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isActive = (href: string) => !href.startsWith("/#") && pathname.startsWith(href.replace(/\/$/, ""));

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header id="top" className="site-header">
        <div className="wrap">
          {/* As on classic academic homepages, the name sits in the intro on the home page and in the header elsewhere. */}
          {!isHome && (
            <Link href="/" className="site-name">
              {profile.name}
            </Link>
          )}
          <nav aria-label="Main">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} aria-current={isActive(n.href) ? "page" : undefined}>
                {n.label}
              </Link>
            ))}
            <ThemeToggle />
          </nav>
        </div>
      </header>
    </>
  );
}
