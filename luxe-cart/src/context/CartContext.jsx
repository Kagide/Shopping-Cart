/**
 * CartContext.jsx
 * Global shopping cart state management via React Context + useReducer.
 * Provides cart CRUD operations and derived totals.
 */

import { createContext, useReducer, useCallback, useEffect } from "react";

// ── Context ───────────────────────────────────────────────────────────
export const CartContext = createContext(null);

// ── Action Types ──────────────────────────────────────────────────────
export const CART_ACTIONS = {
  ADD_ITEM: "ADD_ITEM",
  REMOVE_ITEM: "REMOVE_ITEM",
  UPDATE_QUANTITY: "UPDATE_QUANTITY",
  CLEAR_CART: "CLEAR_CART",
  TOGGLE_CART: "TOGGLE_CART",
  CLOSE_CART: "CLOSE_CART",
};

// ── Initial State ─────────────────────────────────────────────────────
const initialState = {
  items: [],
  isOpen: false,
};

// ── Reducer ───────────────────────────────────────────────────────────
function cartReducer(state, action) {
  switch (action.type) {
    case CART_ACTIONS.ADD_ITEM: {
      const existing = state.items.find((i) => i.id === action.payload.id);
      if (existing) {
        return {
          ...state,
          items: state.items.map((i) =>
            i.id === action.payload.id
              ? { ...i, quantity: i.quantity + 1 }
              : i
          ),
        };
      }
      return {
        ...state,
        items: [...state.items, { ...action.payload, quantity: 1 }],
      };
    }

    case CART_ACTIONS.REMOVE_ITEM:
      return {
        ...state,
        items: state.items.filter((i) => i.id !== action.payload),
      };

    case CART_ACTIONS.UPDATE_QUANTITY: {
      const { id, quantity } = action.payload;
      if (quantity <= 0) {
        return {
          ...state,
          items: state.items.filter((i) => i.id !== id),
        };
      }
      return {
        ...state,
        items: state.items.map((i) =>
          i.id === id ? { ...i, quantity } : i
        ),
      };
    }

    case CART_ACTIONS.CLEAR_CART:
      return { ...state, items: [] };

    case CART_ACTIONS.TOGGLE_CART:
      return { ...state, isOpen: !state.isOpen };

    case CART_ACTIONS.CLOSE_CART:
      return { ...state, isOpen: false };

    default:
      return state;
  }
}

// ── Provider ──────────────────────────────────────────────────────────
export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState, () => {
    // Hydrate from localStorage on first render
    try {
      const stored = localStorage.getItem("luxe_cart");
      return stored ? { ...initialState, items: JSON.parse(stored) } : initialState;
    } catch {
      return initialState;
    }
  });

  // Persist cart items to localStorage whenever they change
  useEffect(() => {
    try {
      localStorage.setItem("luxe_cart", JSON.stringify(state.items));
    } catch {
      // localStorage might be unavailable (private browsing, etc.)
    }
  }, [state.items]);

  // ── Derived values ──────────────────────────────────────────────────
  const itemCount = state.items.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = state.items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const tax = subtotal * 0.08;
  const total = subtotal + tax;
  const isEmpty = state.items.length === 0;

  // ── Action creators ─────────────────────────────────────────────────
  const addItem = useCallback((product) => {
    dispatch({ type: CART_ACTIONS.ADD_ITEM, payload: product });
  }, []);

  const removeItem = useCallback((id) => {
    dispatch({ type: CART_ACTIONS.REMOVE_ITEM, payload: id });
  }, []);

  const updateQuantity = useCallback((id, quantity) => {
    dispatch({ type: CART_ACTIONS.UPDATE_QUANTITY, payload: { id, quantity } });
  }, []);

  const clearCart = useCallback(() => {
    dispatch({ type: CART_ACTIONS.CLEAR_CART });
  }, []);

  const toggleCart = useCallback(() => {
    dispatch({ type: CART_ACTIONS.TOGGLE_CART });
  }, []);

  const closeCart = useCallback(() => {
    dispatch({ type: CART_ACTIONS.CLOSE_CART });
  }, []);

  const isInCart = useCallback(
    (id) => state.items.some((i) => i.id === id),
    [state.items]
  );

  const getItemQuantity = useCallback(
    (id) => state.items.find((i) => i.id === id)?.quantity ?? 0,
    [state.items]
  );

  const value = {
    // State
    items: state.items,
    isOpen: state.isOpen,
    isEmpty,
    // Derived
    itemCount,
    subtotal,
    tax,
    total,
    // Actions
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    toggleCart,
    closeCart,
    // Helpers
    isInCart,
    getItemQuantity,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
