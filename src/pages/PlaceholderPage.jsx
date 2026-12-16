import { Link } from 'react-router-dom';
import SEO from '../components/seo/SEO';

export default function PlaceholderPage({ title, heading, description, canonicalPath }) {
  return (
    <>
      <SEO title={title} description={description} canonicalPath={canonicalPath} />

      <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-neutral-200 bg-white p-10 shadow-xs">
          <h1 className="text-3xl font-extrabold text-neutral-900 sm:text-4xl">{heading}</h1>
          <p className="mt-4 text-base text-neutral-600">{description}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/"
              className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-light"
            >
              Back to Homepage
            </Link>
            <Link
              to="/category/fashion"
              className="rounded-full border border-neutral-300 bg-white px-6 py-3 text-sm font-semibold text-neutral-800 transition hover:border-primary hover:text-primary"
            >
              Browse Fashion
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
