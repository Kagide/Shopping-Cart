/**
 * Cart/index.jsx
 * Full cart page — displays all items with quantity controls,
 * order summary, and checkout CTA.
 */

import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { useCart } from "@hooks/useCart";
import { formatPrice } from "@data/products";
import CartItem from "@components/CartItem/CartItem";
import {
  pageVariants,
  staggerContainerVariants,
  cartItemVariants,
  fadeUpVariants,
  scrollRevealVariants,
} from "@animations/motionVariants";
import styles from "./Cart.module.css";

export default function Cart() {
  const { items, isEmpty, itemCount, subtotal, tax, total, clearCart } = useCart();

  return (
    <motion.div
      className={styles.page}
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <div className="container">
        {/* ── Header ── */}
        <motion.div
          className={styles.header}
          variants={fadeUpVariants}
          initial="hidden"
          animate="visible"
        >
          <div>
            <span className={styles.headerLabel}>Review</span>
            <h1 className={styles.heading}>Your Cart</h1>
          </div>
          {!isEmpty && (
            <div className={styles.headerRight}>
              <span className={styles.itemCount}>
                {itemCount} item{itemCount !== 1 ? "s" : ""}
              </span>
              <button
                className={styles.clearAll}
                onClick={clearCart}
                aria-label="Remove all items from cart"
              >
                Clear all
              </button>
            </div>
          )}
        </motion.div>

        {/* ── Divider ── */}
        <div className={styles.divider} />

        {/* ── Empty State ── */}
        {isEmpty ? (
          <motion.div
            className={styles.emptyState}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
          >
            <div className={styles.emptyOrb} aria-hidden="true" />
            <div className={styles.emptyMark} aria-hidden="true">✦</div>
            <h2 className={styles.emptyTitle}>Your cart is empty</h2>
            <p className={styles.emptyText}>
              You haven't added anything yet. Explore our collection of
              premium goods and find something worth keeping.
            </p>
            <Link to="/shop">
              <motion.button
                className={styles.shopBtn}
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.96 }}
              >
                Explore Collection
                <ArrowIcon />
              </motion.button>
            </Link>
          </motion.div>
        ) : (
          /* ── Cart Layout ── */
          <div className={styles.layout}>
            {/* Left: Items List */}
            <motion.div
              className={styles.itemsList}
              variants={staggerContainerVariants}
              initial="hidden"
              animate="visible"
            >
              {/* Column Headers */}
              <div className={styles.columnHeaders} aria-hidden="true">
                <span>Product</span>
                <span style={{ marginLeft: "auto", paddingRight: "0.5rem" }}>Total</span>
              </div>

              <AnimatePresence initial={false}>
                {items.map((item) => (
                  <motion.div
                    key={item.id}
                    variants={cartItemVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    layout
                  >
                    <CartItem item={item} />
                  </motion.div>
                ))}
              </AnimatePresence>

              {/* Continue Shopping */}
              <div className={styles.continueShopping}>
                <Link to="/shop" className={styles.continueLink}>
                  ← Continue Shopping
                </Link>
              </div>
            </motion.div>

            {/* Right: Order Summary */}
            <motion.div
              className={styles.summary}
              variants={scrollRevealVariants}
              initial="offscreen"
              whileInView="onscreen"
              viewport={{ once: true }}
            >
              <div className={styles.summaryCard}>
                <h2 className={styles.summaryTitle}>Order Summary</h2>

                <div className={styles.summaryRows}>
                  <div className={styles.summaryRow}>
                    <span className={styles.summaryLabel}>
                      Subtotal ({itemCount} item{itemCount !== 1 ? "s" : ""})
                    </span>
                    <motion.span
                      key={subtotal}
                      className={styles.summaryValue}
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      {formatPrice(subtotal)}
                    </motion.span>
                  </div>

                  <div className={styles.summaryRow}>
                    <span className={styles.summaryLabel}>Shipping</span>
                    <span className={`${styles.summaryValue} ${subtotal >= 500 ? styles.free : ""}`}>
                      {subtotal >= 500 ? "Free" : formatPrice(15)}
                    </span>
                  </div>

                  <div className={styles.summaryRow}>
                    <span className={styles.summaryLabel}>Tax (8%)</span>
                    <motion.span
                      key={tax}
                      className={styles.summaryValue}
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      {formatPrice(tax)}
                    </motion.span>
                  </div>
                </div>

                <div className={styles.summaryTotal}>
                  <span className={styles.totalLabel}>Total</span>
                  <motion.span
                    key={total}
                    className={styles.totalValue}
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  >
                    {formatPrice(total + (subtotal < 500 ? 15 : 0))}
                  </motion.span>
                </div>

                {/* Checkout CTA */}
                <motion.button
                  className={styles.checkoutBtn}
                  whileHover={{ scale: 1.02, y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  aria-label="Proceed to checkout"
                >
                  Proceed to Checkout
                  <LockIcon />
                </motion.button>

                {/* Trust Signals */}
                <div className={styles.trustSignals}>
                  {[
                    { icon: "🔒", text: "Secure SSL Checkout" },
                    { icon: "↩", text: "30-Day Free Returns" },
                    { icon: "✦", text: "Lifetime Guarantee" },
                  ].map(({ icon, text }) => (
                    <div key={text} className={styles.trustItem}>
                      <span aria-hidden="true">{icon}</span>
                      <span>{text}</span>
                    </div>
                  ))}
                </div>

                {/* Shipping threshold notice */}
                {subtotal < 500 && (
                  <motion.p
                    className={styles.shippingNotice}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    Add{" "}
                    <strong>{formatPrice(500 - subtotal)}</strong>{" "}
                    more to qualify for free shipping.
                  </motion.p>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </div>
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

function LockIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <rect x="2" y="6" width="10" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M4.5 6V4.5a2.5 2.5 0 015 0V6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
