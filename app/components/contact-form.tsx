"use client";

import { useState, type FormEvent } from "react";

interface FormState {
  name: string;
  email: string;
  phone: string;
  company: string;
  message: string;
}

const initialState: FormState = {
  name: "",
  email: "",
  phone: "",
  company: "",
  message: "",
};

export default function ContactForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  function handleReset() {
    setForm(initialState);
    setSubmitted(false);
  }

  if (submitted) {
    return (
      <div className="contact-form-card contact-form-success" role="status" aria-live="polite">
        <span className="contact-success-icon" aria-hidden="true">✓</span>
        <h3>Thanks for reaching out{form.name ? `, ${form.name}` : ""}!</h3>
        <p>
          We&apos;ve received your message and our team will connect with you shortly to explore the right digital solutions for your business.
        </p>
        <div className="contact-success-actions">
          <a
            className="button button-lime"
            href="https://pandaece.com/book-a-meeting/"
            target="_blank"
            rel="noreferrer"
          >
            Book a Meeting <span aria-hidden="true">↗</span>
          </a>
          <button type="button" className="button button-outline" onClick={handleReset}>
            Send Another Message
          </button>
        </div>
      </div>
    );
  }

  return (
    <form className="contact-form-card" onSubmit={handleSubmit}>
      <h3>Get in Touch</h3>
      <div className="contact-form-grid">
        <div className="contact-field">
          <label htmlFor="contact-name">Name</label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            required
            value={form.name}
            onChange={(event) => setForm({ ...form, name: event.target.value })}
          />
        </div>

        <div className="contact-field">
          <label htmlFor="contact-email">Email</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            required
            value={form.email}
            onChange={(event) => setForm({ ...form, email: event.target.value })}
          />
        </div>

        <div className="contact-field">
          <label htmlFor="contact-phone">Phone</label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+91 98765 43210"
            value={form.phone}
            onChange={(event) => setForm({ ...form, phone: event.target.value })}
          />
        </div>

        <div className="contact-field">
          <label htmlFor="contact-company">Company</label>
          <input
            id="contact-company"
            name="company"
            type="text"
            autoComplete="organization"
            placeholder="Your company name"
            value={form.company}
            onChange={(event) => setForm({ ...form, company: event.target.value })}
          />
        </div>

        <div className="contact-field contact-field-full">
          <label htmlFor="contact-message">Message</label>
          <textarea
            id="contact-message"
            name="message"
            rows={4}
            placeholder="Tell us about your business goals..."
            required
            value={form.message}
            onChange={(event) => setForm({ ...form, message: event.target.value })}
          />
        </div>
      </div>

      <button type="submit" className="button button-lime contact-submit">
        Connect With Us <span aria-hidden="true">→</span>
      </button>
    </form>
  );
}
