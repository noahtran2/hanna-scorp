"use client";

import styles from "../styles/Services.module.css";

const services = [
  {
    title: "Property Management",
    subtitle: "Oversight & Operations",
    items: [
      "Operational management",
      "Budget oversight",
      "Staff coordination",
      "Vendor & contractor compliance",
      "Building and safety compliance",
    ],
  },
  {
    title: "Compliance-Based Services",
    subtitle: "Permits & Coordination",
    items: [
      "Project permit acquisition and tracking",
      "Contractor registration management",
      "Inspection scheduling & coordination",
      "Code compliance monitoring",
      "Insurance, licensing, and bond management",
    ],
  },
  {
    title: "Marketing Services",
    subtitle: "Systems & Support",
    items: [
      "Marketing coordination and execution",
      "Email marketing and CRM organization",
      "Content and messaging support",
      "Vendor and partner coordination",
      "Brand consistency and documentation",
      "Marketing compliance (logos, disclosures, usage approvals)",
      "Event planning and outreach",
    ],
  },
];

export default function Services() {
  return (
    <section id="services" className={styles.services}>
      <div className={styles.container}>
        <div className={styles.header}>
          <p className={styles.kicker}>Services</p>
          <h2 className={styles.title}>Structured support across operations, compliance, and growth.</h2>
          <p className={styles.lead}>
            Choose the support you need—oversight, documentation, or coordination—so your team
            can focus on execution.
          </p>
        </div>

        <div className={styles.grid}>
          {services.map((s) => (
            <div key={s.title} className={styles.card}>
              <div className={styles.cardTop}>
                <h3>{s.title}</h3>
                <span className={styles.pill}>{s.subtitle}</span>
              </div>

              <ul className={styles.list}>
                {s.items.map((item) => (
                  <li key={item}>
                    <span className={styles.bullet} aria-hidden="true">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className={styles.ctaRow}>
          <p className={styles.ctaText}>
            Not sure what fits? We’ll help you define scope and next steps quickly.
          </p>
          <a className={styles.ctaBtn} href="/contact">Start the Conversation</a>
        </div>
      </div>
    </section>
  );
}
