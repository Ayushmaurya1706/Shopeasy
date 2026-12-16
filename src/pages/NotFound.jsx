import { Link } from 'react-router-dom';
import SEO from '../components/seo/SEO';

export default function NotFound() {
  return (
    <>
      <SEO
        title="Page Not Found | ShopEase"
        description="The page you are looking for could not be found on ShopEase. Explore our categories or return to the homepage."
        canonicalPath="/404"
        noindex={true}
      />

      <div className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6 lg:px-8">
        <p className="text-sm font-bold uppercase tracking-widest text-accent">404 Error</p>
        <h1 className="mt-2 text-4xl font-extrabold text-neutral-900 sm:text-5xl">
          Page Not Found
        </h1>
        <p className="mt-4 text-base text-neutral-600">
          Sorry, we couldn&apos;t find the page you were looking for. It may have been moved or
          the URL might be incorrect.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            to="/"
            className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-light"
          >
            Go to Homepage
          </Link>
          <Link
            to="/category/electronics"
            className="rounded-full border border-neutral-300 bg-white px-6 py-3 text-sm font-semibold text-neutral-800 transition hover:border-primary hover:text-primary"
          >
            Shop Electronics
          </Link>
        </div>
      </div>
    </>
  );
}
