import ContactForm from "@/components/ContactForm";
import { buildPageMetadata, contactPoints } from "@/lib/site";

export const metadata = buildPageMetadata({
  title: "Contact",
  description:
    "Contact Cottaway in Aluva, Kuttamassery, near TCS iON building, and learn more about Cutsoon at cutsoon.in.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <section className="page-intro">
        <div className="shell intro-grid">
          <div className="stack-lg">
            <p className="eyebrow">Contact</p>
            <h1>Talk with the Cottaway team.</h1>
            <p className="hero-copy">
              Reach us in Aluva, Kuttamassery, near the TCS iON building. You
              can contact us directly about Cutsoon and the company.
            </p>
          </div>
          <div className="hero-panel">
            <p className="panel-label">Reach us directly</p>
            <ul className="panel-list">
              {contactPoints.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}:</strong> {item.value}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell contact-layout">
          <ContactForm />

          <aside className="contact-sidebar">
            {contactPoints.map((item) => (
              <a className="info-card" href={item.href} key={item.label}>
                <p className="card-kicker">{item.label}</p>
                <h3>{item.value}</h3>
              </a>
            ))}
          </aside>
        </div>
      </section>
    </>
  );
}
