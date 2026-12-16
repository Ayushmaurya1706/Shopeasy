import { Outlet } from 'react-router-dom';
import Layout from './components/layout/Layout';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';

export default function App() {
  return (
    <CartProvider>
      <WishlistProvider>
        <Layout>
          <Outlet />
        </Layout>
      </WishlistProvider>
    </CartProvider>
  );
}
