"use client";

import { useState } from "react";
import styles from "../styles/Navbar.module.css";
import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        {/* Logo */}
        <Link href="/" className={styles.logo} onClick={() => setOpen(false)}>
          <Image
            src="/images/cedars-logo.jpeg"
            alt="Cedars Collect Co"
            width={420}
            height={120}
            priority
            className={styles.logoImg}
          />
        </Link>



        {/* Hamburger (mobile only) */}
        <button
          className={styles.hamburger}
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          ☰
        </button>

        {/* Links + CTA */}
        <div className={`${styles.links} ${open ? styles.show : ""}`}>
          <a href="/#home" onClick={() => setOpen(false)}>Home</a>
          <a href="/#about" onClick={() => setOpen(false)}>About</a>
          <a href="/#services" onClick={() => setOpen(false)}>Services</a>

          <Link href="/contact" className={styles.cta} onClick={() => setOpen(false)}>
            Contact
          </Link>
        </div>
      </div>
    </nav>
  );
}
