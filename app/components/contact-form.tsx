"use client";

import { useState, type FormEvent } from "react";
import { Doodle } from "./doodle";
import { Reveal } from "./reveal";

// Posts to /api/contact, which emails the enquiry to the studio inbox.
export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSending(true);
    setError(null);
    const payload = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Request failed");
      setSent(true);
    } catch {
      setError("Something went wrong. Please try again or email us directly.");
    } finally {
      setSending(false);
    }
  }

  return (
    <section className="section">
      <span className="glow glow--cyan" style={{ top: "10%", left: "-14%" }} aria-hidden="true" />
      <div className="container">
        <Reveal className="head">
          <Doodle name="squiggle" color="cyan" className="head__doodle" />
          <h2 data-reveal>Start a project</h2>
          <p className="lead" data-reveal>
            Tell us what you are building. We reply to every enquiry within one working day.
          </p>
        </Reveal>

        <Reveal className="contact-card spot">
          <div data-reveal>
            {sent ? (
              <div className="form__done" role="status">
                <h3>Message received.</h3>
                <p>We will be in touch within one working day. Keep an eye on your inbox.</p>
              </div>
            ) : (
              <form className="form" onSubmit={onSubmit}>
                <div className="form__row">
                  <div className="field">
                    <label htmlFor="cf-name">Name</label>
                    <input id="cf-name" name="name" type="text" placeholder="Your name" required />
                  </div>
                  <div className="field">
                    <label htmlFor="cf-email">Email</label>
                    <input id="cf-email" name="email" type="email" placeholder="you@company.com" required />
                  </div>
                </div>
                <div className="field">
                  <label htmlFor="cf-company">Company</label>
                  <input id="cf-company" name="company" type="text" placeholder="Company or project name" />
                </div>
                <div className="field">
                  <label htmlFor="cf-budget">Budget</label>
                  <select id="cf-budget" name="budget" defaultValue="">
                    <option value="">Select a range</option>
                    <option>Under $10,000</option>
                    <option>$10,000 – $25,000</option>
                    <option>$25,000 – $50,000</option>
                    <option>$50,000+</option>
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="cf-brief">About your project</label>
                  <textarea
                    id="cf-brief"
                    name="brief"
                    rows={5}
                    required
                    placeholder="What are you building? What is the timeline, and are there any specific goals?"
                  />
                </div>
                {error && (
                  <p className="form__error" role="alert">
                    {error}
                  </p>
                )}
                <button type="submit" className="btn btn--primary form__submit" disabled={sending}>
                  {sending ? "Sending…" : "Send message"}
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
