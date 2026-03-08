/**
 * AnimatedButton.jsx
 * Reusable button with Framer Motion press & hover animations.
 * Supports multiple visual variants: primary, outline, ghost, danger.
 */

import { motion } from "framer-motion";
import styles from "./AnimatedButton.module.css";

const variantMap = {
  primary: styles.primary,
  outline: styles.outline,
  ghost: styles.ghost,
  danger: styles.danger,
  accent: styles.accent,
};

export default function AnimatedButton({
  children,
  variant = "primary",
  size = "md",
  fullWidth = false,
  loading = false,
  disabled = false,
  leftIcon = null,
  rightIcon = null,
  onClick,
  type = "button",
  ariaLabel,
  className = "",
  ...rest
}) {
  const isDisabled = disabled || loading;

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={isDisabled}
      aria-label={ariaLabel}
      aria-busy={loading}
      className={[
        styles.btn,
        variantMap[variant] ?? styles.primary,
        styles[size],
        fullWidth ? styles.fullWidth : "",
        isDisabled ? styles.disabled : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      whileHover={isDisabled ? {} : { scale: 1.03, y: -1 }}
      whileTap={isDisabled ? {} : { scale: 0.96 }}
      transition={{ type: "spring", stiffness: 400, damping: 20 }}
      {...rest}
    >
      {loading ? (
        <span className={styles.spinner} aria-hidden="true" />
      ) : (
        <>
          {leftIcon && <span className={styles.icon}>{leftIcon}</span>}
          <span className={styles.label}>{children}</span>
          {rightIcon && <span className={styles.icon}>{rightIcon}</span>}
        </>
      )}
    </motion.button>
  );
}
