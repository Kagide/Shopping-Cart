/**
 * useProducts.js
 * Custom hook that fetches products from the FakeStore API.
 * Handles loading, error, and caching via a module-level cache Map
 * so repeated navigations don't re-fetch the same data.
 */

import { useState, useEffect, useRef } from "react";
import { fetchAllProducts, fetchProductsByCategory, slugForCategory } from "@data/products";

// ── Simple in-memory cache (survives re-renders, cleared on page reload) ──
const cache = new Map();

/**
 * @param {string} category  - Display label e.g. "Electronics" or "All"
 * @param {string} [sort]    - Sort key: "default" | "price-asc" | "price-desc" | "rating"
 */
export function useProducts(category = "All", sort = "default") {
  const [products, setProducts]   = useState([]);
  const [loading,  setLoading]    = useState(true);
  const [error,    setError]      = useState(null);

  // Abort controller ref so we can cancel stale requests
  const abortRef = useRef(null);

  useEffect(() => {
    // Cancel any in-flight request from a previous render
    if (abortRef.current) abortRef.current.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    const cacheKey = category;

    async function load() {
      setLoading(true);
      setError(null);

      try {
        let data;

        if (cache.has(cacheKey)) {
          // Cache hit — skip network request
          data = cache.get(cacheKey);
        } else {
          // Cache miss — fetch from API
          if (category === "All") {
            data = await fetchAllProducts(20);
          } else {
            const slug = slugForCategory(category);
            data = slug ? await fetchProductsByCategory(slug) : await fetchAllProducts(20);
          }
          cache.set(cacheKey, data);
        }

        // Bail out if this effect was superseded
        if (controller.signal.aborted) return;

        // Apply sort
        const sorted = applySorting([...data], sort);
        setProducts(sorted);
      } catch (err) {
        if (err.name === "AbortError") return;
        setError(err.message || "Failed to load products.");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    load();

    return () => controller.abort();
  // Re-run whenever category changes (sort is applied client-side)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category]);

  // Re-sort in memory when sort key changes (no extra fetch needed)
  useEffect(() => {
    if (products.length === 0) return;
    setProducts((prev) => applySorting([...prev], sort));
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sort]);

  return { products, loading, error };
}

// ── Sorting helper ────────────────────────────────────────────────────
function applySorting(list, sort) {
  switch (sort) {
    case "price-asc":  return list.sort((a, b) => a.price - b.price);
    case "price-desc": return list.sort((a, b) => b.price - a.price);
    case "rating":     return list.sort((a, b) => b.rating - a.rating);
    default:           return list; // "featured" — preserve API order
  }
}
