import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import {
  buildPageMetadata,
  milestones,
  principles,
  serviceHighlights,
  siteConfig,
} from "@/lib/site";

export const metadata = buildPageMetadata({
  title: "Home",
  description:
    "Meet Cottaway, a startup launched in 2026 and currently building Cutsoon, a salon booking app and website at cutsoon.in.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <section className="hero-section">
        <div className="shell hero-grid">
          <div className="stack-lg">
            <p className="eyebrow">Founded in {siteConfig.startedYear}</p>
            <h1 className="hero-title">
              The first Cottaway website, built around Cutsoon and our 2026 startup journey.
            </h1>
            <p className="hero-copy">
              Cottaway is a startup company based in Aluva, Kuttamassery, near
              the TCS iON building. Our current focus is Cutsoon, a salon booking
              app and website made to simplify appointments.
            </p>
            <div className="button-row">
              <Link className="button" href="https://cutsoon.in">
                Visit Cutsoon
              </Link>
              <Link className="button button-ghost" href="/contact">
                Contact the Team
              </Link>
            </div>
          </div>

          <div className="hero-panel">
            <p className="panel-label">Current focus</p>
            <ul className="panel-list">
              <li>One active project: Cutsoon</li>
              <li>Salon booking app and website</li>
              <li>Startup company launched in 2026</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionHeading
            eyebrow="What We Do"
            title="A focused startup story centered on one live product."
            text="Instead of a broad agency message, the website now clearly shows that Cottaway is a young company and Cutsoon is its current product."
          />

          <div className="card-grid">
            {serviceHighlights.map((service) => (
              <article className="card" key={service.name}>
                <p className="card-kicker">Service</p>
                <h3>{service.name}</h3>
                <p>{service.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="shell">
          <SectionHeading
            eyebrow="How We Started"
            title="A 2026 launch with a simple and honest direction."
            text="The site now reflects the company more accurately: a startup from Aluva, Kuttamassery with one main project, Cutsoon."
          />

          <div className="timeline-grid">
            {milestones.map((item) => (
              <article className="timeline-card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionHeading
            eyebrow="Working Style"
            title="Principles that shape the company from day one."
          />

          <div className="card-grid compact-grid">
            {principles.map((principle) => (
              <article className="card" key={principle.title}>
                <h3>{principle.title}</h3>
                <p>{principle.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
