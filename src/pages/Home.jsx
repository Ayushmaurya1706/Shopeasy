import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Search,
  Heart,
  ShoppingBag,
  X,
  Plus,
  Minus,
  Star,
  ArrowRight,
  Check,
  Sparkles,
  Eye,
  Trash2,
  ChevronRight,
  ShieldCheck,
  Truck,
  RotateCcw
} from 'lucide-react';
import SEO from '../components/seo/SEO';
import { organizationSchema, websiteSchema } from '../utils/schema';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

const HERO_MODEL_IMAGE =
  'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1000&q=85';

const PROMO_BANNER_IMAGE =
  'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=85';

const CATEGORIES = [
  {
    id: 'Hoodies',
    name: 'Hoodies',
    count: '24 Pieces',
    image:
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=80',
    tagline: 'Heavyweight Fleece & Oversized Cuts'
  },
  {
    id: 'T-Shirts',
    name: 'T-Shirts',
    count: '38 Pieces',
    image:
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80',
    tagline: 'Supima Cotton & Boxy Silhouettes'
  },
  {
    id: 'Shirts',
    name: 'Shirts',
    count: '19 Pieces',
    image:
      'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80',
    tagline: 'Crisp Poplin & Relaxed Linen Weaves'
  },
  {
    id: 'Jeans',
    name: 'Jeans',
    count: '16 Pieces',
    image:
      'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=80',
    tagline: 'Raw Selvedge & Vintage Washes'
  },
  {
    id: 'Accessories',
    name: 'Accessories',
    count: '29 Pieces',
    image:
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80',
    tagline: 'Structured Leather & Minimalist Accents'
  }
];

const TRENDING_PRODUCTS = products.filter((p) => p.isTrending).slice(0, 6).map((p) => ({
  ...p,
  reviews: p.reviewCount,
  tag: p.isBestSeller ? 'Bestseller' : 'Trending',
  sizes: ['S', 'M', 'L', 'XL'],
  image: p.images[0],
}));

const NEW_ARRIVALS = products.filter((p) => p.isBestSeller).slice(0, 4).map((p) => ({
  ...p,
  reviews: p.reviewCount,
  tag: 'NEW',
  sizes: ['S', 'M', 'L', 'XL'],
  image: p.images[0],
  detailNote: p.brand,
}));

const ALL_PRODUCTS = products.map((p) => ({ ...p, image: p.images[0], sizes: ['S', 'M', 'L', 'XL'] }));

const formatINR = (amount) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(amount);

export default function Home() {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedSizes, setSelectedSizes] = useState({
    'na-1': 'M',
    'na-2': 'L',
    'na-3': '30',
    'na-4': 'One Size'
  });

  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [quickViewSize, setQuickViewSize] = useState('M');

  const [cart, setCart] = useState([
    {
      ...TRENDING_PRODUCTS[0],
      selectedSize: 'M',
      quantity: 1
    }
  ]);
  const [wishlist, setWishlist] = useState(['tr-2', 'tr-5']);

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState(null);
  const [toast, setToast] = useState(null);
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);

  useEffect(() => {
    const link = document.createElement('link');
    link.href =
      'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,400;1,600&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 3000);
  };

  const handleAddToCart = (product, sizeOverride) => {
    const chosenSize =
      sizeOverride || selectedSizes[product.id] || product.sizes?.[1] || product.sizes?.[0] || 'M';

    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex(
        (item) => item.id === product.id && item.selectedSize === chosenSize
      );
      if (existingIndex > -1) {
        const updated = [...prevCart];
        updated[existingIndex].quantity += 1;
        return updated;
      }
      return [...prevCart, { ...product, selectedSize: chosenSize, quantity: 1 }];
    });

    showToast(`Added "${product.name}" (${chosenSize}) to bag`);
  };

  const updateCartQuantity = (id, size, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id && item.selectedSize === size
            ? { ...item, quantity: Math.max(0, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeCartItem = (id, size) => {
    setCart((prev) => prev.filter((item) => !(item.id === id && item.selectedSize === size)));
  };

  const toggleWishlist = (product) => {
    setWishlist((prev) => {
      const exists = prev.includes(product.id);
      if (exists) {
        showToast(`Removed "${product.name}" from wishlist`);
        return prev.filter((id) => id !== product.id);
      } else {
        showToast(`Saved "${product.name}" to wishlist`);
        return [...prev, product.id];
      }
    });
  };

  const totalCartItems = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );
  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );

  const filteredTrending = useMemo(() => {
    if (selectedCategory === 'All') return TRENDING_PRODUCTS;
    return TRENDING_PRODUCTS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return ALL_PRODUCTS.slice(0, 4);
    return ALL_PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const wishlistProducts = useMemo(
    () => ALL_PRODUCTS.filter((p) => wishlist.includes(p.id)),
    [wishlist]
  );

  const scrollToSection = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCategorySelect = (catName) => {
    navigate(`/products?sub=${encodeURIComponent(catName)}`);
  };

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim() || !newsletterEmail.includes('@')) {
      setNewsletterStatus({ type: 'error', text: 'Please enter a valid email address.' });
      return;
    }
    setNewsletterStatus({
      type: 'success',
      text: 'Welcome to the Inner Circle. Check your inbox for 15% off your first order.'
    });
    setNewsletterEmail('');
  };

  const openQuickView = (product) => {
    navigate(`/product/${product.slug}`);
  };

  return (
    <div
      className="min-h-screen bg-[#F8F5F0] text-[#2B1B14] selection:bg-[#5A3828] selection:text-white overflow-x-hidden"
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      <SEO
        title="ShopEase India — Smart Shopping. Better Living."
        description="Discover the latest collection of everyday essentials, oversized hoodies, and modern streetwear at ShopEase."
        canonicalPath="/"
        jsonLd={[organizationSchema(), websiteSchema()]}
      />

      <style>{`
        .font-editorial {
          font-family: 'Cormorant Garamond', Georgia, serif;
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(22px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slowZoom {
          from { transform: scale(1.03); }
          to { transform: scale(1); }
        }
        .animate-fade-up {
          animation: fadeUp 0.85s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .animate-fade-up-delay-1 {
          opacity: 0;
          animation: fadeUp 0.85s cubic-bezier(0.22, 1, 0.36, 1) 0.15s forwards;
        }
        .animate-fade-up-delay-2 {
          opacity: 0;
          animation: fadeUp 0.85s cubic-bezier(0.22, 1, 0.36, 1) 0.3s forwards;
        }
        .animate-hero-model {
          animation: slowZoom 1.2s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
      `}</style>

      {/* 2. MAIN HERO SECTION */}
      <section
        id="hero"
        className="relative w-full min-h-[92vh] lg:min-h-[96vh] bg-[#5A3828] overflow-hidden flex items-center pt-24 pb-12 lg:py-0"
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 68% 45%, rgba(232, 220, 203, 0.16) 0%, rgba(90, 56, 40, 0.4) 48%, rgba(45, 25, 16, 0.65) 100%)'
          }}
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden z-[1]"
        >
          <span
            className="font-editorial font-bold uppercase text-white tracking-[0.16em] whitespace-nowrap leading-none"
            style={{
              fontSize: 'clamp(5.2rem, 17.5vw, 18.5rem)',
              opacity: 0.16
            }}
          >
            FASHION
          </span>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          <div className="lg:col-span-6 text-left space-y-6 sm:space-y-7 pt-4 lg:pt-8">
            <div className="inline-flex items-center gap-3 animate-fade-up">
              <span className="w-8 h-[1px] bg-[#E8DCCB]" />
              <span className="text-xs sm:text-sm uppercase tracking-[0.3em] text-[#E8DCCB] font-semibold">
                NEW SEASON COLLECTION
              </span>
            </div>

            <h1 className="font-editorial text-5xl sm:text-6xl lg:text-7xl xl:text-[5.25rem] font-semibold text-white leading-[1.04] tracking-tight animate-fade-up-delay-1">
              “Style That Speaks.”
            </h1>

            <p className="text-base sm:text-lg text-[#E8DCCB]/95 max-w-lg leading-relaxed font-light animate-fade-up-delay-2">
              Discover the latest collection of everyday essentials, oversized hoodies, and modern
              streetwear.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2 animate-fade-up-delay-2">
              <button
                onClick={() => navigate('/products')}
                className="px-8 py-4 bg-[#E8DCCB] hover:bg-white text-[#5A3828] text-xs sm:text-sm uppercase tracking-[0.22em] font-semibold rounded-sm transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5 flex items-center gap-2.5"
              >
                Start Shopping
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="pt-6 border-t border-white/15 grid grid-cols-3 gap-4 max-w-md text-[#E8DCCB]">
              <div>
                <p className="font-editorial text-2xl text-white font-semibold">480 GSM</p>
                <p className="text-[11px] uppercase tracking-[0.15em] opacity-80">Organic Fleece</p>
              </div>
              <div>
                <p className="font-editorial text-2xl text-white font-semibold">AW ’26</p>
                <p className="text-[11px] uppercase tracking-[0.15em] opacity-80">Capsule Drop</p>
              </div>
              <div>
                <p className="font-editorial text-2xl text-white font-semibold">Free</p>
                <p className="text-[11px] uppercase tracking-[0.15em] opacity-80">Express Delivery</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 relative flex justify-center lg:justify-end items-end">
            <div className="absolute -inset-4 bg-gradient-to-t from-[#5A3828] via-transparent to-transparent z-20 pointer-events-none lg:hidden" />

            <div className="relative w-full max-w-[440px] sm:max-w-[490px] lg:max-w-[530px] aspect-[3/4] rounded-t-[14rem] sm:rounded-t-[16rem] overflow-hidden shadow-[0_30px_80px_rgba(20,10,5,0.55)] border border-[#E8DCCB]/25 bg-[#492C1F] animate-hero-model">
              <img
                src={HERO_MODEL_IMAGE}
                alt="Female fashion model wearing stylish casual streetwear in editorial campaign"
                className="w-full h-full object-cover object-top"
              />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(90,56,40,0.06) 0%, rgba(90,56,40,0.0) 65%, rgba(58,34,23,0.55) 100%)'
                }}
              />

              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between bg-[#5A3828]/85 backdrop-blur-md border border-[#E8DCCB]/25 px-4 py-3 rounded-sm text-white">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#E8DCCB]">
                    Campaign Look 01
                  </p>
                  <p className="font-editorial text-lg font-medium">
                    Studio Oversized Street Edit
                  </p>
                </div>
                <button
                  onClick={() => navigate('/products')}
                  className="text-xs uppercase tracking-[0.18em] text-[#E8DCCB] hover:text-white underline underline-offset-4"
                >
                  Shop Look
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OVERLAYS */}
      {searchOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-start justify-center pt-20 px-4">
          <div className="bg-[#F8F5F0] w-full max-w-2xl rounded-sm shadow-2xl border border-[#5A3828]/20 overflow-hidden">
            <div className="p-5 border-b border-[#5A3828]/15 flex items-center gap-3">
              <Search className="w-5 h-5 text-[#5A3828]" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search hoodies, poplin shirts, raw denim..."
                className="flex-1 bg-transparent text-[#2B1B14] placeholder-[#5A3828]/50 text-base focus:outline-none"
              />
              <button
                onClick={() => setSearchOpen(false)}
                className="p-1.5 text-[#5A3828] hover:bg-[#E8DCCB] rounded-full"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 max-h-[65vh] overflow-y-auto space-y-3">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#5A3828]/70 font-semibold">
                {searchQuery ? `Matching Results (${searchResults.length})` : 'Popular Searches'}
              </p>
              {searchResults.length === 0 ? (
                <p className="py-8 text-center text-sm text-[#5A3828]/70">
                  No pieces matched “{searchQuery}”. Try searching for Hoodies, Shirts, or Jeans.
                </p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {searchResults.map((item) => (
                    <div
                      key={item.id}
                      onClick={() => {
                        setSearchOpen(false);
                        openQuickView(item);
                      }}
                      className="flex items-center gap-3.5 p-2.5 bg-white hover:bg-[#E8DCCB]/50 rounded-sm border border-[#5A3828]/10 cursor-pointer transition-colors"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-14 h-16 object-cover rounded-sm shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="text-[10px] uppercase tracking-[0.16em] text-[#5A3828]/70">
                          {item.category}
                        </p>
                        <p className="font-editorial text-lg font-semibold text-[#2B1B14] truncate">
                          {item.name}
                        </p>
                        <p className="text-xs font-semibold text-[#5A3828]">
                          {formatINR(item.price)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {wishlistOpen && (
        <div className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex justify-end">
          <div className="w-full max-w-md bg-[#F8F5F0] h-full shadow-2xl flex flex-col justify-between">
            <div className="p-6 bg-[#5A3828] text-white flex items-center justify-between">
              <div>
                <h3 className="font-editorial text-2xl font-semibold">Saved Wishlist</h3>
                <p className="text-xs text-[#E8DCCB]">{wishlistProducts.length} saved pieces</p>
              </div>
              <button
                onClick={() => setWishlistOpen(false)}
                className="p-2 hover:bg-white/10 rounded-full"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {wishlistProducts.length === 0 ? (
                <div className="text-center py-16 space-y-3">
                  <Heart className="w-10 h-10 text-[#5A3828]/40 mx-auto" />
                  <p className="font-editorial text-2xl text-[#2B1B14]">Your wishlist is empty</p>
                  <p className="text-xs text-[#5A3828]/75">
                    Tap the heart icon on any piece to curate your personal edit.
                  </p>
                </div>
              ) : (
                wishlistProducts.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-4 p-3 bg-white rounded-sm border border-[#5A3828]/10"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-24 object-cover rounded-sm shrink-0"
                    />
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="font-editorial text-lg font-semibold text-[#2B1B14] leading-tight">
                            {item.name}
                          </h4>
                          <button
                            onClick={() => toggleWishlist(item)}
                            className="text-[#5A3828]/60 hover:text-[#5A3828]"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-sm font-semibold text-[#5A3828] mt-1">
                          {formatINR(item.price)}
                        </p>
                      </div>
                      <button
                        onClick={() => {
                          handleAddToCart(item);
                          setWishlistOpen(false);
                          setCartOpen(true);
                        }}
                        className="self-start text-xs uppercase tracking-[0.16em] font-semibold text-[#5A3828] underline underline-offset-4 hover:text-[#2B1B14]"
                      >
                        Move to Bag
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {cartOpen && (
        <div className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex justify-end">
          <div className="w-full max-w-md bg-[#F8F5F0] h-full shadow-2xl flex flex-col justify-between">
            <div className="p-6 bg-[#5A3828] text-white flex items-center justify-between">
              <div>
                <h3 className="font-editorial text-2xl font-semibold">Shopping Bag</h3>
                <p className="text-xs text-[#E8DCCB]">{totalCartItems} items in your bag</p>
              </div>
              <button
                onClick={() => {
                  setCartOpen(false);
                  setCheckoutSuccess(false);
                }}
                className="p-2 hover:bg-white/10 rounded-full"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {checkoutSuccess ? (
                <div className="py-16 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-[#5A3828] text-white flex items-center justify-center mx-auto">
                    <Check className="w-7 h-7" />
                  </div>
                  <h4 className="font-editorial text-3xl font-semibold text-[#2B1B14]">
                    Order Confirmed
                  </h4>
                  <p className="text-sm text-[#5A3828]/85 max-w-xs mx-auto">
                    Thank you for shopping with ShopEase. Your pieces are being prepared for
                    complimentary express dispatch.
                  </p>
                </div>
              ) : cart.length === 0 ? (
                <div className="text-center py-16 space-y-3">
                  <ShoppingBag className="w-10 h-10 text-[#5A3828]/40 mx-auto" />
                  <p className="font-editorial text-2xl text-[#2B1B14]">Your bag is empty</p>
                  <p className="text-xs text-[#5A3828]/75">
                    Explore our new season collection to add pieces to your bag.
                  </p>
                </div>
              ) : (
                cart.map((item) => (
                  <div
                    key={`${item.id}-${item.selectedSize}`}
                    className="flex gap-4 p-3.5 bg-white rounded-sm border border-[#5A3828]/10"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-24 object-cover rounded-sm shrink-0"
                    />
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="font-editorial text-lg font-semibold text-[#2B1B14] leading-tight">
                            {item.name}
                          </h4>
                          <button
                            onClick={() => removeCartItem(item.id, item.selectedSize)}
                            aria-label="Remove item"
                            className="text-[#5A3828]/50 hover:text-[#5A3828]"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-xs text-[#5A3828]/75 mt-0.5">
                          Size: <span className="font-semibold">{item.selectedSize}</span>
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-2">
                        <div className="inline-flex items-center border border-[#5A3828]/25 rounded-sm bg-[#F8F5F0]">
                          <button
                            onClick={() => updateCartQuantity(item.id, item.selectedSize, -1)}
                            className="p-1.5 text-[#5A3828] hover:bg-[#E8DCCB]"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-3 text-xs font-semibold">{item.quantity}</span>
                          <button
                            onClick={() => updateCartQuantity(item.id, item.selectedSize, 1)}
                            className="p-1.5 text-[#5A3828] hover:bg-[#E8DCCB]"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <span className="text-sm font-semibold text-[#2B1B14]">
                          {formatINR(item.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && !checkoutSuccess && (
              <div className="p-6 bg-[#E8DCCB]/60 border-t border-[#5A3828]/15 space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#5A3828]">Complimentary Express Shipping</span>
                  <span className="font-semibold text-[#5A3828]">FREE</span>
                </div>
                <div className="flex items-center justify-between text-base font-semibold text-[#2B1B14]">
                  <span>Estimated Total</span>
                  <span className="text-xl">{formatINR(cartSubtotal)}</span>
                </div>
                <button
                  onClick={() => {
                    setCheckoutSuccess(true);
                    setCart([]);
                  }}
                  className="w-full py-4 bg-[#5A3828] hover:bg-[#43281C] text-white text-xs uppercase tracking-[0.22em] font-semibold rounded-sm transition-colors"
                >
                  Proceed to Checkout
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {quickViewProduct && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#F8F5F0] max-w-3xl w-full rounded-sm overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-2 relative">
            <button
              onClick={() => setQuickViewProduct(null)}
              aria-label="Close modal"
              className="absolute top-3.5 right-3.5 z-10 w-9 h-9 rounded-full bg-white/90 text-[#5A3828] hover:bg-[#5A3828] hover:text-white flex items-center justify-center shadow"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="aspect-[4/5] bg-[#E8DCCB]">
              <img
                src={quickViewProduct.image}
                alt={quickViewProduct.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-7 sm:p-8 flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <span className="text-xs uppercase tracking-[0.22em] text-[#5A3828] font-semibold">
                  {quickViewProduct.category}
                </span>
                <h3 className="font-editorial text-3xl font-semibold text-[#2B1B14] leading-tight">
                  {quickViewProduct.name}
                </h3>
                <p className="text-xl font-semibold text-[#5A3828]">
                  {formatINR(quickViewProduct.price)}
                </p>
                <p className="text-sm text-[#5A3828]/85 leading-relaxed pt-1">
                  {quickViewProduct.description}
                </p>
              </div>

              <div className="space-y-4 pt-3 border-t border-[#5A3828]/15">
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-[#5A3828] font-semibold mb-2">
                    Select Size
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {quickViewProduct.sizes.map((sz) => (
                      <button
                        key={sz}
                        onClick={() => setQuickViewSize(sz)}
                        className={`min-w-[40px] h-9 px-3 text-xs font-semibold rounded-sm border transition-colors ${
                          quickViewSize === sz
                            ? 'bg-[#5A3828] text-white border-[#5A3828]'
                            : 'bg-white text-[#5A3828] border-[#5A3828]/25 hover:border-[#5A3828]'
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => {
                    handleAddToCart(quickViewProduct, quickViewSize);
                    setQuickViewProduct(null);
                  }}
                  className="w-full py-4 bg-[#5A3828] hover:bg-[#43281C] text-white text-xs uppercase tracking-[0.22em] font-semibold rounded-sm transition-colors flex items-center justify-center gap-2"
                >
                  <ShoppingBag className="w-4 h-4" />
                  Add to Bag — {formatINR(quickViewProduct.price)}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#5A3828] text-white px-5 py-3.5 rounded-sm shadow-2xl border border-[#E8DCCB]/30 flex items-center gap-3 text-xs sm:text-sm animate-fade-up">
          <span className="w-5 h-5 rounded-full bg-[#E8DCCB] text-[#5A3828] flex items-center justify-center shrink-0">
            <Check className="w-3.5 h-3.5" />
          </span>
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
