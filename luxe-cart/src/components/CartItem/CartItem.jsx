/**
 * CartItem.jsx
 * Individual item row in the cart sidebar/page.
 * Handles quantity controls and removal with animated transitions.
 */

import { useState } from "react";
import { motion } from "framer-motion";
import { useCart } from "@hooks/useCart";
import { formatPrice } from "@data/products";
import styles from "./CartItem.module.css";

export default function CartItem({ item }) {
  const { removeItem, updateQuantity } = useCart();
  const [removing, setRemoving] = useState(false);

  const handleRemove = () => {
    setRemoving(true);
    setTimeout(() => removeItem(item.id), 200);
  };

  const handleDecrease = () => {
    if (item.quantity === 1) {
      handleRemove();
    } else {
      updateQuantity(item.id, item.quantity - 1);
    }
  };

  const handleIncrease = () => {
    updateQuantity(item.id, item.quantity + 1);
  };

  const lineTotal = item.price * item.quantity;

  return (
    <motion.div
      className={`${styles.item} ${removing ? styles.removing : ""}`}
      layout
    >
      {/* Image */}
      <div className={styles.imageWrap}>
        <img
          src={item.image}
          alt={item.name}
          className={styles.image}
          loading="lazy"
          decoding="async"
        />
      </div>

      {/* Info */}
      <div className={styles.info}>
        <div className={styles.top}>
          <div>
            <span className={styles.category}>{item.category}</span>
            <h4 className={styles.name}>{item.name}</h4>
          </div>
          <button
            className={styles.removeBtn}
            onClick={handleRemove}
            aria-label={`Remove ${item.name} from cart`}
          >
            <CloseIcon />
          </button>
        </div>

        <div className={styles.bottom}>
          {/* Quantity Controls */}
          <div className={styles.qtyControl} role="group" aria-label={`Quantity for ${item.name}`}>
            <button
              className={styles.qtyBtn}
              onClick={handleDecrease}
              aria-label="Decrease quantity"
            >
              −
            </button>
            <motion.span
              key={item.quantity}
              className={styles.qty}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18 }}
              aria-live="polite"
              aria-atomic="true"
            >
              {item.quantity}
            </motion.span>
            <button
              className={styles.qtyBtn}
              onClick={handleIncrease}
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>

          {/* Line Total */}
          <motion.span
            key={lineTotal}
            className={styles.lineTotal}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
          >
            {formatPrice(lineTotal)}
          </motion.span>
        </div>
      </div>
    </motion.div>
  );
}

function CloseIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <line x1="1" y1="1" x2="13" y2="13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="13" y1="1" x2="1" y2="13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
