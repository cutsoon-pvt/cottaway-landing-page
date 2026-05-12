"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks, siteConfig } from "@/lib/site";

function isActive(pathname, href) {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname.startsWith(href);
}

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="site-header">
      <div className="shell header-row">
        <Link className="brand" href="/">
          <span className="brand-mark">C</span>
          <span>{siteConfig.name}</span>
        </Link>

        <nav className="main-nav" aria-label="Primary">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              className={isActive(pathname, link.href) ? "nav-link active" : "nav-link"}
              href={link.href}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link className="button button-ghost header-link" href="/contact">
          Let&apos;s Talk
        </Link>
      </div>
    </header>
  );
}
