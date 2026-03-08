/**
 * products.js
 * FakeStore API service layer.
 * https://fakestoreapi.com — returns 20 real products across 4 categories.
 *
 * Product image field comes back as a full URL directly from the API, e.g.:
 *   "https://fakestoreapi.com/img/81fAn9vQ-kL._AC_UY879-2.jpg"
 * We use it as-is.  A per-category fallback is stored on each product
 * so ProductCard can swap in a placeholder if the img src fails to load.
 */

// ── API Base ──────────────────────────────────────────────────────────
const BASE_URL = "https://fakestoreapi.com";

// ── Category mapping: API slug → display label ────────────────────────
export const CATEGORY_MAP = {
  "electronics":      "Electronics",
  "jewelery":         "Jewellery",
  "men's clothing":   "Men's Clothing",
  "women's clothing": "Women's Clothing",
};

// UI filter tabs
export const CATEGORIES = ["All", ...Object.values(CATEGORY_MAP)];

// Per-category placeholder used when the API image fails to load
const FALLBACK_IMAGES = {
  "electronics":      "https://placehold.co/600x450/161616/c9a96e?text=Electronics",
  "jewelery":         "https://placehold.co/600x450/161616/c9a96e?text=Jewellery",
  "men's clothing":   "https://placehold.co/600x450/161616/c9a96e?text=Men%27s+Clothing",
  "women's clothing": "https://placehold.co/600x450/161616/c9a96e?text=Women%27s+Clothing",
};
const DEFAULT_FALLBACK = "https://placehold.co/600x450/161616/c9a96e?text=Product";

// ── Normaliser ────────────────────────────────────────────────────────
/**
 * Maps a raw FakeStore product → the shape used by ProductCard / CartItem.
 * IMPORTANT: raw.image is already the complete URL — never construct it manually.
 */
export function normaliseProduct(raw) {
  const displayCategory = CATEGORY_MAP[raw.category] ?? raw.category;

  let badge = null;
  if (raw.rating?.rate >= 4.8)      badge = "Top Rated";
  else if (raw.rating?.rate >= 4.5) badge = "Popular";
  else if (raw.id <= 3)             badge = "New";

  return {
    id:            String(raw.id),
    name:          raw.title,
    category:      displayCategory,
    categorySlug:  raw.category,
    price:         raw.price,
    originalPrice: raw.price > 50 ? +(raw.price * 1.25).toFixed(2) : null,
    rating:        raw.rating?.rate  ?? 0,
    reviewCount:   raw.rating?.count ?? 0,
    description:   raw.description,
    // Use URL exactly as the API returns it — no path manipulation
    image:         raw.image ?? FALLBACK_IMAGES[raw.category] ?? DEFAULT_FALLBACK,
    fallbackImage: FALLBACK_IMAGES[raw.category] ?? DEFAULT_FALLBACK,
    badge,
    tags:          [displayCategory],
    inStock:       true,
  };
}

// ── API functions ─────────────────────────────────────────────────────

/** GET /products?limit=N  — fetch N products (default 20) */
export async function fetchAllProducts(limit = 20) {
  const res = await fetch(`${BASE_URL}/products?limit=${limit}`);
  if (!res.ok) throw new Error(`FakeStore API ${res.status}: ${res.statusText}`);
  const data = await res.json();
  return data.map(normaliseProduct);
}

/** GET /products/category/:slug */
export async function fetchProductsByCategory(categorySlug) {
  const res = await fetch(
    `${BASE_URL}/products/category/${encodeURIComponent(categorySlug)}`
  );
  if (!res.ok) throw new Error(`FakeStore API ${res.status}: ${res.statusText}`);
  const data = await res.json();
  return data.map(normaliseProduct);
}

/** GET /products/:id */
export async function fetchProductById(id) {
  const res = await fetch(`${BASE_URL}/products/${id}`);
  if (!res.ok) throw new Error(`FakeStore API ${res.status}: ${res.statusText}`);
  const data = await res.json();
  return normaliseProduct(data);
}

/** GET /products/categories */
export async function fetchCategories() {
  const res = await fetch(`${BASE_URL}/products/categories`);
  if (!res.ok) throw new Error(`FakeStore API ${res.status}: ${res.statusText}`);
  return res.json();
}

// ── Helpers ───────────────────────────────────────────────────────────

/** Reverse-lookup: display label → API slug */
export function slugForCategory(displayLabel) {
  return (
    Object.entries(CATEGORY_MAP).find(([, v]) => v === displayLabel)?.[0] ?? null
  );
}

/** USD price formatter */
export const formatPrice = (price) =>
  new Intl.NumberFormat("en-US", {
    style:                 "currency",
    currency:              "USD",
    minimumFractionDigits: 2,
  }).format(price);
