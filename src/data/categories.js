export const categories = [
  {
    id: 'cat-fashion',
    name: 'Fashion',
    slug: 'fashion',
    intro:
      'Discover breathable cotton kurtas, tailored denim, everyday t-shirts, and seasonal jackets crafted for Indian weather and modern wardrobes.',
    image:
      'https://images.unsplash.com/photo-1483985988635-76728e1935b8?auto=format&fit=crop&w=800&q=80',
    metaTitle: 'Fashion & Apparel Online in India | ShopEase',
    metaDescription:
      'Shop men and women fashion online at ShopEase. Explore cotton kurtas, denim jeans, casual tees, and jackets with fast delivery across India.',
  },
  {
    id: 'cat-electronics',
    name: 'Electronics',
    slug: 'electronics',
    intro:
      'Upgrade your daily tech with wireless earbuds, AMOLED smartwatches, fast-charging power banks, and portable Bluetooth speakers built for reliability.',
    image:
      'https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=800&q=80',
    metaTitle: 'Electronics & Gadgets Online in India | ShopEase',
    metaDescription:
      'Buy wireless earphones, smartwatches, power banks, and Bluetooth speakers at ShopEase. Genuine electronics with warranty and great Indian prices.',
  },
  {
    id: 'cat-footwear',
    name: 'Footwear',
    slug: 'footwear',
    intro:
      'Step out in comfort with cushioned running shoes, everyday sneakers, breathable sandals, and formal leather shoes designed for all-day wear.',
    image:
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80',
    metaTitle: 'Footwear, Shoes & Sneakers Online | ShopEase',
    metaDescription:
      'Explore running shoes, casual sneakers, sandals, and formal footwear at ShopEase. Comfortable fits and durable soles for every Indian occasion.',
  },
  {
    id: 'cat-accessories',
    name: 'Accessories',
    slug: 'accessories',
    intro:
      'Complete your look with anti-theft laptop backpacks, full-grain leather wallets, UV-protected sunglasses, analog watches, and reversible belts.',
    image:
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
    metaTitle: 'Bags, Watches & Accessories Online | ShopEase',
    metaDescription:
      'Shop backpacks, leather wallets, polarized sunglasses, wristwatches, and belts at ShopEase. Everyday accessories crafted for style and utility.',
  },
  {
    id: 'cat-home-lifestyle',
    name: 'Home and Lifestyle',
    slug: 'home-and-lifestyle',
    intro:
      'Transform your living space with insulated steel bottles, non-stick cookware, warm desk lamps, cotton bedsheets, and modular home organizers.',
    image:
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80',
    metaTitle: 'Home & Lifestyle Essentials Online | ShopEase',
    metaDescription:
      'Discover kitchenware, insulated bottles, ambient lamps, cotton bedding, and storage organizers at ShopEase. Smart essentials for Indian homes.',
  },
];

export function getCategoryBySlug(slug) {
  return categories.find((cat) => cat.slug === slug) || null;
}
