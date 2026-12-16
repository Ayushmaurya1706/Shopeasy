import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2 } from 'lucide-react';
import SEO from '../components/seo/SEO';
import ProductImage from '../components/product/ProductImage';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/formatPrice';

export default function Wishlist() {
  const { items, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();

  return (
    <>
      <SEO
        title="Saved Wishlist | ShopEase"
        description="View your saved products on ShopEase and move them to your cart."
        canonicalPath="/wishlist"
      />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-extrabold text-neutral-900">My Wishlist</h1>

        {items.length === 0 ? (
          <div className="mt-10 rounded-3xl border border-neutral-200 bg-white p-12 text-center">
            <Heart className="mx-auto h-12 w-12 text-neutral-300" />
            <h2 className="mt-4 text-xl font-bold text-neutral-900">Your wishlist is empty</h2>
            <Link
              to="/products"
              className="mt-6 inline-block rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-primary-light"
            >
              Explore Products
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {items.map((item) => (
              <div key={item.id} className="rounded-2xl border border-neutral-200 bg-white p-4">
                <Link to={`/product/${item.slug}`}>
                  <ProductImage
                    src={item.images[0]}
                    alt={item.name}
                    width={300}
                    height={300}
                    className="aspect-square w-full rounded-xl object-cover"
                  />
                </Link>
                <h2 className="mt-3 text-sm font-bold text-neutral-900 line-clamp-1">{item.name}</h2>
                <p className="mt-1 text-base font-extrabold text-neutral-900">{formatPrice(item.price)}</p>
                <div className="mt-4 flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      addToCart(item, 1);
                      toggleWishlist(item);
                    }}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-primary px-3 py-2 text-xs font-semibold text-white hover:bg-primary-light"
                  >
                    <ShoppingBag className="h-3.5 w-3.5" />
                    <span>Move to Cart</span>
                  </button>
                  <button
                    type="button"
                    aria-label="Remove from wishlist"
                    onClick={() => toggleWishlist(item)}
                    className="rounded-full border border-neutral-200 p-2 text-neutral-500 hover:text-rose-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
