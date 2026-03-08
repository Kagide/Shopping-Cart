/**
 * ProductCard.jsx
 * Individual product card with image lazy loading,
 * hover reveal overlay, add-to-cart animation, and rating display.
 */

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@hooks/useCart";
import { formatPrice } from "@data/products";
import { productCardVariants } from "@animations/motionVariants";
import styles from "./ProductCard.module.css";

export default function ProductCard({ product }) {
  const { addItem, isInCart, getItemQuantity } = useCart();
  const [imageLoaded, setImageLoaded] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  const inCart = isInCart(product.id);
  const qty = getItemQuantity(product.id);
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  const handleAddToCart = useCallback(
    (e) => {
      e.stopPropagation();
      addItem(product);
      setJustAdded(true);
      setTimeout(() => setJustAdded(false), 1500);
    },
    [addItem, product]
  );

  return (
    <motion.article
      className={styles.card}
      variants={productCardVariants}
      whileHover="hover"
      role="article"
      aria-label={`${product.name} — ${formatPrice(product.price)}`}
    >
      {/* ── Image Container ── */}
      <div className={styles.imageWrap}>
        {/* Skeleton */}
        {!imageLoaded && <div className={styles.skeleton} aria-hidden="true" />}

        <img
          src={product.image}
          alt={product.name}
          className={`${styles.image} ${imageLoaded ? styles.imageLoaded : ""}`}
          onLoad={() => setImageLoaded(true)}
          onError={(e) => {
            const fallback = product.fallbackImage || "https://placehold.co/600x450/161616/c9a96e?text=Product";
            if (e.target.src !== fallback) e.target.src = fallback;
            setImageLoaded(true);
          }}
          loading="lazy"
          decoding="async"
        />

        {/* Badges */}
        <div className={styles.badges}>
          {product.badge && (
            <span className={styles.badge}>{product.badge}</span>
          )}
          {discount && (
            <span className={`${styles.badge} ${styles.discountBadge}`}>
              −{discount}%
            </span>
          )}
        </div>

        {/* Hover overlay with quick-add */}
        <motion.div
          className={styles.overlay}
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.22 }}
          aria-hidden="true"
        >
          <motion.button
            className={styles.quickAdd}
            onClick={handleAddToCart}
            whileTap={{ scale: 0.95 }}
            tabIndex={-1}
          >
            <AnimatePresence mode="wait">
              {justAdded ? (
                <motion.span
                  key="added"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                >
                  ✓ Added
                </motion.span>
              ) : (
                <motion.span
                  key="add"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                >
                  Quick Add
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </motion.div>
      </div>

      {/* ── Card Body ── */}
      <div className={styles.body}>
        {/* Category */}
        <span className={styles.category}>{product.category}</span>

        {/* Name */}
        <h3 className={styles.name}>{product.name}</h3>

        {/* Rating */}
        <div className={styles.rating} aria-label={`Rating: ${product.rating} out of 5`}>
          <StarRating rating={product.rating} />
          <span className={styles.reviewCount}>({product.reviewCount})</span>
        </div>

        {/* Description (truncated) */}
        <p className={styles.description}>{product.description}</p>

        {/* Tags */}
        {product.tags?.length > 0 && (
          <div className={styles.tags} aria-label="Product tags">
            {product.tags.map((tag) => (
              <span key={tag} className={styles.tag}>
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Price & CTA */}
        <div className={styles.footer}>
          <div className={styles.priceGroup}>
            <span className={styles.price}>{formatPrice(product.price)}</span>
            {product.originalPrice && (
              <span className={styles.originalPrice}>
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>

          <motion.button
            className={`${styles.addBtn} ${inCart ? styles.addBtnActive : ""}`}
            onClick={handleAddToCart}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.95 }}
            aria-label={
              inCart
                ? `Add another ${product.name} to cart (${qty} in cart)`
                : `Add ${product.name} to cart`
            }
          >
            <AnimatePresence mode="wait">
              {justAdded ? (
                <motion.span
                  key="added"
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className={styles.checkmark}
                >
                  ✓
                </motion.span>
              ) : (
                <motion.span
                  key="icon"
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                >
                  {inCart ? `+1 (${qty})` : "+"}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}

/* ── Star Rating Sub-Component ───────────────────────────────────── */
function StarRating({ rating }) {
  const full = Math.floor(rating);
  const partial = rating - full;

  return (
    <div className={styles.stars} role="presentation">
      {Array.from({ length: 5 }, (_, i) => {
        if (i < full) return <Star key={i} fill={1} />;
        if (i === full && partial > 0) return <Star key={i} fill={partial} />;
        return <Star key={i} fill={0} />;
      })}
      <span className={styles.ratingValue}>{rating}</span>
    </div>
  );
}

function Star({ fill }) {
  const id = `grad-${Math.random().toString(36).slice(2)}`;
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
      {fill > 0 && fill < 1 && (
        <defs>
          <linearGradient id={id}>
            <stop offset={`${fill * 100}%`} stopColor="#c9a96e" />
            <stop offset={`${fill * 100}%`} stopColor="rgba(255,255,255,0.15)" />
          </linearGradient>
        </defs>
      )}
      <path
        d="M6 1l1.545 3.13 3.455.5-2.5 2.44.59 3.43L6 8.885 2.91 10.5l.59-3.43L1 4.63l3.455-.5z"
        fill={
          fill === 1
            ? "#c9a96e"
            : fill === 0
            ? "rgba(255,255,255,0.12)"
            : `url(#${id})`
        }
      />
    </svg>
  );
}
