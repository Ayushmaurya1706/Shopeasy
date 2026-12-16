import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ShoppingBag, Heart, User, Menu, X } from 'lucide-react';
import { categories } from '../../data/categories';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const { totalItems } = useCart();
  const { items: wishlistItems } = useWishlist();

  const handleSearch = (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (trimmed) {
      navigate(`/search?q=${encodeURIComponent(trimmed)}`);
      setMobileOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white/95 backdrop-blur">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 text-xl font-extrabold tracking-tight text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-sm font-bold text-white">
              SE
            </span>
            <span>ShopEase</span>
          </Link>

          {/* Desktop Search */}
          <form
            onSubmit={handleSearch}
            role="search"
            className="hidden flex-1 max-w-md md:flex"
          >
            <div className="relative w-full">
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search kurtas, earbuds, sneakers..."
                aria-label="Search products"
                className="w-full rounded-full border border-neutral-300 bg-neutral-50 py-2 pl-4 pr-10 text-sm text-neutral-900 placeholder-neutral-500 transition focus:border-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
              <button
                type="submit"
                aria-label="Submit search"
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-neutral-500 hover:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <Search className="h-4 w-4" />
              </button>
            </div>
          </form>

          {/* Right Icons */}
          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              to="/account"
              aria-label="Account"
              className="rounded-full p-2 text-neutral-700 transition hover:bg-neutral-100 hover:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <User className="h-5 w-5" />
            </Link>

            <Link
              to="/wishlist"
              aria-label="Wishlist"
              className="relative rounded-full p-2 text-neutral-700 transition hover:bg-neutral-100 hover:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <Heart className="h-5 w-5" />
              <span className="absolute -right-0.5 -top-0.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[10px] font-bold text-white">
                {wishlistItems.length}
              </span>
            </Link>

            <Link
              to="/cart"
              aria-label="Shopping Cart"
              className="relative rounded-full p-2 text-neutral-700 transition hover:bg-neutral-100 hover:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <ShoppingBag className="h-5 w-5" />
              <span className="absolute -right-0.5 -top-0.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-white">
                {totalItems}
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              className="rounded-lg p-2 text-neutral-700 hover:bg-neutral-100 md:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Desktop Category Nav */}
        <nav
          aria-label="Product categories"
          className="hidden border-t border-neutral-100 py-2.5 md:flex md:items-center md:justify-center md:gap-8"
        >
          <Link
            to="/products"
            className="text-sm font-semibold text-primary transition hover:text-primary-light focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded px-1"
          >
            All Products
          </Link>
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/category/${cat.slug}`}
              className="text-sm font-medium text-neutral-700 transition hover:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded px-1"
            >
              {cat.name}
            </Link>
          ))}
          <Link
            to="/blog"
            className="text-sm font-medium text-neutral-700 transition hover:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded px-1"
          >
            Blog
          </Link>
        </nav>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-neutral-200 bg-white px-4 py-4 md:hidden">
          <form onSubmit={handleSearch} role="search" className="mb-4">
            <div className="relative">
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search products..."
                aria-label="Search products"
                className="w-full rounded-full border border-neutral-300 bg-neutral-50 py-2 pl-4 pr-10 text-sm focus:border-primary focus:bg-white focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Submit search"
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-neutral-500"
              >
                <Search className="h-4 w-4" />
              </button>
            </div>
          </form>

          <nav aria-label="Mobile navigation" className="flex flex-col space-y-2">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                to={`/category/${cat.slug}`}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-neutral-800 hover:bg-neutral-100 hover:text-primary"
              >
                {cat.name}
              </Link>
            ))}
            <div className="my-2 border-t border-neutral-100" />
            <Link
              to="/about"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-100"
            >
              About Us
            </Link>
            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-100"
            >
              Contact Us
            </Link>
            <Link
              to="/blog"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-100"
            >
              Blog
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
