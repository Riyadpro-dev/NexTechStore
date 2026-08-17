import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, CartItem, FilterState, Order, Review, CurrencyCode, ToastMessage, ProductVariant } from '../types';
import { INITIAL_PRODUCTS, INITIAL_REVIEWS_RECORD } from '../data/products';
import { PROMO_CODES, USD_TO_BDT_RATE } from '../data/categories';

interface StoreContextType {
  products: Product[];
  reviews: Record<string, Review[]>;
  addReview: (productId: string, rating: number, comment: string, author: string) => void;
  currency: CurrencyCode;
  setCurrency: (c: CurrencyCode) => void;
  formatPrice: (usdAmount: number) => string;
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  lang: 'en' | 'bn';
  toggleLang: () => void;

  // Cart
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number, color?: ProductVariant, storage?: ProductVariant) => void;
  updateCartQuantity: (itemId: string, quantity: number) => void;
  removeFromCart: (itemId: string) => void;
  clearCart: () => void;
  cartCount: number;
  cartSubtotal: number;
  activePromo: string | null;
  applyPromo: (code: string) => { success: boolean; message: string };
  removePromo: () => void;
  discountAmount: number;
  shippingFee: number;
  taxAmount: number;
  cartTotal: number;

  // Wishlist
  wishlist: string[]; // product IDs
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;

  // Comparison
  compareList: string[]; // product IDs (max 4)
  toggleCompare: (productId: string) => void;
  isInCompare: (productId: string) => boolean;
  clearCompare: () => void;

  // Modals
  quickViewProduct: Product | null;
  setQuickViewProduct: (p: Product | null) => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isWishlistOpen: boolean;
  setIsWishlistOpen: (open: boolean) => void;
  isCompareOpen: boolean;
  setIsCompareOpen: (open: boolean) => void;
  isCheckoutOpen: boolean;
  setIsCheckoutOpen: (open: boolean) => void;
  isOrdersOpen: boolean;
  setIsOrdersOpen: (open: boolean) => void;
  isAdvisorOpen: boolean;
  setIsAdvisorOpen: (open: boolean) => void;

  // Filters
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  resetFilters: () => void;
  filteredProducts: Product[];

  // Orders
  orders: Order[];
  placeOrder: (customerData: Order['customer'], paymentMethod: Order['paymentMethod']) => Order;

  // Toasts
  toasts: ToastMessage[];
  addToast: (title: string, description?: string, type?: ToastMessage['type']) => void;
  removeToast: (id: string) => void;
}

const defaultFilters: FilterState = {
  category: 'all',
  brand: [],
  priceRange: [0, 4000],
  minRating: 0,
  inStockOnly: false,
  sortBy: 'featured',
  searchQuery: '',
};

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products] = useState<Product[]>(INITIAL_PRODUCTS);
  const [reviews, setReviews] = useState<Record<string, Review[]>>(() => {
    const saved = localStorage.getItem('nextech_reviews');
    return saved ? JSON.parse(saved) : INITIAL_REVIEWS_RECORD;
  });
  
  const [currency, setCurrency] = useState<CurrencyCode>(() => {
    return (localStorage.getItem('nextech_currency') as CurrencyCode) || 'BDT';
  });

  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [lang, setLang] = useState<'en' | 'bn'>('en');

  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('nextech_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    const saved = localStorage.getItem('nextech_wishlist');
    return saved ? JSON.parse(saved) : [];
  });

  const [compareList, setCompareList] = useState<string[]>(() => {
    const saved = localStorage.getItem('nextech_compare');
    return saved ? JSON.parse(saved) : [];
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('nextech_orders');
    return saved ? JSON.parse(saved) : [];
  });

  const [appliedPromoCode, setAppliedPromoCode] = useState<string | null>(null);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isOrdersOpen, setIsOrdersOpen] = useState(false);
  const [isAdvisorOpen, setIsAdvisorOpen] = useState(false);

  const [filters, setFilters] = useState<FilterState>(defaultFilters);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Local storage syncing
  useEffect(() => {
    localStorage.setItem('nextech_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('nextech_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('nextech_compare', JSON.stringify(compareList));
  }, [compareList]);

  useEffect(() => {
    localStorage.setItem('nextech_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('nextech_reviews', JSON.stringify(reviews));
  }, [reviews]);

  useEffect(() => {
    localStorage.setItem('nextech_currency', currency);
  }, [currency]);

  const addToast = (title: string, description?: string, type: ToastMessage['type'] = 'success') => {
    const id = Date.now().toString() + Math.random().toString(36).substring(2, 5);
    setToasts(prev => [...prev, { id, title, description, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  const toggleLang = () => {
    setLang(prev => (prev === 'en' ? 'bn' : 'en'));
  };

  const formatPrice = (usdAmount: number): string => {
    if (currency === 'BDT') {
      const bdtAmount = Math.round(usdAmount * USD_TO_BDT_RATE);
      return `৳${bdtAmount.toLocaleString('en-US')}`;
    }
    return `$${usdAmount.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;
  };

  const addToCart = (
    product: Product,
    quantity = 1,
    color?: ProductVariant,
    storage?: ProductVariant
  ) => {
    const colorId = color?.id || 'default';
    const storageId = storage?.id || 'default';
    const cartItemId = `${product.id}-${colorId}-${storageId}`;

    const priceModifier = (storage?.priceModifier || 0) + (color?.priceModifier || 0);
    const unitPrice = product.price + priceModifier;

    setCart(prev => {
      const existing = prev.find(item => item.id === cartItemId);
      if (existing) {
        return prev.map(item =>
          item.id === cartItemId ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [
        ...prev,
        {
          id: cartItemId,
          productId: product.id,
          product,
          quantity,
          selectedColor: color,
          selectedStorage: storage,
          unitPrice,
        },
      ];
    });

    addToast(
      'Added to Cart',
      `${product.name} ${storage ? `(${storage.name})` : ''} added to your bag.`,
      'success'
    );
  };

  const updateCartQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    setCart(prev =>
      prev.map(item => (item.id === itemId ? { ...item, quantity } : item))
    );
  };

  const removeFromCart = (itemId: string) => {
    setCart(prev => prev.filter(item => item.id !== itemId));
    addToast('Item removed', 'Item was removed from your cart', 'info');
  };

  const clearCart = () => {
    setCart([]);
    setAppliedPromoCode(null);
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);

  // Promo code calculations
  const promo = PROMO_CODES.find(p => p.code.toUpperCase() === appliedPromoCode?.toUpperCase());
  let discountAmount = 0;
  let isFreeShipping = false;

  if (promo) {
    if (promo.minOrderUsd && cartSubtotal < promo.minOrderUsd) {
      // not eligible
    } else {
      if (promo.discountPercent) {
        discountAmount = (cartSubtotal * promo.discountPercent) / 100;
      } else if (promo.discountFixedUsd) {
        discountAmount = Math.min(promo.discountFixedUsd, cartSubtotal);
      }
      if (promo.freeShipping) {
        isFreeShipping = true;
      }
    }
  }

  const shippingFee = cartSubtotal === 0 || isFreeShipping ? 0 : cartSubtotal > 500 ? 0 : 25;
  const taxAmount = Math.round((cartSubtotal - discountAmount) * 0.05 * 100) / 100;
  const cartTotal = Math.max(0, cartSubtotal - discountAmount + shippingFee + taxAmount);

  const applyPromo = (code: string) => {
    const cleanCode = code.trim().toUpperCase();
    const match = PROMO_CODES.find(p => p.code.toUpperCase() === cleanCode);
    if (!match) {
      return { success: false, message: 'Invalid promo code. Try TECH2026 or FREESHIP.' };
    }
    if (match.minOrderUsd && cartSubtotal < match.minOrderUsd) {
      return {
        success: false,
        message: `Minimum order of $${match.minOrderUsd} / ৳${Math.round(match.minOrderUsd * USD_TO_BDT_RATE).toLocaleString()} required.`,
      };
    }
    setAppliedPromoCode(match.code);
    addToast('Coupon Applied!', match.description, 'success');
    return { success: true, message: match.description };
  };

  const removePromo = () => {
    setAppliedPromoCode(null);
    addToast('Coupon removed', undefined, 'info');
  };

  const toggleWishlist = (productId: string) => {
    const exists = wishlist.includes(productId);
    const prod = products.find(p => p.id === productId);
    if (exists) {
      setWishlist(prev => prev.filter(id => id !== productId));
      addToast('Removed from Wishlist', prod?.name, 'info');
    } else {
      setWishlist(prev => [...prev, productId]);
      addToast('Added to Wishlist', prod?.name, 'success');
    }
  };

  const isInWishlist = (productId: string) => wishlist.includes(productId);

  const toggleCompare = (productId: string) => {
    const exists = compareList.includes(productId);
    const prod = products.find(p => p.id === productId);
    if (exists) {
      setCompareList(prev => prev.filter(id => id !== productId));
      addToast('Removed from Comparison', prod?.name, 'info');
    } else {
      if (compareList.length >= 4) {
        addToast('Comparison Limit Reached', 'You can compare up to 4 devices at once.', 'warning');
        return;
      }
      setCompareList(prev => [...prev, productId]);
      addToast('Added to Comparison', `Comparing ${prod?.name}`, 'success');
    }
  };

  const isInCompare = (productId: string) => compareList.includes(productId);
  const clearCompare = () => setCompareList([]);

  const addReview = (productId: string, rating: number, comment: string, author: string) => {
    const newRev: Review = {
      id: 'rev-' + Date.now(),
      author: author || 'Tech Enthusiast',
      rating,
      comment,
      date: new Date().toISOString().split('T')[0],
      verified: true,
    };
    setReviews(prev => ({
      ...prev,
      [productId]: [newRev, ...(prev[productId] || [])],
    }));
    addToast('Review Submitted', 'Thank you for your feedback!', 'success');
  };

  const placeOrder = (
    customerData: Order['customer'],
    paymentMethod: Order['paymentMethod']
  ): Order => {
    const orderItems: Order['items'] = cart.map(item => ({
      productId: item.productId,
      name: item.product.name,
      quantity: item.quantity,
      price: item.unitPrice,
      variantInfo: [
        item.selectedColor ? item.selectedColor.name : null,
        item.selectedStorage ? item.selectedStorage.name : null,
      ]
        .filter(Boolean)
        .join(' • '),
      image: item.product.image,
    }));

    const randomTrack = 'NXT-' + Math.floor(100000 + Math.random() * 900000);
    const deliveryDate = new Date();
    deliveryDate.setDate(deliveryDate.getDate() + 3);

    const newOrder: Order = {
      id: 'ORD-' + Math.floor(10000 + Math.random() * 90000),
      createdAt: new Date().toISOString(),
      items: orderItems,
      subtotal: cartSubtotal,
      discount: discountAmount,
      shipping: shippingFee,
      tax: taxAmount,
      total: cartTotal,
      currency,
      customer: customerData,
      paymentMethod,
      status: 'confirmed',
      trackingNumber: randomTrack,
      estimatedDelivery: deliveryDate.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };

    setOrders(prev => [newOrder, ...prev]);
    clearCart();
    return newOrder;
  };

  const resetFilters = () => setFilters(defaultFilters);

  // Filter products
  const filteredProducts = products.filter(p => {
    // category
    if (filters.category !== 'all' && p.category !== filters.category) {
      return false;
    }
    // brand
    if (filters.brand.length > 0 && !filters.brand.includes(p.brand)) {
      return false;
    }
    // price
    if (p.price < filters.priceRange[0] || p.price > filters.priceRange[1]) {
      return false;
    }
    // rating
    if (filters.minRating > 0 && p.rating < filters.minRating) {
      return false;
    }
    // stock
    if (filters.inStockOnly && !p.inStock) {
      return false;
    }
    // search query
    if (filters.searchQuery.trim()) {
      const q = filters.searchQuery.toLowerCase();
      const matchName = p.name.toLowerCase().includes(q);
      const matchBrand = p.brand.toLowerCase().includes(q);
      const matchCategory = p.category.toLowerCase().includes(q);
      const matchTag = p.shortTagline.toLowerCase().includes(q);
      const matchSpecs = p.specs.some(s => s.value.toLowerCase().includes(q));
      if (!matchName && !matchBrand && !matchCategory && !matchTag && !matchSpecs) {
        return false;
      }
    }
    return true;
  }).sort((a, b) => {
    if (filters.sortBy === 'price-asc') return a.price - b.price;
    if (filters.sortBy === 'price-desc') return b.price - a.price;
    if (filters.sortBy === 'rating') return b.rating - a.rating;
    if (filters.sortBy === 'newest') return b.releaseYear - a.releaseYear;
    // default featured
    if (a.isFeatured && !b.isFeatured) return -1;
    if (!a.isFeatured && b.isFeatured) return 1;
    return 0;
  });

  return (
    <StoreContext.Provider
      value={{
        products,
        reviews,
        addReview,
        currency,
        setCurrency,
        formatPrice,
        theme,
        toggleTheme,
        lang,
        toggleLang,
        cart,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        cartCount,
        cartSubtotal,
        activePromo: appliedPromoCode,
        applyPromo,
        removePromo,
        discountAmount,
        shippingFee,
        taxAmount,
        cartTotal,
        wishlist,
        toggleWishlist,
        isInWishlist,
        compareList,
        toggleCompare,
        isInCompare,
        clearCompare,
        quickViewProduct,
        setQuickViewProduct,
        isCartOpen,
        setIsCartOpen,
        isWishlistOpen,
        setIsWishlistOpen,
        isCompareOpen,
        setIsCompareOpen,
        isCheckoutOpen,
        setIsCheckoutOpen,
        isOrdersOpen,
        setIsOrdersOpen,
        isAdvisorOpen,
        setIsAdvisorOpen,
        filters,
        setFilters,
        resetFilters,
        filteredProducts,
        orders,
        placeOrder,
        toasts,
        addToast,
        removeToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};
