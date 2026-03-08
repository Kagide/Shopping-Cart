# LUXE CART ✦

> An animated e-commerce UI built with React, Framer Motion, and Vite.  
> Designed as an advanced frontend portfolio project demonstrating clean architecture, performant animations, and a fully functional shopping cart.

---

## Preview

A dark-luxury aesthetic e-commerce application featuring:
- Animated hero section with staggered text reveals  
- Filterable product grid with hover micro-interactions  
- Slide-in cart sidebar with spring physics  
- Full cart page with quantity controls and order summary  
- Persistent cart state via localStorage  

---

## Features

### 🛍 Shop
- Product listing page with 12 curated items
- Category filter tabs with animated underline indicator
- Sort by: Featured, Price Low→High, Price High→Low, Top Rated
- URL-synced category filtering (`?category=Accessories`)

### 🛒 Cart
- Add / remove items from any page
- Quantity increment / decrement (remove at 0)
- Real-time order summary (subtotal, tax, shipping threshold)
- Cart persists across page refreshes via localStorage
- Cart item count badge on nav with pulse animation

### ✨ Animations (Framer Motion)
- **Page transitions** — fade + blur on route change
- **Product card** — staggered grid reveal, hover lift, image zoom
- **Cart sidebar** — spring slide-in from right
- **Cart items** — AnimatePresence enter/exit with layout animation
- **Hero** — staggered headline lines + floating visual card
- **Scroll reveal** — sections animate into view via `whileInView`
- **Badge pulse** — cart count badge springs on update

### ♿ Accessibility
- Semantic HTML throughout (`<nav>`, `<main>`, `<article>`, `<aside>`, `<dialog>`)
- ARIA labels on all interactive controls
- `aria-live` regions for cart quantity updates
- Keyboard navigation support
- `prefers-reduced-motion` respected via CSS

---

## Tech Stack

| Tool | Purpose |
|------|---------|
| **React 18** | UI framework with concurrent features |
| **Vite 5** | Lightning-fast dev server & build tool |
| **Framer Motion 11** | Declarative animation library |
| **React Router v6** | Client-side routing with animated transitions |
| **CSS Modules** | Scoped, performant component styling |
| **localStorage** | Persistent cart state |

---

## Project Structure

```
luxe-cart/
├── public/
│   └── favicon.svg
│
├── src/
│   ├── animations/
│   │   └── motionVariants.js       # All Framer Motion variants (centralised)
│   │
│   ├── components/
│   │   ├── AnimatedButton/         # Reusable button with press/hover animations
│   │   ├── CartItem/               # Cart item row with qty controls
│   │   ├── CartSidebar/            # Slide-in drawer cart panel
│   │   ├── Footer/                 # Site footer
│   │   ├── Hero/                   # Full-viewport hero section
│   │   ├── Navbar/                 # Sticky nav with cart badge
│   │   └── ProductCard/            # Product card with image lazy load
│   │
│   ├── context/
│   │   └── CartContext.jsx         # useReducer-based global cart state
│   │
│   ├── data/
│   │   └── products.js             # Static product catalogue (12 items)
│   │
│   ├── hooks/
│   │   └── useCart.js              # Consumer hook for CartContext
│   │
│   ├── pages/
│   │   ├── Home/                   # Landing page — hero + featured grid
│   │   ├── Shop/                   # Full product listing with filters
│   │   └── Cart/                   # Cart review + order summary
│   │
│   ├── styles/
│   │   └── global.css              # Design system: tokens, reset, utilities
│   │
│   ├── App.jsx                     # Root with Router + AnimatePresence
│   └── main.jsx                    # ReactDOM entry point
│
├── index.html
├── vite.config.js
├── package.json
├── .eslintrc.cjs
└── README.md
```

---

## Getting Started

### Prerequisites

- Node.js ≥ 18.0.0
- npm ≥ 9.0.0 (or pnpm / yarn)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/your-username/luxe-cart.git
cd luxe-cart

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server at `localhost:5173` |
| `npm run build` | Production build to `/dist` |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint |

---

## Architecture Notes

### State Management
Cart state is managed via `React.useReducer` inside `CartContext.jsx`, exposed through the `useCart()` hook. This avoids unnecessary re-renders — only components that call `useCart()` re-render on cart changes.

### Animation Performance
All animations use `transform` and `opacity` only — these properties are GPU-composited and maintain 60fps even on lower-end devices. The `will-change: transform` CSS hint is applied to animated elements.

### Code Splitting
Pages are loaded with `React.lazy()` and `<Suspense>`, meaning each route is a separate JS chunk that loads on demand. The `vite.config.js` also defines manual chunks for `react`, `react-router-dom`, and `framer-motion`.

### Path Aliases
Vite is configured with `@`-prefixed aliases so imports stay clean across the codebase:

```js
import { useCart } from "@hooks/useCart";
import ProductCard from "@components/ProductCard/ProductCard";
```

---

## Design System

The app uses a single CSS file (`global.css`) to define the complete design token system via CSS custom properties. Key choices:

- **Palette** — Near-black backgrounds with warm gold accent (`#c9a96e`)
- **Typography** — `Cormorant Garamond` (display/serif) + `Outfit` (body) + `DM Mono` (labels/code)
- **Spacing** — 4px base unit, 20-step scale
- **Motion** — Custom cubic-bezier curves for natural spring-like feels without `type: spring` overhead

---

## License

MIT © 2024

---

*Built as a professional frontend portfolio project. Architecture inspired by production-grade e-commerce codebases.*
