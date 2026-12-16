import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { categories } from '../../data/categories';

export default function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-primary-dark text-neutral-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link to="/" className="text-xl font-extrabold text-white">
              ShopEase
            </Link>
            <p className="mt-2 text-sm text-neutral-400">
              Smart Shopping. Better Living. Curated fashion, electronics, footwear,
              accessories, and home essentials delivered across India.
            </p>
            <div className="mt-4 flex items-center gap-4 text-sm">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="ShopEase on Instagram"
                className="text-neutral-400 transition hover:text-white"
              >
                Instagram
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                aria-label="ShopEase on X"
                className="text-neutral-400 transition hover:text-white"
              >
                X
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="ShopEase on YouTube"
                className="text-neutral-400 transition hover:text-white"
              >
                YouTube
              </a>
            </div>
          </div>

          {/* Shop Links */}
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-white">
              Shop Categories
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/category/${cat.slug}`}
                    className="transition hover:text-white"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company & Customer Care */}
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-white">
              Company & Care
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link to="/about" className="transition hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition hover:text-white">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/blog" className="transition hover:text-white">
                  Buying Guides & Blog
                </Link>
              </li>
              <li>
                <Link to="/cart" className="transition hover:text-white">
                  Shopping Cart
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className="transition hover:text-white">
                  Saved Wishlist
                </Link>
              </li>
              <li>
                <Link to="/account" className="transition hover:text-white">
                  My Account
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-white">
              Contact Us
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>
                  42, 100 Feet Road, Indiranagar, Bengaluru, Karnataka 560038
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-accent" />
                <span>+91 80 4568 9200</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-accent" />
                <span>support@shopease.in</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 flex flex-col items-center justify-between gap-4 text-xs text-neutral-400 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} ShopEase Retail Pvt. Ltd. All rights reserved.</p>
          <p>Prices inclusive of all taxes. Free shipping across India above ₹999.</p>
        </div>
      </div>
    </footer>
  );
}
