"use client";

import { useState } from "react";

const initialForm = {
  name: "",
  company: "",
  email: "",
  service: "Salon Booking Platform",
  message: "",
};

export default function ContactForm() {
  const [formData, setFormData] = useState(initialForm);
  const [status, setStatus] = useState({ type: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: "", message: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Unable to send inquiry.");
      }

      setStatus({ type: "success", message: result.message });
      setFormData(initialForm);
    } catch (error) {
      setStatus({
        type: "error",
        message: error.message || "Unable to send inquiry.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="contact-card" onSubmit={handleSubmit}>
      <div className="section-heading compact">
        <p className="eyebrow">Send a message</p>
        <h2>Tell us what you need.</h2>
        <p className="section-copy">
          This form can now forward submissions into your Google Sheet through a
          webhook.
        </p>
      </div>

      <div className="form-grid">
        <label>
          Name
          <input
            name="name"
            onChange={handleChange}
            placeholder="Jane Doe"
            required
            type="text"
            value={formData.name}
          />
        </label>
        <label>
          Company
          <input
            name="company"
            onChange={handleChange}
            placeholder="Your company"
            type="text"
            value={formData.company}
          />
        </label>
        <label>
          Email
          <input
            name="email"
            onChange={handleChange}
            placeholder="jane@company.com"
            required
            type="email"
            value={formData.email}
          />
        </label>
        <label>
          Service
          <select name="service" onChange={handleChange} value={formData.service}>
            <option>Salon Booking Platform</option>
            <option>Customer Booking Experience</option>
            <option>Salon Operations</option>
            <option>Digital Growth</option>
          </select>
        </label>
      </div>

      <label>
        Message
        <textarea
          name="message"
          onChange={handleChange}
          placeholder="Tell us a little about your goals, timeline, or current challenges."
          required
          rows="6"
          value={formData.message}
        />
      </label>

      <div className="contact-form-actions">
        <button className="button" disabled={isSubmitting} type="submit">
          {isSubmitting ? "Sending..." : "Send Inquiry"}
        </button>
        {status.message ? (
          <p
            className={status.type === "success" ? "form-status success" : "form-status error"}
            role="status"
          >
            {status.message}
          </p>
        ) : null}
      </div>
    </form>
  );
}
