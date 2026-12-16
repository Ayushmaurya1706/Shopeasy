import { Link } from 'react-router-dom';
import { ArrowUpRight, RotateCcw } from 'lucide-react';
import { products } from '../../data/products';
import { formatPrice } from '../../utils/formatPrice';
import ProductImage from '../product/ProductImage';

export default function Hero() {
  const featured = products.filter((p) => p.isTrending).slice(0, 4);

  return (
    <section className="relative overflow-hidden bg-[#3d3531] text-white">
      <div className="mx-auto max-w-7xl px-4 pt-10 pb-12 sm:px-6 lg:px-8">
        {/* Giant Background Typography + Editorial Layout */}
        <div className="relative flex flex-col items-center text-center">
          <p className="select-none text-[56px] font-black tracking-tighter text-white/95 sm:text-[96px] lg:text-[132px] leading-none">
            SHOPEASE
          </p>

          <div className="mt-6 grid w-full grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Left Floating Offer Card */}
            <div className="flex flex-col items-center lg:col-span-4 lg:items-start">
              <div className="inline-flex items-center gap-3 rounded-2xl bg-white px-4 py-3 text-neutral-900 shadow-lg">
                <RotateCcw className="h-5 w-5 text-accent" />
                <div className="text-left">
                  <p className="text-sm font-extrabold leading-tight">7 DAYS</p>
                  <p className="text-xs text-neutral-500">Easy Returns</p>
                </div>
              </div>
              <p className="mt-3 text-sm text-neutral-200">
                Extra <span className="font-bold text-white">10% Off</span> For New Users.
              </p>
            </div>

            {/* Center Visual */}
            <div className="lg:col-span-4">
              <Link
                to="/products"
                className="block overflow-hidden rounded-3xl border border-white/15 bg-white/5 shadow-2xl transition hover:scale-[1.02]"
              >
                <ProductImage
                  src={featured[0]?.images[0]}
                  alt="ShopEase curated fashion and lifestyle collection"
                  width={600}
                  height={600}
                  lazy={false}
                  className="aspect-square w-full object-cover"
                />
              </Link>
            </div>

            {/* Right Copy + CTA */}
            <div className="flex flex-col items-center text-center lg:col-span-4 lg:items-end lg:text-right">
              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Smart Shopping.
                <br />
                Better Living.
              </h1>
              <Link
                to="/products"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-neutral-900 shadow-lg transition hover:bg-neutral-100"
              >
                <span>Discover More</span>
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-neutral-900 text-white">
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            </div>
          </div>
        </div>

        {/* Explore Collection Strip */}
        <div className="mt-12 border-t border-white/15 pt-8">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-white">Explore Collection</h2>
              <p className="text-xs text-neutral-300">
                Curated fashion, electronics, footwear, and home essentials.
              </p>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-1 text-xs font-semibold text-white hover:text-accent"
            >
              <span>View All</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 rounded-2xl bg-white p-3.5 text-neutral-900 shadow-md transition hover:-translate-y-0.5 hover:shadow-xl"
              >
                <div className="min-w-0 flex-1">
                  <Link
                    to={`/product/${item.slug}`}
                    className="block truncate text-sm font-bold text-neutral-900 hover:text-primary"
                  >
                    {item.name}
                  </Link>
                  <p className="mt-1 text-sm font-extrabold text-neutral-900">
                    {formatPrice(item.price)}
                  </p>
                  <Link
                    to={`/product/${item.slug}`}
                    className="mt-2 inline-block rounded-full bg-[#3d3531] px-3.5 py-1 text-xs font-semibold text-white transition hover:bg-primary"
                  >
                    Buy Now
                  </Link>
                </div>
                <Link to={`/product/${item.slug}`} className="shrink-0">
                  <ProductImage
                    src={item.images[0]}
                    alt={item.name}
                    width={96}
                    height={96}
                    lazy={false}
                    className="h-20 w-20 rounded-xl object-cover"
                  />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
