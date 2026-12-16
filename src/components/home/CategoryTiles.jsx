import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { categories } from '../../data/categories';

export default function CategoryTiles() {
  return (
    <section aria-labelledby="categories-heading" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 id="categories-heading" className="text-2xl font-bold text-neutral-900 sm:text-3xl">
            Shop by Category
          </h2>
          <p className="mt-1 text-sm text-neutral-600">
            Browse our five curated departments built for everyday Indian shoppers.
          </p>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {categories.map((cat) => (
          <Link
            key={cat.id}
            to={`/category/${cat.slug}`}
            className="group relative overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-xs transition duration-200 hover:-translate-y-1 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <div className="aspect-[4/3] overflow-hidden bg-neutral-100">
              <img
                src={cat.image}
                alt={`${cat.name} category`}
                width={400}
                height={300}
                loading="lazy"
                className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
              />
            </div>
            <div className="flex items-center justify-between p-4">
              <h3 className="text-base font-semibold text-neutral-900 group-hover:text-primary">
                {cat.name}
              </h3>
              <ArrowRight className="h-4 w-4 text-neutral-400 transition group-hover:translate-x-0.5 group-hover:text-primary" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
