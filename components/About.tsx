"use client";

import styles from "../styles/About.module.css";

export default function About() {
  return (
    <section id="about" className={styles.about}>
      <div className={styles.container}>
        <div className={styles.header}>
          <p className={styles.kicker}>About Cedars</p>
          <h2 className={styles.title}>A trusted, behind-the-scenes partner.</h2>
          <p className={styles.lead}>
            Cedars Collect, Co. is a multi-disciplinary operations, compliance, and business
            support firm providing property management services and regulatory coordination
            across multiple industries.
          </p>
        </div>

        <div className={styles.grid}>
          <div className={styles.card}>
            <h3>What we do</h3>
            <p>
              We manage the systems, documentation, and processes that allow properties and
              organizations to operate efficiently, compliantly, and with long-term stability.
              Our team includes licensed real estate professionals to support informed services
              of property operations and adherence to applicable regulatory requirements.
            </p>
          </div>

          <div className={styles.card}>
            <h3>How we work</h3>
            <p>
              We take an embedded, hands-on approach—operating as a true extension of the
              teams we support. By streamlining operations, and prioritizing accuracy, 
              we manage the operational details that protect assets and reduce risk.
            </p>
          </div>

          <div className={styles.cardHighlight}>
            <p className={styles.mantraLabel}>Mantra</p>
            <p className={styles.mantra}>Guiding Growth, Cultivating Success</p>

            <div className={styles.divider} />

            <p className={styles.missionLabel}>Mission</p>
            <p className={styles.mission}>
            Our mission is to guide organizations towards growth by providing disciplined 
            management, proactive compliance, and strategic support that protects assets, 
            reduces risk, and ultimately cultivates success.
            </p>
          </div>
        </div>

        
      </div>
    </section>
  );
}
