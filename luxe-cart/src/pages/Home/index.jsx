/**
 * Home/index.jsx
 * Landing page — Hero + featured products fetched from FakeStore API.
 */

import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Hero from "@components/Hero/Hero";
import ProductCard from "@components/ProductCard/ProductCard";
import { useProducts } from "@hooks/useProducts";
import { CATEGORY_MAP } from "@data/products";
import {
  pageVariants,
  staggerContainerVariants,
  productCardVariants,
  scrollRevealVariants,
  fadeUpVariants,
} from "@animations/motionVariants";
import styles from "./Home.module.css";

export default function Home() {
  // Fetch all products; slice first 4 as "featured"
  const { products, loading, error } = useProducts("All");
  const featured = products.slice(0, 4);

  return (
    <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
      <Hero />

      {/* ── Featured Section ── */}
      <section id="featured" className={styles.featured} aria-labelledby="featured-heading">
        <div className="container">
          <motion.div
            className={styles.sectionHeader}
            variants={scrollRevealVariants}
            initial="offscreen"
            whileInView="onscreen"
            viewport={{ once: true, amount: 0.3 }}
          >
            <span className={styles.sectionLabel}>Featured</span>
            <h2 className={styles.sectionTitle} id="featured-heading">Carefully Selected</h2>
            <p className={styles.sectionSubtext}>
              Each piece chosen for its exceptional craft, longevity, and quiet confidence.
            </p>
          </motion.div>

          {/* Loading skeletons */}
          {loading && (
            <div className="product-grid">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className={styles.skeletonCard} aria-hidden="true">
                  <div className={styles.skeletonImg} />
                  <div className={styles.skeletonBody}>
                    <div className={`${styles.skeletonLine} ${styles.short}`} />
                    <div className={`${styles.skeletonLine} ${styles.long}`} />
                    <div className={`${styles.skeletonLine} ${styles.med}`} />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Error */}
          {error && (
            <p className={styles.errorMsg}>Could not load products: {error}</p>
          )}

          {/* Product Grid */}
          {!loading && !error && (
            <motion.div
              className="product-grid"
              variants={staggerContainerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.05 }}
            >
              {featured.map((product) => (
                <motion.div key={product.id} variants={productCardVariants}>
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </motion.div>
          )}

          <motion.div
            className={styles.viewAll}
            variants={scrollRevealVariants}
            initial="offscreen"
            whileInView="onscreen"
            viewport={{ once: true }}
          >
            <Link to="/shop">
              <motion.button
                className={styles.viewAllBtn}
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.97 }}
              >
                View Full Collection
                <ArrowIcon />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── Brand Philosophy ── */}
      <section className={styles.manifesto} aria-labelledby="manifesto-heading">
        <div className="container">
          <motion.div
            className={styles.manifestoInner}
            variants={scrollRevealVariants}
            initial="offscreen"
            whileInView="onscreen"
            viewport={{ once: true, amount: 0.3 }}
          >
            <div className={styles.manifestoLeft}>
              <span className={styles.sectionLabel}>Our Philosophy</span>
              <h2 className={styles.manifestoTitle} id="manifesto-heading">
                Less, but<br /><em>better.</em>
              </h2>
            </div>
            <div className={styles.manifestoRight}>
              <p>
                We believe in objects that earn their place. Everything in our
                collection is sourced directly from makers who share our refusal
                to compromise — on materials, process, or longevity.
              </p>
              <p>
                No trend-chasing. No synthetic fill. No planned obsolescence.
                Just things made the right way, designed to be used every day.
              </p>
              <div className={styles.pillars}>
                {["Ethical Sourcing", "Lifetime Guarantee", "Carbon Neutral Shipping", "No Fast Fashion"].map((p) => (
                  <div key={p} className={styles.pillar}>
                    <span className={styles.pillarCheck} aria-hidden="true">✦</span>
                    <span>{p}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Category Grid ── */}
      <section className={styles.categories} aria-labelledby="categories-heading">
        <div className="container">
          <motion.h2
            className={styles.sectionTitle}
            id="categories-heading"
            style={{ textAlign: "center", marginBottom: "var(--space-10)" }}
            variants={scrollRevealVariants}
            initial="offscreen"
            whileInView="onscreen"
            viewport={{ once: true }}
          >
            Shop by Category
          </motion.h2>

          <motion.div
            className={styles.categoryGrid}
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
            {[
              { name: "Electronics",      slug: "electronics",      img: "https://placehold.co/400x400/161616/c9a96e?text=Electronics" },
              { name: "Jewellery",        slug: "jewelery",         img: "https://placehold.co/400x400/161616/c9a96e?text=Jewellery" },
              { name: "Men's Clothing",   slug: "men's clothing",   img: "https://placehold.co/400x400/161616/c9a96e?text=Men%27s+Clothing" },
              { name: "Women's Clothing", slug: "women's clothing", img: "https://placehold.co/400x400/161616/c9a96e?text=Women%27s+Clothing" },
            ].map((cat) => (
              <motion.div key={cat.name} variants={productCardVariants}>
                <Link to={`/shop?category=${encodeURIComponent(cat.name)}`} className={styles.categoryCard}>
                  <div className={styles.categoryImg}>
                    <img src={cat.img} alt={cat.name} loading="lazy" decoding="async" />
                  </div>
                  <div className={styles.categoryInfo}>
                    <span className={styles.categoryName}>{cat.name}</span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
}

function ArrowIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
