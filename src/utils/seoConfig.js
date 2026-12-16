export const SITE_URL = (
  import.meta.env.VITE_SITE_URL || 'https://shopease-india.vercel.app'
).replace(/\/$/, '');

export const SITE_NAME = 'ShopEase';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-default.jpg`;
