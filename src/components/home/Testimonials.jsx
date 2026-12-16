import { Star, Quote } from 'lucide-react';
import { testimonials } from '../../data/testimonials';

export default function Testimonials() {
  return (
    <section
      aria-labelledby="testimonials-heading"
      className="border-y border-neutral-200 bg-white py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 id="testimonials-heading" className="text-2xl font-bold text-neutral-900 sm:text-3xl">
            Trusted by Shoppers Across India
          </h2>
          <p className="mt-2 text-sm text-neutral-600">
            Real feedback from customers who shop with ShopEase every week.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-neutral-200 bg-neutral-50 p-6"
            >
              <div>
                <Quote className="h-6 w-6 text-primary/30" />
                <p className="mt-3 text-sm leading-relaxed text-neutral-700">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-neutral-200 pt-4">
                <div>
                  <h3 className="text-sm font-semibold text-neutral-900">{item.name}</h3>
                  <p className="text-xs text-neutral-500">{item.location}</p>
                </div>
                <div className="flex items-center gap-0.5" aria-label={`${item.rating} stars`}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`h-3.5 w-3.5 ${
                        i < item.rating ? 'fill-accent text-accent' : 'text-neutral-300'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
