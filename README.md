# Nova Market (`tp1-mystore`)

A modern, responsive e-commerce landing page built with React and React-Bootstrap for **TP1 — Exercice 4 (React Mini Store)**.

## Features
- **Sticky Navigation Bar**: Brand logo, animated underline nav links (*Home, Products, Categories, About, Contact*), search jump button, and cart icon with live item count badge & pop animation.
- **3-Slide Hero Carousel**: *"Best Deals For Your Style"*, *"Summer Collection"*, and *"New Arrivals"* with dark gradient overlay and *"Shop Now →"* CTA buttons.
- **Featured Products Grid**: 6 curated products rendered via `.map()` into React-Bootstrap `Card` components with pastel image circles, a *"Sale −20%"* ribbon, and *"Add to Cart"* buttons.
- **Responsive Footer**: About us, Contact, FAQ columns, inline SVG social icons, and copyright notice.

## Tech Stack
- React 18.3.1
- Vite
- React-Bootstrap & Bootstrap 5

## Run Locally
```bash
npm install
npm run dev
```

## Build & Lint
```bash
npm run lint
npm run build
```

## Assumptions
- Product and slide illustrations are stored locally as crisp SVG assets in `public/images/` so they load reliably offline and online with zero external broken links.
- Clicking *Add to Cart* increments the navbar cart badge via local `useState` in `App.jsx` (full cart drawer is out of scope for TP1).
- Vite 9 template uses `oxlint` for `npm run lint`.

## Deploy
1. Import the repository into Vercel.
2. Set **Root Directory** to `tp1-mystore`.
3. Click **Deploy** (Build Command: `npm run build`, Output Directory: `dist`).
