import SectionHeading from "@/components/SectionHeading";
import { buildPageMetadata, milestones, principles, siteConfig } from "@/lib/site";

export const metadata = buildPageMetadata({
  title: "About",
  description:
    "Learn about Cottaway, a startup founded in 2026 in Aluva, Kuttamassery, currently building Cutsoon, a salon booking app and website.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <section className="page-intro">
        <div className="shell intro-grid">
          <div className="stack-lg">
            <p className="eyebrow">About Cottaway</p>
            <h1>A new company with a clear point of view.</h1>
            <p className="hero-copy">
              Cottaway launched in {siteConfig.startedYear} in Aluva,
              Kuttamassery, near the TCS iON building. Right now the company is
              focused on one product: Cutsoon.
            </p>
          </div>
          <div className="hero-panel">
            <p className="panel-label">Our focus</p>
            <ul className="panel-list">
              <li>Build and grow Cutsoon</li>
              <li>Keep the company story clear and real</li>
              <li>Create a strong first impression online</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionHeading
            eyebrow="Story"
            title="This first website now matches the real company details."
            text="The content has been updated to reflect the actual startup location, contact details, and the fact that Cutsoon is the only current project."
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

      <section className="section section-alt">
        <div className="shell">
          <SectionHeading
            eyebrow="Principles"
            title="How we want the company to feel from the start."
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
