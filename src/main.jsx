import { ViteReactSSG } from 'vite-react-ssg';
import './styles/index.css';
import App from './App';
import Home from './pages/Home';
import Category from './pages/Category';
import ProductDetails from './pages/ProductDetails';
import Products from './pages/Products';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Wishlist from './pages/Wishlist';
import PlaceholderPage from './pages/PlaceholderPage';
import NotFound from './pages/NotFound';
import { categories } from './data/categories';
import { products } from './data/products';

export const routes = [
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      {
        path: 'category/:slug',
        element: <Category />,
        getStaticPaths: () => categories.map((c) => `/category/${c.slug}`),
      },
      {
        path: 'product/:slug',
        element: <ProductDetails />,
        getStaticPaths: () => products.map((p) => `/product/${p.slug}`),
      },
      {
        path: 'about',
        element: (
          <PlaceholderPage
            title="About Us | ShopEase"
            heading="About ShopEase"
            description="Learn about ShopEase's mission to bring quality fashion, electronics, footwear, and home essentials to shoppers across India. Full story coming in Phase 2."
            canonicalPath="/about"
          />
        ),
      },
      {
        path: 'contact',
        element: (
          <PlaceholderPage
            title="Contact Us | ShopEase"
            heading="Contact ShopEase"
            description="Reach our customer support team in Bengaluru at support@shopease.in or +91 80 4568 9200. Interactive contact form coming in Phase 2."
            canonicalPath="/contact"
          />
        ),
      },
      {
        path: 'blog',
        element: (
          <PlaceholderPage
            title="Buying Guides & Blog | ShopEase"
            heading="ShopEase Blog & Buying Guides"
            description="Practical product comparisons, buying guides, and gifting ideas for Indian shoppers. Full articles launching in Phase 2."
            canonicalPath="/blog"
          />
        ),
      },
      { path: 'products', element: <Products /> },
      { path: 'cart', element: <Cart /> },
      { path: 'checkout', element: <Checkout /> },
      { path: 'wishlist', element: <Wishlist /> },
      {
        path: 'account',
        element: (
          <PlaceholderPage
            title="My Account | ShopEase"
            heading="My Account"
            description="Manage your profile, saved addresses, and orders. Account UI is coming in Phase 2."
            canonicalPath="/account"
          />
        ),
      },
      { path: 'search', element: <Products /> },
      { path: '*', element: <NotFound /> },
    ],
  },
];

export const createRoot = ViteReactSSG({ routes });
