"use client";
import Image from "next/image";
import styles from "../styles/Hero.module.css";

export default function Hero() {
  return (
    <section id="home" className={styles.hero}>
      {/* Background Image */}
      <Image
        src="/images/cedars-logo.jpeg" // swap to a professional image (buildings, plans, ops team, etc.)
        alt="Operations and compliance support"
        fill
        className={styles.heroImage}
        priority
      />

      {/* Overlay */}
      <div className={styles.heroOverlay}></div>

      {/* Content */}
      <div className={styles.innerContainer}>
        {/* Left Column: Headline + CTA */}
        <div className={styles.left}>
          <h1>Operational Services.<br />Regulatory Clarity.<br />Sustainable Growth.</h1>

          <p className={styles.subtext}>
            Cedars Collect, Co. is a multi-disciplinary operations, compliance, and marketing services firm
            providing property management services and regulatory coordination across asset-driven
            industries—so organizations can operate efficiently, compliantly, and with long-term stability.
          </p>

          <div className={styles.ctaButtons}>
            <a href="/contact" className={styles.primaryBtn}>
              Request a Consultation
            </a>
            <a href="#services" className={styles.secondaryBtn}>
              Explore Services
            </a>
          </div>

          {/* Small trust line under CTA (optional but strong) */}
          {/* <p className={styles.microTrust}>
            Embedded support • Documentation-first • Risk-aware operations
          </p> */}
        </div>

        {/* Right Column: Capability + CTA Panel */}
        <div className={styles.right}>
          {/* Capability Box (replaces “Trusted Protection”) */}
          <div className={styles.statsBox}>
            <h3 className={styles.statsTitle}>What We Support</h3>

            <div className={styles.statsGrid}>
              <div className={styles.statItem}>
                <div className={styles.statValue}>Real Estate</div>
                <div className={styles.statLabel}>Services & Operations</div>
              </div>
              <div className={styles.statItem}>
                <div className={styles.statValue}>Compliance</div>
                <div className={styles.statLabel}>Permits & Coordination</div>
              </div>
              <div className={styles.statItem}>
                <div className={styles.statValue}>Business Admin</div>
                <div className={styles.statLabel}>Systems & Support</div>
              </div>
            </div>
            <div className={styles.statsFooter}>
              <span>● Property operations services</span>
              <span>● Contractor & vendor compliance</span>
            </div>
          </div>

          {/* Consultation Box (replaces “Quick Quote”) */}
          <div className={styles.quoteBox}>
            <h2>Let’s Get Organized—Fast.</h2>
            <p>
              Tell us what you’re managing. We’ll identify gaps, reduce risk, and build the structure
              that keeps operations moving.
            </p>

            <a href="/contact" className={styles.primaryBtn}>
              Start the Conversation
            </a>

            <ul className={styles.benefits}>
              <li>✓ Clear scope</li>
              <li>✓ Compliance support</li>
              <li>✓ Reliable services</li>
            </ul>

            {/* Mantra callout */}
            {/* <div className={styles.mantra}>
              <strong>Guiding Growth, Cultivating Success</strong>
            </div> */}
          </div>
        </div>
      </div>
    </section>
  );
}
