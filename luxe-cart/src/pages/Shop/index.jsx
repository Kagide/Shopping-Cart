/**
 * Shop/index.jsx
 * Full product listing page — fetches live data from FakeStore API.
 */

import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import ProductCard from "@components/ProductCard/ProductCard";
import { CATEGORIES } from "@data/products";
import { useProducts } from "@hooks/useProducts";
import {
  pageVariants,
  staggerContainerVariants,
  productCardVariants,
  fadeUpVariants,
} from "@animations/motionVariants";
import styles from "./Shop.module.css";

const SORT_OPTIONS = [
  { value: "default",    label: "Featured" },
  { value: "price-asc",  label: "Price: Low → High" },
  { value: "price-desc", label: "Price: High → Low" },
  { value: "rating",     label: "Top Rated" },
];

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [sort, setSort] = useState("default");

  const urlCategory = searchParams.get("category") || "All";
  const [activeCategory, setActiveCategory] = useState(
    CATEGORIES.includes(urlCategory) ? urlCategory : "All"
  );

  useEffect(() => {
    if (CATEGORIES.includes(urlCategory)) setActiveCategory(urlCategory);
  }, [urlCategory]);

  const { products, loading, error } = useProducts(activeCategory, sort);

  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);
    if (cat === "All") {
      searchParams.delete("category");
    } else {
      searchParams.set("category", cat);
    }
    setSearchParams(searchParams);
  };

  return (
    <motion.div
      className={styles.page}
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <div className="container">
        {/* Header */}
        <motion.div className={styles.header} variants={fadeUpVariants} initial="hidden" animate="visible">
          <div>
            <span className={styles.headerLabel}>Collection</span>
            <h1 className={styles.heading}>Shop</h1>
          </div>
          <p className={styles.subheading}>
            {loading ? "Loading…" : error ? "—" : `${products.length} product${products.length !== 1 ? "s" : ""}`}
          </p>
        </motion.div>

        {/* Controls */}
        <motion.div className={styles.controls} variants={fadeUpVariants} initial="hidden" animate="visible" transition={{ delay: 0.1 }}>
          <div className={styles.categoryTabs} role="tablist" aria-label="Filter by category">
            {CATEGORIES.map((cat) => (
              <motion.button
                key={cat}
                role="tab"
                aria-selected={activeCategory === cat}
                className={`${styles.tab} ${activeCategory === cat ? styles.tabActive : ""}`}
                onClick={() => handleCategoryChange(cat)}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                disabled={loading}
              >
                {cat}
                {activeCategory === cat && (
                  <motion.span
                    className={styles.tabUnderline}
                    layoutId="tab-underline"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
              </motion.button>
            ))}
          </div>

          <div className={styles.sortWrap}>
            <label htmlFor="sort-select" className={styles.sortLabel}>Sort by:</label>
            <select
              id="sort-select"
              className={styles.sortSelect}
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              disabled={loading}
            >
              {SORT_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>
        </motion.div>

        <div className={styles.divider} />

        {/* API Badge */}
        <div className={styles.apiBadge} aria-label="Data source">
          <span className={styles.apiBadgeDot} />
          Live data from <a href="https://fakestoreapi.com" target="_blank" rel="noopener noreferrer">FakeStore API</a>
        </div>

        {/* Error */}
        {error && (
          <motion.div className={styles.errorState} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className={styles.errorIcon}>⚠</span>
            <p className={styles.errorTitle}>Failed to load products</p>
            <p className={styles.errorMsg}>{error}</p>
            <button className={styles.retryBtn} onClick={() => handleCategoryChange(activeCategory)}>
              Try again
            </button>
          </motion.div>
        )}

        {/* Skeleton */}
        {loading && !error && (
          <div className="product-grid" aria-busy="true" aria-label="Loading products">
            {Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)}
          </div>
        )}

        {/* Products */}
        {!loading && !error && (
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory + sort}
              className="product-grid"
              variants={staggerContainerVariants}
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
              role="region"
              aria-label={`${activeCategory} products`}
              aria-live="polite"
            >
              {products.map((product) => (
                <motion.div key={product.id} variants={productCardVariants}>
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        )}

        {!loading && !error && products.length === 0 && (
          <motion.div className={styles.empty} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            No products found in this category.
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}

function SkeletonCard() {
  return (
    <div className={styles.skeletonCard} aria-hidden="true">
      <div className={styles.skeletonImage} />
      <div className={styles.skeletonBody}>
        <div className={`${styles.skeletonLine} ${styles.skeletonShort}`} />
        <div className={`${styles.skeletonLine} ${styles.skeletonLong}`} />
        <div className={`${styles.skeletonLine} ${styles.skeletonMed}`} />
        <div className={styles.skeletonFooter}>
          <div className={`${styles.skeletonLine} ${styles.skeletonPrice}`} />
          <div className={styles.skeletonBtn} />
        </div>
      </div>
    </div>
  );
}
