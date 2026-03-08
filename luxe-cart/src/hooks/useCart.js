/**
 * useCart.js
 * Custom hook for consuming CartContext.
 * Throws a clear error if used outside CartProvider.
 */

import { useContext } from "react";
import { CartContext } from "@context/CartContext";

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a <CartProvider>. Wrap your component tree with <CartProvider>.");
  }
  return context;
}
