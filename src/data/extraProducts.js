const extraSpecs = {
  fashion: { Material: '100% Cotton', Fit: 'Regular Fit', WashCare: 'Machine wash cold' },
  electronics: { Warranty: '1 Year Brand Warranty', Connectivity: 'USB-C / Wireless', Origin: 'India' },
  footwear: { Upper: 'Breathable Mesh / Leather', Sole: 'High-Grip EVA', Closure: 'Lace-Up / Slip-On' },
  accessories: { Material: 'Premium Grade', Finish: 'Matte / Textured', Warranty: '1 Year' },
  'home-and-lifestyle': { Material: 'Food-Grade / Eco-Friendly', Care: 'Easy Wipe / Wash', Origin: 'India' },
};

const rawExtras = [
  ['SE-FSH-007', 'KoraWeave Indigo Block-Print Shirt', 'fashion', 'Shirts', 'KoraWeave', 1399, 1999, 4.5, 84, 'In Stock', true, false, true],
  ['SE-FSH-008', 'UrbanLoom French Terry Zip Hoodie', 'fashion', 'Hoodies', 'UrbanLoom', 1999, 2899, 4.7, 132, 'In Stock', true, true, false],
  ['SE-FSH-009', 'IndigoCraft Relaxed Chino Trousers', 'fashion', 'Trousers', 'IndigoCraft', 1699, 2499, 4.4, 71, 'In Stock', false, false, true],
  ['SE-FSH-010', 'ZariLoom Banarasi Silk Stole', 'fashion', 'Ethnic Wear', 'ZariLoom', 1199, 1799, 4.8, 53, 'In Stock', false, true, false],
  ['SE-FSH-011', 'NorthPeak Fleece-Lined Sweatshirt', 'fashion', 'Hoodies', 'NorthPeak', 1499, 2199, 4.6, 98, 'Low Stock', true, false, false],

  ['SE-ELC-007', 'SoundPulse Neckband Pro 40hr', 'electronics', 'Earphones', 'SoundPulse', 1299, 1999, 4.5, 210, 'In Stock', false, true, true],
  ['SE-ELC-008', 'ChronoFit Lite Fitness Band', 'electronics', 'Smartwatches', 'ChronoFit', 1999, 2999, 4.3, 145, 'In Stock', false, false, true],
  ['SE-ELC-009', 'VoltCore 10000mAh MagSafe Power Bank', 'electronics', 'Power Banks', 'VoltCore', 2299, 3499, 4.7, 89, 'In Stock', true, false, false],
  ['SE-ELC-010', 'KeyCraft Silent Wireless Mouse', 'electronics', 'Computer Accessories', 'KeyCraft', 899, 1399, 4.6, 176, 'In Stock', false, true, false],
  ['SE-ELC-011', 'ChargeSwift Braided USB-C 100W Cable', 'electronics', 'Mobile Accessories', 'ChargeSwift', 499, 799, 4.8, 310, 'In Stock', false, false, true],

  ['SE-FTW-007', 'StrideMax Marathon Carbon-Plate Shoes', 'footwear', 'Running Shoes', 'StrideMax', 4299, 5999, 4.8, 62, 'In Stock', true, true, false],
  ['SE-FTW-008', 'StreetVibe High-Top Canvas Sneakers', 'footwear', 'Sneakers', 'StreetVibe', 1999, 2799, 4.5, 118, 'In Stock', false, false, true],
  ['SE-FTW-009', 'TerraWalk Monsoon Waterproof Clogs', 'footwear', 'Sandals', 'TerraWalk', 799, 1199, 4.4, 205, 'In Stock', false, true, true],
  ['SE-FTW-010', 'RegentStep Suede Penny Loafers', 'footwear', 'Formal Shoes', 'RegentStep', 2499, 3599, 4.6, 49, 'Low Stock', false, false, false],

  ['SE-ACC-007', 'NomadPack Cabin Duffel Weekender 35L', 'accessories', 'Bags', 'NomadPack', 2599, 3899, 4.7, 94, 'In Stock', true, false, true],
  ['SE-ACC-008', 'HideCraft Passport & Travel Organizer', 'accessories', 'Wallets', 'HideCraft', 1299, 1899, 4.6, 77, 'In Stock', false, false, false],
  ['SE-ACC-009', 'SunShield Aviator Polarized Shades', 'accessories', 'Sunglasses', 'SunShield', 1399, 2199, 4.5, 112, 'In Stock', false, true, true],
  ['SE-ACC-010', 'TimelessCo Chronograph Leather Watch', 'accessories', 'Watches', 'TimelessCo', 3499, 4999, 4.8, 83, 'In Stock', true, true, false],

  ['SE-HOM-007', 'AquaSteel Copper-Infused Yoga Bottle', 'home-and-lifestyle', 'Water Bottles', 'AquaSteel', 999, 1499, 4.7, 164, 'In Stock', false, true, true],
  ['SE-HOM-008', 'ChefCraft Cast Iron Dosa Tawa 28cm', 'home-and-lifestyle', 'Cookware', 'ChefCraft', 1599, 2299, 4.8, 221, 'In Stock', true, true, false],
  ['SE-HOM-009', 'CottonCloud Microfiber All-Season Comforter', 'home-and-lifestyle', 'Bedding', 'CottonCloud', 2299, 3499, 4.6, 139, 'In Stock', false, false, true],
  ['SE-HOM-010', 'NeatNest Stackable Wardrobe Organizers (Set of 3)', 'home-and-lifestyle', 'Organizers', 'NeatNest', 1299, 1899, 4.5, 91, 'In Stock', false, false, false],
];

export const extraProducts = rawExtras.map(
  ([id, name, category, subcategory, brand, price, originalPrice, rating, reviewCount, availability, isTrending, isBestSeller, isOffer]) => {
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    return {
      id,
      name,
      slug,
      category,
      subcategory,
      brand,
      price,
      originalPrice,
      description: `${name} by ${brand} is crafted for everyday reliability and modern Indian lifestyles. Built with durable materials and thoughtful ergonomics for daily use.`,
      specifications: extraSpecs[category] || extraSpecs.fashion,
      images: [
        `https://picsum.photos/seed/${slug}-1/600/600`,
        `https://picsum.photos/seed/${slug}-2/600/600`,
        `https://picsum.photos/seed/${slug}-3/600/600`,
      ],
      rating,
      reviewCount,
      availability,
      isTrending,
      isBestSeller,
      isOffer,
      reviews: [
        { id: `${id}-r1`, author: 'Priya Sharma', rating: 5, date: '2026-10-20', comment: 'Great build quality and fast delivery.' },
        { id: `${id}-r2`, author: 'Arjun Reddy', rating: 4, date: '2026-10-08', comment: 'Value for money, matches the description well.' },
        { id: `${id}-r3`, author: 'Sneha Patel', rating: 5, date: '2026-09-25', comment: 'Using it daily and very happy with the purchase.' },
      ],
    };
  }
);
