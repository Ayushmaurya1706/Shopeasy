import { useParams } from 'react-router-dom';
import SEO from '../components/seo/SEO';
import Breadcrumbs from '../components/layout/Breadcrumbs';
import ProductGrid from '../components/product/ProductGrid';
import { getCategoryBySlug } from '../data/categories';
import { getProductsByCategory } from '../data/products';
import { breadcrumbSchema, itemListSchema } from '../utils/schema';
import NotFound from './NotFound';

export default function Category({ categorySlug }) {
  const params = useParams();
  const slug = categorySlug || params.slug;
  const category = getCategoryBySlug(slug);

  if (!category) {
    return <NotFound />;
  }

  const categoryProducts = getProductsByCategory(category.slug);
  const breadcrumbItems = [
    { name: 'Home', path: '/' },
    { name: category.name, path: `/category/${category.slug}` },
  ];

  return (
    <>
      <SEO
        title={category.metaTitle}
        description={category.metaDescription}
        canonicalPath={`/category/${category.slug}`}
        ogImage={category.image}
        jsonLd={[
          breadcrumbSchema(breadcrumbItems),
          itemListSchema(category.name, categoryProducts),
        ]}
      />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Breadcrumbs items={breadcrumbItems} />

        <div className="rounded-3xl bg-white p-6 shadow-xs border border-neutral-200 sm:p-8">
          <h1 className="text-3xl font-extrabold tracking-tight text-neutral-900 sm:text-4xl">
            {category.name}
          </h1>
          <p className="mt-3 max-w-3xl text-base text-neutral-600">{category.intro}</p>
        </div>

        {/* Phase 2: Sort bar placeholder (relevance, price, rating, newest) */}
        <div className="mt-8 mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-4">
          <p className="text-sm font-medium text-neutral-700">
            Showing <span className="font-bold text-neutral-900">{categoryProducts.length}</span>{' '}
            products
          </p>
          {/* Sort dropdown will be added here in Phase 2 */}
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Phase 2: Filter sidebar placeholder (price range, subcategory, availability) */}
          {/* <aside className="lg:col-span-3">Filters</aside> */}
          <div className="lg:col-span-12">
            <ProductGrid products={categoryProducts} lazy={false} />
          </div>
        </div>
      </div>
    </>
  );
}
