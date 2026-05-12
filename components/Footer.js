import Link from "next/link";
import { navLinks, siteConfig } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div className="footer-brand-block">
          <p className="eyebrow">Startup Website</p>
          <h2>{siteConfig.name}</h2>
          <p>
            Founded in {siteConfig.startedYear}, Cottaway is building Cutsoon, a
            salon booking app and website for a smoother appointment experience.
          </p>
        </div>

        <div>
          <p className="footer-title">Company</p>
          <div className="footer-links">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <p className="footer-title">Project</p>
          <div className="footer-links">
            <a href="https://cutsoon.in" rel="noreferrer" target="_blank">
              cutsoon.in
            </a>
            <span>Salon booking app</span>
            <span>First active product</span>
          </div>
        </div>

        <div>
          <p className="footer-title">Contact</p>
          <div className="footer-links">
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            <a href="tel:+917012271688">{siteConfig.phone}</a>
            <span>{siteConfig.location}</span>
          </div>
        </div>
      </div>

      <div className="shell footer-bottom">
        <p>
          © {siteConfig.startedYear} {siteConfig.name}. Home of Cutsoon.
        </p>
        <div className="footer-bottom-links">
          <a href="https://cutsoon.in" rel="noreferrer" target="_blank">
            Website
          </a>
          <a href={`mailto:${siteConfig.email}`}>Email</a>
          <a href="tel:+917012271688">Phone</a>
        </div>
      </div>
    </footer>
  );
}
