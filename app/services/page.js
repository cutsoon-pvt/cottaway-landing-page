import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import { buildPageMetadata, serviceDetails, serviceHighlights } from "@/lib/site";

export const metadata = buildPageMetadata({
  title: "Services",
  description:
    "Explore what Cottaway is building in 2026, including Cutsoon, a salon booking app and website for easier appointment management.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <section className="page-intro">
        <div className="shell intro-grid">
          <div className="stack-lg">
            <p className="eyebrow">Services</p>
            <h1>What Cottaway is building right now.</h1>
            <p className="hero-copy">
              This page now works more like a project overview. It explains the
              product direction behind Cutsoon and the startup identity behind
              Cottaway.
            </p>
          </div>
          <div className="hero-panel">
            <p className="panel-label">Project snapshot</p>
            <ul className="panel-list">
              <li>Product: Cutsoon</li>
              <li>Type: salon booking app and website</li>
              <li>Status: first and only current project</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionHeading
            eyebrow="Core Capabilities"
            title="The website and product story in one place."
          />
          <div className="card-grid">
            {serviceDetails.map((service) => (
              <article className="card" key={service.name}>
                <h3>{service.name}</h3>
                <p>{service.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="shell">
          <SectionHeading
            eyebrow="Highlights"
            title="What this startup is focused on today."
          />
          <div className="card-grid compact-grid">
            {serviceHighlights.map((service) => (
              <article className="card" key={service.name}>
                <p className="card-kicker">Priority Area</p>
                <h3>{service.name}</h3>
                <p>{service.summary}</p>
              </article>
            ))}
          </div>

          <div className="cta-panel">
            <div>
              <p className="eyebrow">Need a sharper starting point?</p>
              <h2>See the live project behind the company.</h2>
            </div>
            <Link className="button" href="https://cutsoon.in">
              Open cutsoon.in
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
