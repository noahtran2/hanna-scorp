"use client";

import { useState } from "react";
import styles from "@/styles/Contact.module.css";

export default function ContactPage() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
  
    const form = e.currentTarget;
    const formData = new FormData(form);
  
    try {
      const res = await fetch("https://formspree.io/f/xkooebpq", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: formData,
      });
  
      if (!res.ok) throw new Error("Failed");
  
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }
  

  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.container}>
          <p className={styles.kicker}>Contact Us</p>
          <h1 className={styles.title}>Start the conversation.</h1>
          <p className={styles.lead}>
            Tell us what you’re managing and what you need support with. We’ll follow up with next steps.
          </p>
        </div>
      </section>

      <section className={styles.body}>
        <div className={styles.container}>
          <div className={styles.grid}>
            <div className={styles.card}>
              <h2 className={styles.cardTitle}>Send a message</h2>
              <p className={styles.cardSub}>
                Provide your details and a brief note. We’ll route your request to the right service category.
              </p>

              <form className={styles.form} onSubmit={handleSubmit}>
              <input type="hidden" name="subject" value="New Cedars Collect Co Contact Form Submission" />


                {/* 1) Name */}
                <div className={styles.row}>
                  <label className={styles.label} htmlFor="name">Name</label>
                  <input
                    className={styles.input}
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Your full name"
                    required
                  />
                </div>

                {/* 2) Contact Information */}
                <div className={styles.twoCol}>
                  <div className={styles.row}>
                    <label className={styles.label} htmlFor="email">Email</label>
                    <input
                      className={styles.input}
                      id="email"
                      name="email"
                      type="email"
                      placeholder="you@company.com"
                      required
                    />
                  </div>

                  <div className={styles.row}>
                    <label className={styles.label} htmlFor="phone">Phone (optional)</label>
                    <input
                      className={styles.input}
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="(555) 555-5555"
                    />
                  </div>
                </div>

                {/* 3) Reason for contacting */}
                <div className={styles.row}>
                  <label className={styles.label} htmlFor="reason">Reason for contacting</label>
                  <select className={styles.select} id="reason" name="reason" required>
                    <option value="">Select one</option>
                    <option value="Property Management Oversight">Property Management Services</option>
                    <option value="Compliance-Based Services">Compliance-Based Services</option>
                    <option value="Marketing & Business Support">Marketing Services</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className={styles.row}>
                  <label className={styles.label} htmlFor="message">Message</label>
                  <textarea
                    className={styles.textarea}
                    id="message"
                    name="message"
                    placeholder="Briefly describe what you need help with..."
                    rows={6}
                    required
                  />
                </div>

                <button className={styles.button} type="submit" disabled={status === "sending"}>
                  {status === "sending" ? "Sending..." : "Submit"}
                </button>

                {status === "sent" && (
                  <p className={styles.success}>Thanks — your message was sent. We’ll follow up shortly.</p>
                )}
                {status === "error" && (
                  <p className={styles.error}>Something went wrong. Please try again.</p>
                )}
              </form>
            </div>

            <aside className={styles.side}>
              <div className={styles.sideCard}>
                <h3>What to include</h3>
                <ul>
                  <li>Property / project location (if applicable)</li>
                  <li>Timeline or urgency</li>
                  <li>Any permits, deadlines, or compliance requirements</li>
                </ul>
              </div>

              <div className={styles.sideCard}>
                <h3>Service Categories</h3>
                <p className={styles.small}>
                  Real Estate services, compliance coordination, and business administration support —
                  structured for regulated, asset-driven operations.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
}
