/**
 * CartSidebar.jsx
 * Slide-in cart drawer with AnimatePresence for enter/exit.
 * Displays cart items, subtotal, tax, and checkout CTA.
 */

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { useCart } from "@hooks/useCart";
import { formatPrice } from "@data/products";
import CartItem from "@components/CartItem/CartItem";
import { cartSidebarVariants, overlayVariants, cartItemVariants } from "@animations/motionVariants";
import styles from "./CartSidebar.module.css";

export default function CartSidebar() {
  const { isOpen, closeCart, items, isEmpty, itemCount, subtotal, tax, total, clearCart } = useCart();

  // Trap focus & lock body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  // Close on Escape key
  useEffect(() => {
    const handler = (e) => { if (e.key === "Escape") closeCart(); };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [closeCart]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className={styles.overlay}
            variants={overlayVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={closeCart}
            aria-hidden="true"
          />

          {/* Sidebar Panel */}
          <motion.aside
            className={styles.sidebar}
            variants={cartSidebarVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            role="dialog"
            aria-modal="true"
            aria-label="Shopping cart"
          >
            {/* Header */}
            <div className={styles.header}>
              <div className={styles.headerLeft}>
                <h2 className={styles.title}>Your Cart</h2>
                {!isEmpty && (
                  <span className={styles.count}>{itemCount} item{itemCount !== 1 ? "s" : ""}</span>
                )}
              </div>
              <div className={styles.headerRight}>
                {!isEmpty && (
                  <button
                    className={styles.clearBtn}
                    onClick={clearCart}
                    aria-label="Clear all items from cart"
                  >
                    Clear all
                  </button>
                )}
                <motion.button
                  className={styles.closeBtn}
                  onClick={closeCart}
                  aria-label="Close cart"
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.92 }}
                >
                  <CloseIcon />
                </motion.button>
              </div>
            </div>

            {/* Divider */}
            <div className={styles.divider} />

            {/* Content */}
            <div className={styles.content}>
              {isEmpty ? (
                <EmptyState closeCart={closeCart} />
              ) : (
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
              )}
            </div>

            {/* Footer / Summary */}
            {!isEmpty && (
              <motion.div
                className={styles.footer}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
              >
                <div className={styles.divider} />
                <div className={styles.summary}>
                  <div className={styles.summaryRow}>
                    <span>Subtotal</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  <div className={styles.summaryRow}>
                    <span>Tax (8%)</span>
                    <span>{formatPrice(tax)}</span>
                  </div>
                  <div className={`${styles.summaryRow} ${styles.totalRow}`}>
                    <span>Total</span>
                    <span className={styles.totalAmount}>{formatPrice(total)}</span>
                  </div>
                </div>

                <Link to="/cart" onClick={closeCart}>
                  <motion.button
                    className={styles.checkoutBtn}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    View Full Cart
                    <ArrowIcon />
                  </motion.button>
                </Link>

                <p className={styles.freeShipping}>
                  ✦ Free shipping on orders over $500
                </p>
              </motion.div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

function EmptyState({ closeCart }) {
  return (
    <motion.div
      className={styles.emptyState}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15 }}
    >
      <div className={styles.emptyIcon} aria-hidden="true">✦</div>
      <h3 className={styles.emptyTitle}>Your cart is empty</h3>
      <p className={styles.emptyText}>
        Discover our curated collection of premium goods.
      </p>
      <Link to="/shop" onClick={closeCart}>
        <motion.button
          className={styles.shopBtn}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          Explore Shop
        </motion.button>
      </Link>
    </motion.div>
  );
}

function CloseIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <line x1="2" y1="2" x2="14" y2="14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="14" y1="2" x2="2" y2="14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
