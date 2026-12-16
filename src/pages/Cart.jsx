import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import SEO from '../components/seo/SEO';
import ProductImage from '../components/product/ProductImage';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/formatPrice';

export default function Cart() {
  const {
    items,
    removeFromCart,
    updateQuantity,
    clearCart,
    subtotal,
    savings,
    shipping,
    grandTotal,
  } = useCart();

  return (
    <>
      <SEO
        title="Shopping Cart | ShopEase"
        description="Review items in your ShopEase shopping cart and proceed to checkout."
        canonicalPath="/cart"
      />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between border-b border-neutral-200 pb-4">
          <h1 className="text-3xl font-extrabold text-neutral-900">Shopping Cart</h1>
          {items.length > 0 && (
            <button
              type="button"
              onClick={clearCart}
              className="text-sm font-semibold text-rose-600 hover:text-rose-700"
            >
              Clear Cart
            </button>
          )}
        </div>

        {items.length === 0 ? (
          <div className="mt-12 rounded-3xl border border-neutral-200 bg-white p-12 text-center">
            <ShoppingBag className="mx-auto h-12 w-12 text-neutral-300" />
            <h2 className="mt-4 text-xl font-bold text-neutral-900">Your cart is empty</h2>
            <p className="mt-2 text-sm text-neutral-600">
              Looks like you haven&apos;t added anything yet. Explore our 50+ products!
            </p>
            <Link
              to="/products"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-primary-light"
            >
              <span>Start Shopping</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8 space-y-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col gap-4 rounded-2xl border border-neutral-200 bg-white p-4 sm:flex-row sm:items-center"
                >
                  <Link to={`/product/${item.slug}`} className="shrink-0">
                    <ProductImage
                      src={item.images[0]}
                      alt={item.name}
                      width={96}
                      height={96}
                      className="h-24 w-24 rounded-xl object-cover"
                    />
                  </Link>
                  <div className="flex-1">
                    <Link
                      to={`/product/${item.slug}`}
                      className="text-base font-bold text-neutral-900 hover:text-primary"
                    >
                      {item.name}
                    </Link>
                    <p className="text-xs text-neutral-500">{item.brand}</p>
                    <p className="mt-1 text-base font-bold text-neutral-900">
                      {formatPrice(item.price)}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex items-center rounded-full border border-neutral-300">
                      <button
                        type="button"
                        aria-label="Decrease quantity"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-2 text-neutral-600 hover:text-primary"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="px-3 text-sm font-semibold">{item.quantity}</span>
                      <button
                        type="button"
                        aria-label="Increase quantity"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-2 text-neutral-600 hover:text-primary"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <button
                      type="button"
                      aria-label={`Remove ${item.name}`}
                      onClick={() => removeFromCart(item.id)}
                      className="rounded-full p-2 text-neutral-400 hover:bg-rose-50 hover:text-rose-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-2xl border border-neutral-200 bg-white p-6">
                <h2 className="text-lg font-bold text-neutral-900">Order Summary</h2>
                <dl className="mt-4 space-y-3 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-neutral-600">Subtotal</dt>
                    <dd className="font-semibold text-neutral-900">{formatPrice(subtotal)}</dd>
                  </div>
                  <div className="flex justify-between text-emerald-600">
                    <dt>Discount Savings</dt>
                    <dd className="font-semibold">-{formatPrice(savings)}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-neutral-600">Shipping</dt>
                    <dd className="font-semibold text-neutral-900">
                      {shipping === 0 ? 'FREE' : formatPrice(shipping)}
                    </dd>
                  </div>
                  <div className="border-t border-neutral-200 pt-3 flex justify-between text-base font-extrabold text-neutral-900">
                    <dt>Grand Total</dt>
                    <dd>{formatPrice(grandTotal)}</dd>
                  </div>
                </dl>

                <Link
                  to="/checkout"
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-white shadow transition hover:bg-accent-hover"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
