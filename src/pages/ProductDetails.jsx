import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ShoppingBag, Heart, Star, Truck, ShieldCheck, Check } from 'lucide-react';
import SEO from '../components/seo/SEO';
import Breadcrumbs from '../components/layout/Breadcrumbs';
import Gallery from '../components/product/Gallery';
import Reviews from '../components/product/Reviews';
import ProductGrid from '../components/product/ProductGrid';
import { getProductBySlug, getRelatedProducts } from '../data/products';
import { getCategoryBySlug } from '../data/categories';
import { formatPrice, getDiscountPercent } from '../utils/formatPrice';
import { breadcrumbSchema, productSchema } from '../utils/schema';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useDummyProducts } from '../utils/useDummyProducts';
import NotFound from './NotFound';

export default function ProductDetails() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const [added, setAdded] = useState(false);
  const { products: dummyProducts, loading } = useDummyProducts();
  const dummyMatch = dummyProducts.find((p) => p.slug === slug);
  const product = dummyMatch || getProductBySlug(slug);

  if (!product && loading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 text-center text-sm text-neutral-600">
        Loading product...
      </div>
    );
  }

  if (!product) {
    return <NotFound />;
  }

  const category = getCategoryBySlug(product.category);
  const related = dummyMatch
    ? dummyProducts.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4)
    : getRelatedProducts(product, 4);
  const discount = getDiscountPercent(product.price, product.originalPrice);

  const breadcrumbItems = [
    { name: 'Home', path: '/' },
    {
      name: category ? category.name : product.category,
      path: `/category/${product.category}`,
    },
    { name: product.name, path: `/product/${product.slug}` },
  ];

  const availabilityColors = {
    'In Stock': 'bg-emerald-50 text-emerald-700 border-emerald-200',
    'Low Stock': 'bg-amber-50 text-amber-700 border-amber-200',
    'Out of Stock': 'bg-rose-50 text-rose-700 border-rose-200',
  };

  return (
    <>
      <SEO
        title={`${product.name} | ShopEase`}
        description={product.description.slice(0, 155)}
        canonicalPath={`/product/${product.slug}`}
        ogImage={product.images[0]}
        ogType="product"
        jsonLd={[productSchema(product), breadcrumbSchema(breadcrumbItems)]}
      />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Breadcrumbs items={breadcrumbItems} />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left: Gallery */}
          <div className="lg:col-span-6">
            <Gallery key={product.slug} images={product.images} productName={product.name} />
          </div>

          {/* Right: Product Info */}
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs font-bold uppercase tracking-wider text-primary">
                {product.brand}
              </span>
              <span
                className={`rounded-full border px-3 py-0.5 text-xs font-semibold ${
                  availabilityColors[product.availability] || 'bg-neutral-100 text-neutral-700'
                }`}
              >
                {product.availability}
              </span>
            </div>

            <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-neutral-900 sm:text-3xl">
              {product.name}
            </h1>

            <div className="mt-3 flex items-center gap-3 text-sm">
              <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-1 font-semibold text-primary">
                <Star className="h-4 w-4 fill-primary text-primary" />
                {product.rating.toFixed(1)}
              </span>
              <span className="text-neutral-600">{product.reviewCount} verified reviews</span>
            </div>

            {/* Price */}
            <div className="mt-6 flex items-baseline gap-3">
              <span className="text-3xl font-extrabold text-neutral-900">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice > product.price && (
                <>
                  <span className="text-lg text-neutral-400 line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                  <span className="rounded-full bg-accent/10 px-2.5 py-0.5 text-sm font-bold text-accent">
                    Save {discount}%
                  </span>
                </>
              )}
            </div>
            <p className="mt-1 text-xs text-neutral-500">Inclusive of all taxes</p>

            {/* Description */}
            <p className="mt-6 text-base leading-relaxed text-neutral-700">
              {product.description}
            </p>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                disabled={product.availability === 'Out of Stock'}
                onClick={() => {
                  addToCart(product, 1);
                  setAdded(true);
                  setTimeout(() => setAdded(false), 1800);
                }}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-white shadow transition hover:bg-accent-hover disabled:cursor-not-allowed disabled:bg-neutral-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                {added ? <Check className="h-4 w-4" /> : <ShoppingBag className="h-4 w-4" />}
                <span>
                  {product.availability === 'Out of Stock'
                    ? 'Out of Stock'
                    : added
                    ? 'Added to Cart'
                    : 'Add to Cart'}
                </span>
              </button>
              <button
                type="button"
                disabled={product.availability === 'Out of Stock'}
                onClick={() => {
                  addToCart(product, 1);
                  navigate('/checkout');
                }}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-white shadow transition hover:bg-primary-light disabled:cursor-not-allowed disabled:bg-neutral-300"
              >
                <span>Buy Now &amp; Pay</span>
              </button>
              <button
                type="button"
                onClick={() => toggleWishlist(product)}
                aria-label="Add to Wishlist"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-neutral-300 bg-white px-5 py-3.5 text-sm font-semibold text-neutral-800 transition hover:border-rose-400 hover:text-rose-500"
              >
                <Heart className={`h-4 w-4 ${isInWishlist(product.id) ? 'fill-rose-500 text-rose-500' : ''}`} />
              </button>
            </div>

            {/* Trust Badges */}
            <div className="mt-6 grid grid-cols-1 gap-3 rounded-2xl border border-neutral-200 bg-white p-4 sm:grid-cols-2">
              <div className="flex items-center gap-3 text-sm text-neutral-700">
                <Truck className="h-5 w-5 text-primary shrink-0" />
                <span>Free delivery on orders above ₹999</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-neutral-700">
                <ShieldCheck className="h-5 w-5 text-primary shrink-0" />
                <span>7-day easy replacement &amp; returns</span>
              </div>
            </div>

            {/* Specifications Table */}
            <div className="mt-8">
              <h2 className="text-lg font-bold text-neutral-900">Specifications</h2>
              <div className="mt-3 overflow-hidden rounded-2xl border border-neutral-200 bg-white">
                <table className="w-full text-left text-sm">
                  <tbody className="divide-y divide-neutral-200">
                    {Object.entries(product.specifications).map(([key, value]) => (
                      <tr key={key}>
                        <th className="w-2/5 bg-neutral-50 px-4 py-3 font-medium text-neutral-600">
                          {key}
                        </th>
                        <td className="px-4 py-3 text-neutral-900">{value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        <Reviews
          reviews={product.reviews}
          rating={product.rating}
          reviewCount={product.reviewCount}
        />

        {/* Related Products */}
        {related.length > 0 && (
          <section aria-labelledby="related-heading" className="mt-14 border-t border-neutral-200 pt-10">
            <h2 id="related-heading" className="mb-6 text-2xl font-bold text-neutral-900">
              Related Products
            </h2>
            <ProductGrid products={related} />
          </section>
        )}
      </div>
    </>
  );
}
