import { Star } from 'lucide-react';

export default function Reviews({ reviews, rating, reviewCount }) {
  return (
    <section aria-labelledby="reviews-heading" className="mt-12 border-t border-neutral-200 pt-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 id="reviews-heading" className="text-2xl font-bold text-neutral-900">
          Customer Reviews
        </h2>
        <div className="flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary">
          <Star className="h-4 w-4 fill-primary text-primary" />
          <span>{rating.toFixed(1)} out of 5</span>
          <span className="text-neutral-600 font-normal">({reviewCount} ratings)</span>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
        {reviews.map((rev) => (
          <article
            key={rev.id}
            className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-xs"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-neutral-900">{rev.author}</h3>
              <time dateTime={rev.date} className="text-xs text-neutral-500">
                {rev.date}
              </time>
            </div>
            <div className="mt-2 flex items-center gap-0.5" aria-label={`Rated ${rev.rating} out of 5`}>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`h-3.5 w-3.5 ${
                    i < rev.rating
                      ? 'fill-accent text-accent'
                      : 'text-neutral-300'
                  }`}
                />
              ))}
            </div>
            <p className="mt-3 text-sm leading-relaxed text-neutral-700">{rev.comment}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
