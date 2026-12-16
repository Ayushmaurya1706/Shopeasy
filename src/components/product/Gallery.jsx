import { useState, useEffect } from 'react';
import ProductImage from './ProductImage';

export default function Gallery({ images = [], productName }) {
  const validImages = Array.isArray(images) ? images.filter(Boolean).slice(0, 5) : [];
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [images, productName]);

  if (validImages.length === 0) {
    return (
      <div className="aspect-square flex items-center justify-center rounded-2xl border border-neutral-200 bg-neutral-100 text-sm font-medium text-neutral-500">
        No image
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="aspect-square overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-100">
        <ProductImage
          src={validImages[activeIndex] || validImages[0]}
          alt={`${productName} - view ${activeIndex + 1}`}
          width={800}
          height={800}
          lazy={false}
          className="h-full w-full object-contain p-4"
        />
      </div>

      {validImages.length > 1 && (
        <div className="grid grid-cols-4 gap-3 sm:grid-cols-5">
          {validImages.map((img, idx) => (
            <button
              key={`${img}-${idx}`}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`View image ${idx + 1} of ${productName}`}
              className={`aspect-square overflow-hidden rounded-xl border-2 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                activeIndex === idx
                  ? 'border-primary ring-2 ring-primary/20'
                  : 'border-neutral-200 opacity-75 hover:opacity-100'
              }`}
            >
              <ProductImage
                src={img}
                alt={`${productName} thumbnail ${idx + 1}`}
                width={200}
                height={200}
                lazy={false}
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
