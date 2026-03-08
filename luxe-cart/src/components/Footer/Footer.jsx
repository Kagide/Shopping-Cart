/**
 * Footer.jsx
 * Site-wide footer with newsletter prompt, nav links, and legal copy.
 */

import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { scrollRevealVariants } from "@animations/motionVariants";
import styles from "./Footer.module.css";

const NAV_GROUPS = [
  {
    heading: "Shop",
    links: [
      { label: "All Products", to: "/shop" },
      { label: "Accessories", to: "/shop?category=Accessories" },
      { label: "Fragrance", to: "/shop?category=Fragrance" },
      { label: "Apparel", to: "/shop?category=Apparel" },
      { label: "Homeware", to: "/shop?category=Homeware" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About", to: "/" },
      { label: "Sustainability", to: "/" },
      { label: "Careers", to: "/" },
      { label: "Press", to: "/" },
    ],
  },
  {
    heading: "Support",
    links: [
      { label: "FAQ", to: "/" },
      { label: "Shipping", to: "/" },
      { label: "Returns", to: "/" },
      { label: "Contact", to: "/" },
    ],
  },
];

export default function Footer() {
  return (
    <motion.footer
      className={styles.footer}
      variants={scrollRevealVariants}
      initial="offscreen"
      whileInView="onscreen"
      viewport={{ once: true, amount: 0.1 }}
      role="contentinfo"
    >
      <div className={`container ${styles.inner}`}>
        {/* Top: brand + nav groups */}
        <div className={styles.top}>
          {/* Brand */}
          <div className={styles.brand}>
            <Link to="/" className={styles.logo} aria-label="LUXE CART Home">
              <span className={styles.logoMark}>✦</span>
              <span className={styles.logoText}>LUXE</span>
            </Link>
            <p className={styles.brandTagline}>
              Objects worth keeping. Designed to outlast trends and reward daily use.
            </p>
            <div className={styles.socials} aria-label="Social media links">
              {["Instagram", "Twitter", "Pinterest"].map((s) => (
                <a key={s} href="/" className={styles.socialLink} aria-label={s}>
                  {s[0]}
                </a>
              ))}
            </div>
          </div>

          {/* Nav Groups */}
          <div className={styles.navGroups}>
            {NAV_GROUPS.map((group) => (
              <div key={group.heading} className={styles.navGroup}>
                <h3 className={styles.navHeading}>{group.heading}</h3>
                <ul className={styles.navList}>
                  {group.links.map(({ label, to }) => (
                    <li key={label}>
                      <Link to={to} className={styles.navLink}>
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className={styles.divider} />

        {/* Bottom */}
        <div className={styles.bottom}>
          <p className={styles.legal}>
            © {new Date().getFullYear()} LUXE CART. All rights reserved.
          </p>
          <div className={styles.legalLinks}>
            {["Privacy Policy", "Terms of Service", "Cookie Settings"].map((l) => (
              <a key={l} href="/" className={styles.legalLink}>
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
    </motion.footer>
  );
}
