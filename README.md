# ShopEase — Phase 1 (Foundation & Browsing)

**Tagline:** Smart Shopping. Better Living.

ShopEase is a modern React + Vite e-commerce frontend built for Indian shoppers, pre-rendered at build time with `vite-react-ssg` so every route outputs crawlable HTML.

## Tech Stack
- **Framework:** React + Vite (JavaScript)
- **Styling:** Tailwind CSS v4
- **Routing:** React Router v6
- **Pre-rendering & Head:** `vite-react-ssg`

## Getting Started

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment**
   The `.env` file sets `VITE_SITE_URL` (used for canonical and Open Graph URLs):
   ```env
   VITE_SITE_URL=https://shopease-india.vercel.app
   ```

3. **Run in development**
   ```bash
   npm run dev
   ```

4. **Build (with static pre-rendering)**
   ```bash
   npm run build
   ```
   This outputs pre-rendered HTML files in `dist/` for `/`, all 5 `/category/*` pages, all 30 `/product/*` pages, and placeholder pages.

5. **Preview production build**
   ```bash
   npm run preview
   ```
