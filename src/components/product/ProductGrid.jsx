import ProductCard from './ProductCard';

export default function ProductGrid({ products, lazy = true }) {
  if (!products || products.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-neutral-300 bg-white p-12 text-center">
        <p className="text-base font-medium text-neutral-700">
          No products found in this selection.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} lazy={lazy} />
      ))}
    </div>
  );
}
