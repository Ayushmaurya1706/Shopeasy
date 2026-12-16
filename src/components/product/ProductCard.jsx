import { Link } from 'react-router-dom';
import { Star, ShoppingBag, Heart } from 'lucide-react';
import ProductImage from './ProductImage';
import { formatPrice, getDiscountPercent } from '../../utils/formatPrice';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';

export default function ProductCard({ product, lazy = true }) {
  const discount = getDiscountPercent(product.price, product.originalPrice);
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const wishlisted = isInWishlist(product.id);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white transition duration-200 hover:-translate-y-0.5 hover:shadow-lg">
      <div className="relative aspect-square overflow-hidden bg-neutral-100">
        <Link
          to={`/product/${product.slug}`}
          className="block h-full w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <ProductImage
            src={product.thumbnail || product.images[0]}
            alt={`${product.name} by ${product.brand}`}
            width={400}
            height={400}
            lazy={lazy}
            className="h-full w-full object-contain p-2 transition duration-300 group-hover:scale-105"
          />
        </Link>
        {discount > 0 && (
          <span className="absolute left-3 top-3 rounded-full bg-accent px-2.5 py-1 text-xs font-bold text-white shadow-sm">
            {discount}% OFF
          </span>
        )}
        <button
          type="button"
          onClick={() => toggleWishlist(product)}
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          className="absolute right-3 top-3 rounded-full bg-white/90 p-2 text-neutral-700 shadow-sm transition hover:bg-white hover:text-rose-500"
        >
          <Heart className={`h-4 w-4 ${wishlisted ? 'fill-rose-500 text-rose-500' : ''}`} />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between gap-2 text-xs text-neutral-500">
          <span className="font-medium uppercase tracking-wide">{product.brand}</span>
          <span className="inline-flex items-center gap-1 font-semibold text-neutral-700">
            <Star className="h-3 w-3 fill-accent text-accent" />
            {product.rating.toFixed(1)}
          </span>
        </div>

        <h3 className="mt-1.5 text-sm font-semibold text-neutral-900 line-clamp-2">
          <Link
            to={`/product/${product.slug}`}
            className="transition hover:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
          >
            {product.name}
          </Link>
        </h3>

        <div className="mt-auto pt-3 flex items-center justify-between gap-2">
          <div className="flex items-baseline gap-1.5">
            <span className="text-base font-bold text-neutral-900">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice > product.price && (
              <span className="text-xs text-neutral-400 line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>

          <button
            type="button"
            disabled={product.availability === 'Out of Stock'}
            onClick={() => addToCart(product, 1)}
            aria-label={`Add ${product.name} to cart`}
            className="inline-flex items-center gap-1 rounded-full bg-primary px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-primary-light disabled:cursor-not-allowed disabled:bg-neutral-300"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span>Add</span>
          </button>
        </div>
      </div>
    </article>
  );
}
