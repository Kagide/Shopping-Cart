/**
 * Hero.jsx
 * Full-viewport hero section with staggered text reveals
 * and a floating abstract visual element.
 */

import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { heroTitleVariants, floatVariants, fadeUpVariants } from "@animations/motionVariants";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero} aria-label="Hero section">
      {/* Background decorative elements */}
      <div className={styles.bgGrid} aria-hidden="true" />
      <motion.div
        className={styles.bgOrb1}
        animate={{ scale: [1, 1.15, 1], opacity: [0.15, 0.25, 0.15] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
      />
      <motion.div
        className={styles.bgOrb2}
        animate={{ scale: [1.1, 1, 1.1], opacity: [0.1, 0.2, 0.1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        aria-hidden="true"
      />

      <div className={`container ${styles.content}`}>
        {/* Left: Copy */}
        <div className={styles.copy}>
          <motion.div
            className={styles.tagline}
            variants={fadeUpVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.1 }}
          >
            <span className={styles.taglineDot} aria-hidden="true" />
            Curated Luxury Collection
          </motion.div>

          <h1 className={styles.headline}>
            <motion.span
              className={styles.headlineLine}
              custom={0}
              variants={heroTitleVariants}
              initial="hidden"
              animate="visible"
            >
              Objects
            </motion.span>
            <motion.span
              className={`${styles.headlineLine} ${styles.italic}`}
              custom={1}
              variants={heroTitleVariants}
              initial="hidden"
              animate="visible"
            >
              worth
            </motion.span>
            <motion.span
              className={styles.headlineLine}
              custom={2}
              variants={heroTitleVariants}
              initial="hidden"
              animate="visible"
            >
              keeping.
            </motion.span>
          </h1>

          <motion.p
            className={styles.subtext}
            variants={fadeUpVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.55 }}
          >
            A considered edit of premium goods designed to last a lifetime.
            No fast fashion. No compromise.
          </motion.p>

          <motion.div
            className={styles.ctaGroup}
            variants={fadeUpVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.7 }}
          >
            <Link to="/shop">
              <motion.button
                className={styles.ctaPrimary}
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.96 }}
              >
                Shop Collection
                <ArrowIcon />
              </motion.button>
            </Link>
            <a href="#featured" className={styles.ctaGhost}>
              View Featured
            </a>
          </motion.div>

          {/* Stats row */}
          <motion.div
            className={styles.stats}
            variants={fadeUpVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.85 }}
          >
            {[
              { value: "12+", label: "Premium Brands" },
              { value: "4.8★", label: "Avg. Rating" },
              { value: "Free", label: "Over $500" },
            ].map(({ value, label }) => (
              <div key={label} className={styles.stat}>
                <span className={styles.statValue}>{value}</span>
                <span className={styles.statLabel}>{label}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right: Visual */}
        <motion.div
          className={styles.visual}
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
        >
          <motion.div className={styles.visualCard} variants={floatVariants} animate="animate">
            <div className={styles.visualImg}>
              <img
                src="https://placehold.co/500x650/161616/c9a96e?text=LUXE+CART"
                alt="Featured luxury watch"
                className={styles.heroImg}
                loading="eager"
              />
            </div>
            <div className={styles.visualOverlay}>
              <div className={styles.visualTag}>
                <span className={styles.visualDot} />
                Obsidian Chronograph
              </div>
              <span className={styles.visualPrice}>$895</span>
            </div>
          </motion.div>

          {/* Floating accent chips */}
          <motion.div
            className={`${styles.chip} ${styles.chip1}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            ✦ Swiss Made
          </motion.div>
          <motion.div
            className={`${styles.chip} ${styles.chip2}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
          >
            ★ 4.9 Rating
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className={styles.scrollIndicator}
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        aria-label="Scroll down"
      >
        <div className={styles.scrollLine} />
        <span className={styles.scrollText}>Scroll</span>
      </motion.div>
    </section>
  );
}

function ArrowIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
