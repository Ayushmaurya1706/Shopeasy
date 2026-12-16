import { useState } from 'react';
import { Mail, CheckCircle2 } from 'lucide-react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
    if (!isValid) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubscribed(true);
    setEmail('');
  };

  return (
    <section aria-labelledby="newsletter-heading" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="rounded-3xl bg-primary px-6 py-10 text-white shadow-lg sm:px-12 sm:py-12">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/10">
            <Mail className="h-6 w-6 text-accent" />
          </div>
          <h2 id="newsletter-heading" className="mt-4 text-2xl font-bold sm:text-3xl">
            Get Exclusive Deals & New Arrivals
          </h2>
          <p className="mt-2 text-sm text-indigo-100">
            Subscribe to our weekly newsletter for festive offers, buying guides, and early
            access to new drops.
          </p>

          {subscribed ? (
            <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-emerald-500/20 px-5 py-3 text-sm font-medium text-emerald-100">
              <CheckCircle2 className="h-5 w-5 text-emerald-300" />
              <span>Thank you for subscribing! Watch your inbox for your 10% welcome code.</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <div className="flex-1 max-w-sm">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="w-full rounded-full border border-white/20 bg-white px-5 py-3 text-sm text-neutral-900 placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>
              <button
                type="submit"
                className="rounded-full bg-accent px-7 py-3 text-sm font-semibold text-white transition hover:bg-accent-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Subscribe
              </button>
            </form>
          )}

          {error && <p className="mt-3 text-xs font-medium text-amber-300">{error}</p>}
        </div>
      </div>
    </section>
  );
}
