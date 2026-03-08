/**
 * App.jsx
 * Root application component.
 * Sets up React Router, cart context, and animates page transitions.
 */

import { Suspense, lazy } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { CartProvider } from "@context/CartContext";
import Navbar from "@components/Navbar/Navbar";
import Footer from "@components/Footer/Footer";
import CartSidebar from "@components/CartSidebar/CartSidebar";

// Code-split pages for better performance
const Home = lazy(() => import("@pages/Home"));
const Shop = lazy(() => import("@pages/Shop"));
const Cart = lazy(() => import("@pages/Cart"));

// Loading fallback
function PageLoader() {
  return (
    <div
      style={{
        minHeight: "80vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "var(--color-accent)",
        fontFamily: "var(--font-mono)",
        fontSize: "0.75rem",
        letterSpacing: "0.2em",
        textTransform: "uppercase",
      }}
      role="status"
      aria-label="Loading page"
    >
      Loading…
    </div>
  );
}

export default function App() {
  const location = useLocation();

  return (
    <CartProvider>
      {/* Global navigation */}
      <Navbar />

      {/* Cart slide-in sidebar (portal-like, always mounted) */}
      <CartSidebar />

      {/* Page wrapper — offset by navbar height */}
      <div className="page-wrapper">
        <Suspense fallback={<PageLoader />}>
          <AnimatePresence mode="wait" initial={false}>
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/cart" element={<Cart />} />
              {/* Catch-all → redirect home */}
              <Route path="*" element={<Home />} />
            </Routes>
          </AnimatePresence>
        </Suspense>

        <Footer />
      </div>
    </CartProvider>
  );
}
