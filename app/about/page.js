import Link from "next/link";
import { buildPageMetadata, principles, siteConfig } from "@/lib/site";

export const metadata = buildPageMetadata({
  title: "About",
  description:
    "Learn about Cottaway, a startup founded in 2026 in Aluva, Kuttamassery, currently building Cutsoon, a salon booking app and website.",
  path: "/about",
});

export default function AboutPage() {
  const focusCards = [
    {
      title: "Cutsoon",
      label: "Current Project",
      text: "A salon booking app and website created to make appointment booking easier for customers and salon teams.",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuBCepo4p7QaFOMhC-7K4_nX2GDE9C6sunwIUCTtfocTrRT4L0Ghk4vgpDcakRjZ_JOCYQLGh3eNye-36NiYWo8rWsKiPZqOunPGa-0TNayF1jXvFo4U8xQzCjgS4sZrytwZLoqNJ7pFkTZ1ip24VKNoT0MwuI4tpoB3gflOPD5XaCQuVYIhyOiBJXYXbskzVhIf_U7JyFZeDkU8tgxf3N5U727Ro-3ZssOpAie-gn1w4-20Vg8YbPfoQugL8yxDwBdDyGLwjq_I1cc",
      alt: "A sleek digital product interface representing a modern booking platform.",
    },
    {
      title: "Our Location",
      label: "Local Presence",
      text: "Based in Aluva, Kuttamassery, near the TCS iON building, with a grounded and direct startup identity.",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuDfPdmYIF-tuuFXz_rYKWXCM10HBjc-VXkGnxxM3s5Ibdh0G1PT32AqzEVusinMu8EmnEaXOSw9v2gYadJOYfTPL2B093aLAZRfRmNadmkkgbEVFzZm2e9B4l_ZrgIoXDfdmJbq_X4TgtEH7p1_3RZ_9F5LHMnvaHZHojX-YLd_zSEVxoLdVBQv49uGmO-kN1YVbO33sM9vCkPPi0HUZi19sXnoFj2oRH0yyohL5H5uDC4kXYKy8lSZTCsOTezg6riNp_nG66jNt4I",
      alt: "A polished modern workspace with a clean corporate aesthetic.",
    },
    {
      title: "Built in 2026",
      label: "Launch Story",
      text: "This is the first company website, updated to reflect the real launch year and a more focused startup story.",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuC0Gd1OLA_xKjMm85ZEtbrXAJV2z-lZD0NuOCWMmd9OEqxeGqRZhFvE6vjSSiH0rUL0o-kz_ZuVklVyl3qqTSwEw-PYYSyoI8zkBLnrdjn1iUUp425RxAMtvs_I-EGK7dWRIH8XYUljOTxxLUtqClSjeWvZLpM4v_fZ4cYhdV_R11eYyBV1wZ0-hrZvmo1z1PZ8kR6BGXKdtosJDFQG63bOJIPV168PbVL2vLz6y8mMtu13A5xFBnsvAeEQirzfeCHGDGY4TW-Is-w",
      alt: "A bright server and technology environment representing a startup launch into digital services.",
    },
    {
      title: "Direct Contact",
      label: "Reach Us",
      text: "Contact us at cutsoonpvt@gmail.com or +91 70122 71688 to ask about Cutsoon or the company.",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuBAiniAxSPrEZ-b9ax6Z5x18O8t28MKp6E_zs0I3S48ZD_6C-Ya8_0ctqNKBwslvzN9r8_xRJPKnYyaRENkHrpKEa7413q-FQDZ5IBinJ9lrQdEdQeQlX0vfE2WNTuimdQu6iYTgNSUJxMZ7sY8pUoJb0_bPGYRDQ5nucwVEbmDb-3lgYWFnJ0I3FW6aYGc7F6EnVnEB1W_TJj2cVF_WWMstKaWcrWaz6gXrM_dv6MT8wkR4RaB87VMCVayz69auVhiJizs8okbJCA",
      alt: "A clean professional portrait-style image used as a modern contact section visual.",
    },
  ];

  return (
    <>
      <section className="about-hero">
        <div className="about-hero-media">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDfPdmYIF-tuuFXz_rYKWXCM10HBjc-VXkGnxxM3s5Ibdh0G1PT32AqzEVusinMu8EmnEaXOSw9v2gYadJOYfTPL2B093aLAZRfRmNadmkkgbEVFzZm2e9B4l_ZrgIoXDfdmJbq_X4TgtEH7p1_3RZ_9F5LHMnvaHZHojX-YLd_zSEVxoLdVBQv49uGmO-kN1YVbO33sM9vCkPPi0HUZi19sXnoFj2oRH0yyohL5H5uDC4kXYKy8lSZTCsOTezg6riNp_nG66jNt4I"
            alt="A modern workspace backdrop for the Cottaway about page."
          />
          <div className="about-hero-overlay" />
        </div>

        <div className="shell about-hero-content">
          <div className="about-hero-copy">
            <span className="about-badge">Our Mission</span>
            <h1>Building a focused startup around one clear product.</h1>
            <p>
              Cottaway launched in {siteConfig.startedYear} in Aluva,
              Kuttamassery, near the TCS iON building. Our current and only
              project is Cutsoon, a salon booking app and website at cutsoon.in.
            </p>
            <div className="about-actions">
              <a
                className="about-solid-button"
                href="https://cutsoon.in"
                rel="noreferrer"
                target="_blank"
              >
                Visit Cutsoon
              </a>
              <Link className="about-outline-button" href="/contact">
                Contact Our Team
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="about-story-section">
        <div className="shell about-story-grid">
          <div>
            <h2>Pioneering a simple and honest digital start.</h2>
            <div className="about-story-copy">
              <p>
                This website now tells the real story of the company. Cottaway
                is a startup from Kerala, launched in 2026, and Cutsoon is the
                first project we are building publicly.
              </p>
              <p>
                Instead of generic enterprise messaging, the site now focuses on
                the product, the local identity, and the direct way people can
                reach the team.
              </p>
            </div>
          </div>

          <div className="about-stats-grid">
            <article className="about-stat-card">
              <span className="about-stat-number">{siteConfig.startedYear}</span>
              <span className="about-stat-label">Launch Year</span>
            </article>
            <article className="about-stat-card about-stat-card-dark">
              <span className="about-stat-number">1</span>
              <span className="about-stat-label">Current Project</span>
            </article>
            <article className="about-verification-card">
              <div className="about-verify-icon">+</div>
              <span>
                Focused on Cutsoon, a salon booking app and website with a clear
                startup direction.
              </span>
            </article>
          </div>
        </div>
      </section>

      <section className="about-values-section">
        <div className="shell">
          <div className="about-section-heading center">
            <h2>The Cottaway Core</h2>
            <p>The principles shaping our first chapter.</p>
          </div>

          <div className="about-values-grid">
            {principles.map((principle) => (
              <article className="about-value-card" key={principle.title}>
                <div className="about-value-icon">{principle.title.charAt(0)}</div>
                <h3>{principle.title}</h3>
                <p>{principle.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-showcase-section">
        <div className="shell">
          <div className="about-section-heading">
            <h2>What we are building right now</h2>
            <p>
              A design inspired by your reference, but rewritten around the
              actual company, the real location, and the single live project.
            </p>
          </div>

          <div className="about-showcase-grid">
            {focusCards.map((card) => (
              <article className="about-showcase-card" key={card.title}>
                <div className="about-showcase-image">
                  <img alt={card.alt} src={card.image} />
                </div>
                <div className="about-showcase-body">
                  <span>{card.label}</span>
                  <h3>{card.title}</h3>
                  <p>{card.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-cta-section">
        <div className="shell about-cta-inner">
          <h2>Ready to explore Cutsoon?</h2>
          <p>
            Visit the product, contact the team, and see how Cottaway is shaping
            its first public launch.
          </p>
          <div className="about-actions center">
            <a
              className="about-light-button"
              href="https://cutsoon.in"
              rel="noreferrer"
              target="_blank"
            >
              Open Cutsoon
            </a>
            <Link className="about-outline-light-button" href="/contact">
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
