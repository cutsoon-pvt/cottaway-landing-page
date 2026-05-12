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
          <form className="contact-card" action="#">
            <div className="section-heading compact">
              <p className="eyebrow">Send a message</p>
              <h2>Tell us what you need.</h2>
              <p className="section-copy">
                This can work as your first contact form until you connect it to
                email or a backend service.
              </p>
            </div>

            <div className="form-grid">
              <label>
                Name
                <input name="name" type="text" placeholder="Jane Doe" />
              </label>
              <label>
                Company
                <input name="company" type="text" placeholder="Your company" />
              </label>
              <label>
                Email
                <input name="email" type="email" placeholder="jane@company.com" />
              </label>
              <label>
                Service
                <select name="service" defaultValue="Cloud Foundations">
                  <option>Cloud Foundations</option>
                  <option>Security by Design</option>
                  <option>Data Systems</option>
                  <option>Delivery Enablement</option>
                </select>
              </label>
            </div>

            <label>
              Message
              <textarea
                name="message"
                rows="6"
                placeholder="Tell us a little about your goals, timeline, or current challenges."
              />
            </label>

            <button className="button" type="submit">
              Send Inquiry
            </button>
          </form>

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
