const PALETTES = [
  ['#eef2ff', '#312e81', '#6366f1'],
  ['#fff7ed', '#9a3412', '#f97316'],
  ['#ecfdf5', '#065f46', '#10b981'],
  ['#f8fafc', '#1e293b', '#64748b'],
  ['#fdf2f8', '#831843', '#ec4899'],
];

const CATEGORY_LABELS = {
  fashion: 'FASHION',
  electronics: 'TECH & AUDIO',
  footwear: 'FOOTWEAR',
  accessories: 'ACCESSORIES',
  'home-and-lifestyle': 'HOME & LIVING',
};

export function getProductArt(product, variant = 0) {
  const [bg, fg, accent] = PALETTES[(product.id.charCodeAt(product.id.length - 1) + variant) % PALETTES.length];
  const catLabel = CATEGORY_LABELS[product.category] || 'SHOPEASE';
  const shortName = product.name.length > 26 ? product.name.slice(0, 24) + '...' : product.name;
  const sub = product.subcategory || product.brand;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${bg}"/>
        <stop offset="100%" stop-color="#ffffff"/>
      </linearGradient>
    </defs>
    <rect width="600" height="600" fill="url(#g)"/>
    <circle cx="300" cy="255" r="135" fill="${accent}" opacity="0.12"/>
    <circle cx="300" cy="255" r="95" fill="${accent}" opacity="0.18"/>
    <rect x="235" y="190" width="130" height="130" rx="28" fill="${fg}" opacity="0.9"/>
    <text x="300" y="268" text-anchor="middle" font-family="Inter,system-ui,sans-serif" font-size="42" font-weight="800" fill="#ffffff">${product.brand.slice(0, 2).toUpperCase()}</text>
    <text x="300" y="435" text-anchor="middle" font-family="Inter,system-ui,sans-serif" font-size="14" font-weight="700" letter-spacing="2" fill="${accent}">${catLabel} • ${sub.toUpperCase()}</text>
    <text x="300" y="468" text-anchor="middle" font-family="Inter,system-ui,sans-serif" font-size="20" font-weight="700" fill="${fg}">${shortName.replace(/&/g, '&amp;')}</text>
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}
