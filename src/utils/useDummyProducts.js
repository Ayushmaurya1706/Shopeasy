import { useState, useEffect } from 'react';
import { products as localProducts } from '../data/products';

const CURATED_IDS = new Set([
  'SE-FSH-005', // ZariLoom Chanderi Silk Festive Dupatta Set (Saree/Ethnic)
  'SE-FSH-010', // ZariLoom Banarasi Silk Stole
  'SE-FSH-006', // BreezeLine Linen Blend Casual Overshirt
  'SE-FSH-007', // KoraWeave Indigo Block-Print Shirt
  'SE-FTW-001', // StrideMax CloudFoam Running Shoes (Unisex)
  'SE-FTW-002', // StreetVibe Classic Court Low Sneakers (Unisex)
  'SE-FTW-006', // CloudStep Slip-On Knit Loafers (Unisex)
  'SE-FTW-008', // StreetVibe High-Top Canvas Sneakers (Unisex)
]);

const curatedExtras = localProducts
  .filter((p) => CURATED_IDS.has(p.id))
  .map((p) => ({ ...p, thumbnail: p.images[0] }));

let cachedProducts = null;

function mapDummyProduct(p) {
  const slug =
    p.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '') +
    '-' +
    p.id;
  const priceInr = Math.round(p.price * 85);
  const originalInr = Math.round(priceInr * (1 + (p.discountPercentage || 10) / 100));
  const images = Array.isArray(p.images) && p.images.length > 0 ? p.images : [p.thumbnail];

  return {
    id: String(p.id),
    name: p.title,
    slug,
    category: p.category,
    subcategory: p.category,
    brand: p.brand || 'ShopEase',
    price: priceInr,
    originalPrice: originalInr,
    description: p.description,
    thumbnail: p.thumbnail || images[0],
    images,
    rating: p.rating || 4.5,
    reviewCount: p.reviews ? p.reviews.length * 18 : 36,
    availability: p.stock > 5 ? 'In Stock' : p.stock > 0 ? 'Low Stock' : 'Out of Stock',
    specifications: {
      Brand: p.brand || 'ShopEase',
      Category: p.category,
      SKU: p.sku || `SE-${p.id}`,
      Stock: `${p.stock} units`,
    },
    reviews: (p.reviews || []).map((r, idx) => ({
      id: `rev-${p.id}-${idx}`,
      author: r.reviewerName || 'Verified Buyer',
      rating: r.rating || 5,
      date: (r.date || '2026-10-15').slice(0, 10),
      comment: r.comment || 'Great product!',
    })),
  };
}

export function useDummyProducts() {
  const [products, setProducts] = useState(cachedProducts || []);
  const [loading, setLoading] = useState(!cachedProducts);

  useEffect(() => {
    if (cachedProducts) return;
    let cancelled = false;
    fetch('https://dummyjson.com/products?limit=100')
      .then((res) => res.json())
      .then((data) => {
        if (cancelled) return;
        const mapped = [...curatedExtras, ...(data.products || []).map(mapDummyProduct)];
        cachedProducts = mapped;
        setProducts(mapped);
        setLoading(false);
      })
      .catch(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return { products, loading };
}
