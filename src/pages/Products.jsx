import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import SEO from '../components/seo/SEO';
import Breadcrumbs from '../components/layout/Breadcrumbs';
import ProductGrid from '../components/product/ProductGrid';
import { useDummyProducts } from '../utils/useDummyProducts';

export default function Products() {
  const { products, loading } = useDummyProducts();
  const [searchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const initialSub = searchParams.get('sub') || '';

  const [selectedCategory, setSelectedCategory] = useState('all');
  const [maxPrice, setMaxPrice] = useState(200000);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState('relevance');

  const dynamicCategories = useMemo(() => {
    const cats = Array.from(new Set(products.map((p) => p.category)));
    return cats.map((c) => ({ id: c, slug: c, name: c }));
  }, [products]);

  const filtered = useMemo(() => {
    const q = initialQuery.trim().toLowerCase();
    const sub = initialSub.trim().toLowerCase();
    let list = products.filter((p) => {
      if (sub && p.subcategory.toLowerCase() !== sub && p.category.toLowerCase() !== sub) {
        return false;
      }
      if (q && !`${p.name} ${p.brand} ${p.category} ${p.description}`.toLowerCase().includes(q)) {
        return false;
      }
      if (selectedCategory !== 'all' && p.category !== selectedCategory) return false;
      if (p.price > maxPrice) return false;
      if (inStockOnly && p.availability === 'Out of Stock') return false;
      return true;
    });

    if (sortBy === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
    if (sortBy === 'rating') list = [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [products, initialQuery, initialSub, selectedCategory, maxPrice, inStockOnly, sortBy]);

  return (
    <>
      <SEO
        title={initialQuery ? `Search: ${initialQuery} | ShopEase` : 'All Products | ShopEase'}
        description="Browse all 50+ products across fashion, electronics, footwear, accessories, and home essentials at ShopEase."
        canonicalPath="/products"
      />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'All Products', path: '/products' }]} />

        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-4">
          <div>
            <h1 className="text-2xl font-extrabold text-neutral-900 sm:text-3xl">
              {initialSub
                ? initialSub
                : initialQuery
                ? `Results for "${initialQuery}"`
                : 'All Products'}
            </h1>
            <p className="mt-1 text-sm text-neutral-600">
              Showing <span className="font-bold text-neutral-900">{filtered.length}</span> of {products.length} products
            </p>
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="sort-select" className="text-sm font-medium text-neutral-700">
              Sort by:
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="rounded-xl border border-neutral-300 bg-white px-3 py-2 text-sm font-medium text-neutral-800 focus:border-primary focus:outline-none"
            >
              <option value="relevance">Relevance</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Filter Sidebar */}
          <aside className="lg:col-span-3 space-y-6 rounded-2xl border border-neutral-200 bg-white p-5 h-fit">
            <div>
              <h2 className="text-sm font-bold uppercase tracking-wider text-neutral-900">Category</h2>
              <div className="mt-3 space-y-2 text-sm">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="category"
                    checked={selectedCategory === 'all'}
                    onChange={() => setSelectedCategory('all')}
                  />
                  <span>All Categories</span>
                </label>
                {dynamicCategories.map((cat) => (
                  <label key={cat.id} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="category"
                      checked={selectedCategory === cat.slug}
                      onChange={() => setSelectedCategory(cat.slug)}
                    />
                    <span>{cat.name}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="border-t border-neutral-200 pt-5">
              <h2 className="text-sm font-bold uppercase tracking-wider text-neutral-900">
                Max Price: ₹{maxPrice.toLocaleString('en-IN')}
              </h2>
              <input
                type="range"
                min={500}
                max={200000}
                step={500}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="mt-3 w-full accent-primary"
              />
            </div>

            <div className="border-t border-neutral-200 pt-5">
              <label className="flex items-center gap-2 text-sm font-medium text-neutral-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={inStockOnly}
                  onChange={(e) => setInStockOnly(e.target.checked)}
                />
                <span>In Stock Only</span>
              </label>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="lg:col-span-9">
            {loading ? (
              <div className="rounded-2xl border border-neutral-200 bg-white p-12 text-center text-sm text-neutral-600">
                Loading products...
              </div>
            ) : (
              <ProductGrid products={filtered} lazy={false} />
            )}
          </div>
        </div>
      </div>
    </>
  );
}
