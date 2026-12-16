import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Lock } from 'lucide-react';
import SEO from '../components/seo/SEO';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/formatPrice';

export default function Checkout() {
  const { items, grandTotal, clearCart } = useCart();
  const [placed, setPlaced] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('upi');

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    clearCart();
    setPlaced(true);
  };

  if (placed) {
    return (
      <>
        <SEO
          title="Order Confirmed | ShopEase"
          description="Your ShopEase order has been placed."
          canonicalPath="/checkout"
          noindex={true}
        />
        <div className="mx-auto max-w-2xl px-4 py-16 text-center sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-emerald-200 bg-white p-10 shadow-xs">
            <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-500" />
            <h1 className="mt-4 text-3xl font-extrabold text-neutral-900">
              Order Placed Successfully!
            </h1>
            <p className="mt-2 text-sm text-neutral-600">
              Thank you for shopping with ShopEase. Your order #SE-{Math.floor(100000 + Math.random() * 900000)} is confirmed.
            </p>
            <Link
              to="/products"
              className="mt-8 inline-block rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-primary-light"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <SEO
        title="Checkout & Payment | ShopEase"
        description="Complete your ShopEase order with UPI, Card, or Cash on Delivery."
        canonicalPath="/checkout"
        noindex={true}
      />

      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-extrabold text-neutral-900">Checkout &amp; Payment</h1>

        <form onSubmit={handlePlaceOrder} className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-6 rounded-2xl border border-neutral-200 bg-white p-6">
            <h2 className="text-lg font-bold text-neutral-900">Shipping Address</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <input required placeholder="Full Name" className="rounded-xl border border-neutral-300 px-4 py-2.5 text-sm" />
              <input required type="tel" placeholder="Phone (+91)" className="rounded-xl border border-neutral-300 px-4 py-2.5 text-sm" />
              <input required placeholder="Street Address" className="sm:col-span-2 rounded-xl border border-neutral-300 px-4 py-2.5 text-sm" />
              <input required placeholder="City" className="rounded-xl border border-neutral-300 px-4 py-2.5 text-sm" />
              <input required placeholder="PIN Code" className="rounded-xl border border-neutral-300 px-4 py-2.5 text-sm" />
            </div>

            <h2 className="pt-4 text-lg font-bold text-neutral-900">Payment Method</h2>
            <div className="space-y-3 text-sm">
              {[
                ['upi', 'UPI (GPay, PhonePe, Paytm)'],
                ['card', 'Credit / Debit Card'],
                ['cod', 'Cash on Delivery (COD)'],
              ].map(([id, label]) => (
                <label key={id} className="flex items-center gap-3 rounded-xl border border-neutral-200 p-3.5 cursor-pointer">
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === id}
                    onChange={() => setPaymentMethod(id)}
                  />
                  <span className="font-medium text-neutral-800">{label}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-neutral-200 bg-white p-6">
              <h2 className="text-lg font-bold text-neutral-900">Order Summary</h2>
              <p className="mt-2 text-sm text-neutral-600">{items.length} item(s) in cart</p>
              <div className="mt-4 border-t border-neutral-200 pt-4 flex justify-between text-lg font-extrabold text-neutral-900">
                <span>Total Payable</span>
                <span>{formatPrice(grandTotal)}</span>
              </div>
              <button
                type="submit"
                disabled={items.length === 0}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-white shadow transition hover:bg-accent-hover disabled:bg-neutral-300"
              >
                <Lock className="h-4 w-4" />
                <span>Pay &amp; Place Order</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </>
  );
}
