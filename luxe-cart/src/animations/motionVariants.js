/**
 * motionVariants.js
 * Centralized Framer Motion animation variants for the entire application.
 * Designed for 60fps performance using transform and opacity only.
 */

// ── Page Transitions ──────────────────────────────────────────────────
export const pageVariants = {
  initial: {
    opacity: 0,
    y: 18,
    filter: "blur(4px)",
  },
  animate: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1],
      staggerChildren: 0.08,
    },
  },
  exit: {
    opacity: 0,
    y: -12,
    filter: "blur(3px)",
    transition: {
      duration: 0.3,
      ease: [0.4, 0, 1, 1],
    },
  },
};

// ── Fade Up (general reveal) ──────────────────────────────────────────
export const fadeUpVariants = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

// ── Stagger Container ─────────────────────────────────────────────────
export const staggerContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

// ── Product Card ──────────────────────────────────────────────────────
export const productCardVariants = {
  hidden: {
    opacity: 0,
    y: 50,
    scale: 0.96,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1],
    },
  },
  hover: {
    y: -8,
    transition: {
      duration: 0.3,
      ease: [0.34, 1.56, 0.64, 1],
    },
  },
  tap: {
    scale: 0.97,
    transition: { duration: 0.12 },
  },
};

// ── Cart Sidebar ──────────────────────────────────────────────────────
export const cartSidebarVariants = {
  hidden: {
    x: "100%",
    opacity: 0,
  },
  visible: {
    x: "0%",
    opacity: 1,
    transition: {
      type: "spring",
      damping: 30,
      stiffness: 300,
      mass: 0.8,
    },
  },
  exit: {
    x: "100%",
    opacity: 0,
    transition: {
      duration: 0.3,
      ease: [0.4, 0, 1, 1],
    },
  },
};

// ── Cart Overlay ──────────────────────────────────────────────────────
export const overlayVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.25 },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.25, delay: 0.05 },
  },
};

// ── Cart Item ─────────────────────────────────────────────────────────
export const cartItemVariants = {
  hidden: {
    opacity: 0,
    x: 30,
    height: 0,
  },
  visible: {
    opacity: 1,
    x: 0,
    height: "auto",
    transition: {
      duration: 0.4,
      ease: [0.22, 1, 0.36, 1],
    },
  },
  exit: {
    opacity: 0,
    x: -30,
    height: 0,
    marginBottom: 0,
    transition: {
      duration: 0.3,
      ease: [0.4, 0, 1, 1],
    },
  },
};

// ── Button ────────────────────────────────────────────────────────────
export const buttonVariants = {
  rest: { scale: 1 },
  hover: {
    scale: 1.03,
    transition: { duration: 0.2, ease: [0.34, 1.56, 0.64, 1] },
  },
  tap: {
    scale: 0.96,
    transition: { duration: 0.1 },
  },
};

// ── Hero Title ────────────────────────────────────────────────────────
export const heroTitleVariants = {
  hidden: { opacity: 0, y: 60 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.12,
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

// ── Scroll Reveal ─────────────────────────────────────────────────────
export const scrollRevealVariants = {
  offscreen: {
    opacity: 0,
    y: 60,
  },
  onscreen: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      bounce: 0.25,
      duration: 0.8,
    },
  },
};

// ── Cart Count Badge ──────────────────────────────────────────────────
export const badgePulseVariants = {
  initial: { scale: 0, opacity: 0 },
  animate: {
    scale: 1,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 500,
      damping: 20,
    },
  },
  pulse: {
    scale: [1, 1.4, 1],
    transition: { duration: 0.35, ease: "easeInOut" },
  },
};

// ── Notification Toast ────────────────────────────────────────────────
export const toastVariants = {
  hidden: {
    opacity: 0,
    y: -20,
    scale: 0.9,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 400,
      damping: 25,
    },
  },
  exit: {
    opacity: 0,
    y: -10,
    scale: 0.95,
    transition: { duration: 0.2 },
  },
};

// ── Floating Label ────────────────────────────────────────────────────
export const floatVariants = {
  animate: {
    y: [0, -10, 0],
    transition: {
      duration: 3.5,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

// ── Number counter animation helper (for price/quantity) ──────────────
export const numberVariants = {
  initial: { opacity: 0, y: 8 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.2, ease: "easeOut" },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: { duration: 0.15 },
  },
};
