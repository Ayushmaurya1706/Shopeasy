const specsByCat = {
  fashion: { Material: '100% Cotton', Fit: 'Regular Fit', WashCare: 'Machine wash cold' },
  electronics: { Warranty: '1 Year Brand Warranty', Connectivity: 'USB-C / Wireless', Origin: 'India' },
  footwear: { Upper: 'Breathable Mesh / Leather', Sole: 'High-Grip EVA', Closure: 'Lace-Up' },
  accessories: { Material: 'Premium Grade', Finish: 'Matte / Textured', Warranty: '1 Year' },
  'home-and-lifestyle': { Material: 'Food-Grade / Eco-Friendly', Care: 'Easy Wipe / Wash', Origin: 'India' },
};

const raw50 = [
  // Fashion (+10)
  ['SE-FSH-012', 'KoraWeave Mandarin Linen Kurta', 'fashion', 'Kurtas', 'KoraWeave', 1499, 2199, 4.6, 62, 'In Stock'],
  ['SE-FSH-013', 'UrbanLoom Oversized Drop-Shoulder Tee', 'fashion', 'T-Shirts', 'UrbanLoom', 899, 1299, 4.5, 114, 'In Stock'],
  ['SE-FSH-014', 'IndigoCraft Charcoal Straight Jeans', 'fashion', 'Jeans', 'IndigoCraft', 1999, 2899, 4.4, 83, 'In Stock'],
  ['SE-FSH-015', 'NorthPeak Windproof Bomber Jacket', 'fashion', 'Jackets', 'NorthPeak', 2799, 3999, 4.7, 91, 'In Stock'],
  ['SE-FSH-016', 'ZariLoom Embroidered Festive Kurta', 'fashion', 'Ethnic Wear', 'ZariLoom', 2299, 3299, 4.8, 47, 'In Stock'],
  ['SE-FSH-017', 'BreezeLine Striped Oxford Shirt', 'fashion', 'Shirts', 'BreezeLine', 1399, 1999, 4.5, 76, 'In Stock'],
  ['SE-FSH-018', 'UrbanLoom Pullover Fleece Hoodie', 'fashion', 'Hoodies', 'UrbanLoom', 1799, 2599, 4.6, 108, 'In Stock'],
  ['SE-FSH-019', 'IndigoCraft Slim Fit Cargo Pants', 'fashion', 'Trousers', 'IndigoCraft', 1899, 2699, 4.5, 65, 'In Stock'],
  ['SE-FSH-020', 'KoraWeave Handloom Cotton Scarf', 'fashion', 'Ethnic Wear', 'KoraWeave', 699, 999, 4.7, 54, 'In Stock'],
  ['SE-FSH-021', 'NorthPeak Lightweight Running Windcheater', 'fashion', 'Jackets', 'NorthPeak', 2199, 3199, 4.6, 72, 'In Stock'],

  // Electronics (+10)
  ['SE-ELC-012', 'SoundPulse Studio Over-Ear Headphones', 'electronics', 'Earphones', 'SoundPulse', 3499, 4999, 4.7, 158, 'In Stock'],
  ['SE-ELC-013', 'ChronoFit Classic Round Smartwatch', 'electronics', 'Smartwatches', 'ChronoFit', 4299, 5999, 4.6, 121, 'In Stock'],
  ['SE-ELC-014', 'VoltCore 30000mAh Solar Power Bank', 'electronics', 'Power Banks', 'VoltCore', 2499, 3699, 4.5, 84, 'In Stock'],
  ['SE-ELC-015', 'BassBox 30W Party Bluetooth Speaker', 'electronics', 'Speakers', 'BassBox', 3299, 4799, 4.6, 97, 'In Stock'],
  ['SE-ELC-016', 'ChargeSwift 3-in-1 Wireless Charging Pad', 'electronics', 'Mobile Accessories', 'ChargeSwift', 1899, 2799, 4.5, 112, 'In Stock'],
  ['SE-ELC-017', 'KeyCraft RGB Mechanical Gaming Keyboard', 'electronics', 'Computer Accessories', 'KeyCraft', 3999, 5499, 4.8, 143, 'In Stock'],
  ['SE-ELC-018', 'SoundPulse Sports Earhook Earbuds', 'electronics', 'Earphones', 'SoundPulse', 1599, 2399, 4.4, 89, 'In Stock'],
  ['SE-ELC-019', 'KeyCraft Ergonomic Vertical Mouse', 'electronics', 'Computer Accessories', 'KeyCraft', 1299, 1899, 4.6, 67, 'In Stock'],
  ['SE-ELC-020', 'ChargeSwift 45W Car Fast Charger', 'electronics', 'Mobile Accessories', 'ChargeSwift', 899, 1399, 4.7, 134, 'In Stock'],
  ['SE-ELC-021', 'BassBox Soundbar Mini for TV & PC', 'electronics', 'Speakers', 'BassBox', 2799, 3999, 4.5, 78, 'In Stock'],

  // Footwear (+10)
  ['SE-FTW-011', 'StrideMax Trail Runner Pro Shoes', 'footwear', 'Running Shoes', 'StrideMax', 2899, 4199, 4.7, 94, 'In Stock'],
  ['SE-FTW-012', 'StreetVibe Retro Suede Sneakers', 'footwear', 'Sneakers', 'StreetVibe', 2199, 3199, 4.6, 128, 'In Stock'],
  ['SE-FTW-013', 'TerraWalk Fisherman Leather Sandals', 'footwear', 'Sandals', 'TerraWalk', 1399, 1999, 4.4, 71, 'In Stock'],
  ['SE-FTW-014', 'RegentStep Brogue Derby Formal Shoes', 'footwear', 'Formal Shoes', 'RegentStep', 2999, 4299, 4.7, 63, 'In Stock'],
  ['SE-FTW-015', 'TrailGrip Chelsea Leather Boots', 'footwear', 'Boots', 'TrailGrip', 3699, 5199, 4.8, 52, 'In Stock'],
  ['SE-FTW-016', 'CloudStep Memory Foam Walking Shoes', 'footwear', 'Casual Shoes', 'CloudStep', 1599, 2299, 4.5, 147, 'In Stock'],
  ['SE-FTW-017', 'StrideMax Gym & Cross-Training Shoes', 'footwear', 'Running Shoes', 'StrideMax', 2499, 3599, 4.6, 86, 'In Stock'],
  ['SE-FTW-018', 'StreetVibe Slip-On Canvas Sneakers', 'footwear', 'Sneakers', 'StreetVibe', 1299, 1899, 4.4, 103, 'In Stock'],
  ['SE-FTW-019', 'TerraWalk Cushioned Flip-Flops', 'footwear', 'Sandals', 'TerraWalk', 599, 899, 4.3, 192, 'In Stock'],
  ['SE-FTW-020', 'RegentStep Patent Leather Dress Shoes', 'footwear', 'Formal Shoes', 'RegentStep', 3199, 4599, 4.7, 44, 'In Stock'],

  // Accessories (+10)
  ['SE-ACC-011', 'NomadPack 20L Slim Office Backpack', 'accessories', 'Backpacks', 'NomadPack', 1799, 2699, 4.6, 118, 'In Stock'],
  ['SE-ACC-012', 'HideCraft Slim Cardholder Wallet', 'accessories', 'Wallets', 'HideCraft', 699, 1099, 4.5, 141, 'In Stock'],
  ['SE-ACC-013', 'SunShield Round Metal Sunglasses', 'accessories', 'Sunglasses', 'SunShield', 1299, 1999, 4.6, 87, 'In Stock'],
  ['SE-ACC-014', 'TimelessCo Automatic Skeleton Watch', 'accessories', 'Watches', 'TimelessCo', 4999, 6999, 4.9, 56, 'In Stock'],
  ['SE-ACC-015', 'BuckleUp Woven Braided Casual Belt', 'accessories', 'Belts', 'BuckleUp', 699, 999, 4.4, 93, 'In Stock'],
  ['SE-ACC-016', 'CanvasCrew Laptop Tote Bag', 'accessories', 'Bags', 'CanvasCrew', 1499, 2199, 4.6, 79, 'In Stock'],
  ['SE-ACC-017', 'NomadPack Rainproof Trekking Rucksack 45L', 'accessories', 'Backpacks', 'NomadPack', 2999, 4299, 4.8, 105, 'In Stock'],
  ['SE-ACC-018', 'HideCraft Zip-Around Clutch Wallet', 'accessories', 'Wallets', 'HideCraft', 1199, 1799, 4.5, 64, 'In Stock'],
  ['SE-ACC-019', 'SunShield Sports Wrap Sunglasses', 'accessories', 'Sunglasses', 'SunShield', 1099, 1699, 4.4, 73, 'In Stock'],
  ['SE-ACC-020', 'TimelessCo Rose-Gold Dress Watch', 'accessories', 'Watches', 'TimelessCo', 2899, 4199, 4.7, 88, 'In Stock'],

  // Home & Lifestyle (+10)
  ['SE-HOM-011', 'AquaSteel 750ml Kids & Gym Sipper', 'home-and-lifestyle', 'Water Bottles', 'AquaSteel', 749, 1099, 4.6, 132, 'In Stock'],
  ['SE-HOM-012', 'ChefCraft Non-Stick Granite Frypan 26cm', 'home-and-lifestyle', 'Cookware', 'ChefCraft', 1499, 2199, 4.7, 168, 'In Stock'],
  ['SE-HOM-013', 'LuminaGlow Warm Bedside Table Lamp', 'home-and-lifestyle', 'Lamps', 'LuminaGlow', 1299, 1899, 4.5, 95, 'In Stock'],
  ['SE-HOM-014', 'CottonCloud 400TC Sateen Queen Bedsheet', 'home-and-lifestyle', 'Bedding', 'CottonCloud', 1999, 2999, 4.8, 114, 'In Stock'],
  ['SE-HOM-015', 'NeatNest Under-Bed Storage Box Set', 'home-and-lifestyle', 'Organizers', 'NeatNest', 1199, 1799, 4.5, 82, 'In Stock'],
  ['SE-HOM-016', 'AromaVeda Ceramic Essential Oil Diffuser', 'home-and-lifestyle', 'Home Decor', 'AromaVeda', 1399, 1999, 4.7, 109, 'In Stock'],
  ['SE-HOM-017', 'AquaSteel Vacuum Insulated Coffee Tumbler', 'home-and-lifestyle', 'Water Bottles', 'AquaSteel', 799, 1199, 4.7, 146, 'In Stock'],
  ['SE-HOM-018', 'ChefCraft Stainless Steel Pressure Cooker 3L', 'home-and-lifestyle', 'Cookware', 'ChefCraft', 2399, 3399, 4.8, 193, 'In Stock'],
  ['SE-HOM-019', 'LuminaGlow Rechargeable Clip Reading Light', 'home-and-lifestyle', 'Lamps', 'LuminaGlow', 699, 999, 4.6, 121, 'In Stock'],
  ['SE-HOM-020', 'CottonCloud Memory Foam Neck Pillow', 'home-and-lifestyle', 'Bedding', 'CottonCloud', 1299, 1899, 4.6, 137, 'In Stock'],
];

export const moreProducts = raw50.map(
  ([id, name, category, subcategory, brand, price, originalPrice, rating, reviewCount, availability]) => {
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
      description: `${name} by ${brand} is crafted for everyday reliability and modern Indian lifestyles. Built with durable materials and thoughtful ergonomics.`,
      specifications: specsByCat[category] || specsByCat.fashion,
      images: [],
      rating,
      reviewCount,
      availability,
      isTrending: false,
      isBestSeller: false,
      isOffer: true,
      reviews: [
        { id: `${id}-r1`, author: 'Priya Sharma', rating: 5, date: '2026-10-21', comment: 'Excellent quality and fast delivery.' },
        { id: `${id}-r2`, author: 'Arjun Reddy', rating: 4, date: '2026-10-10', comment: 'Good value for the price.' },
        { id: `${id}-r3`, author: 'Sneha Patel', rating: 5, date: '2026-09-28', comment: 'Very happy with this purchase.' },
      ],
    };
  }
);
