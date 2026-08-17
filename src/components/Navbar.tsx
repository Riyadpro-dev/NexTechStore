import React, { useState, useRef, useEffect } from 'react';
import { useStore } from '../context/StoreContext';
import { 
  Search, 
  ShoppingCart, 
  Heart, 
  Scale, 
  Sparkles, 
  Package, 
  Globe, 
  X,
  Menu,
  ChevronDown
} from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { ProductCategory } from '../types';

export const Navbar: React.FC = () => {
  const {
    products,
    cartCount,
    setIsCartOpen,
    wishlist,
    setIsWishlistOpen,
    compareList,
    setIsCompareOpen,
    setIsOrdersOpen,
    setIsAdvisorOpen,
    setQuickViewProduct,
    currency,
    setCurrency,
    formatPrice,
    filters,
    setFilters,
    cartSubtotal,
  } = useStore();

  const [searchFocused, setSearchFocused] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  // Close search dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const searchResults = filters.searchQuery.trim()
    ? products
        .filter(
          p =>
            p.name.toLowerCase().includes(filters.searchQuery.toLowerCase()) ||
            p.brand.toLowerCase().includes(filters.searchQuery.toLowerCase()) ||
            p.category.toLowerCase().includes(filters.searchQuery.toLowerCase())
        )
        .slice(0, 5)
    : [];

  const handleCategorySelect = (catId: ProductCategory) => {
    setFilters(prev => ({ ...prev, category: catId }));
    setMobileMenuOpen(false);
  };

  return (
    <header id="main-navbar" className="sticky top-0 z-40 bg-slate-950/90 backdrop-blur-xl border-b border-slate-800/80">
      {/* Top utility ticker */}
      <div className="bg-gradient-to-r from-cyan-950 via-slate-900 to-indigo-950 text-xs py-1.5 px-4 text-slate-300 border-b border-cyan-900/30">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 overflow-hidden text-ellipsis whitespace-nowrap">
            <span className="inline-flex items-center gap-1 bg-cyan-500/20 text-cyan-400 font-semibold px-2 py-0.5 rounded-full text-[10px] uppercase tracking-wider border border-cyan-500/30">
              Flash Deal
            </span>
            <span className="hidden sm:inline">Use code <strong className="text-cyan-300">TECH2026</strong> for 15% OFF + Free Express Shipping!</span>
            <span className="sm:hidden text-cyan-200">Code <strong>TECH2026</strong>: 15% OFF</span>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            {/* Currency selector */}
            <div className="flex items-center gap-1 bg-slate-800/80 px-2 py-0.5 rounded-lg border border-slate-700">
              <Globe className="w-3 h-3 text-cyan-400" />
              <button
                id="currency-toggle-btn"
                onClick={() => setCurrency(currency === 'BDT' ? 'USD' : 'BDT')}
                className="text-xs font-semibold text-white hover:text-cyan-400 transition-colors flex items-center gap-1"
                title="Switch Currency (BDT ৳ / USD $)"
              >
                <span>{currency === 'BDT' ? 'BDT (৳)' : 'USD ($)'}</span>
                <span className="text-[10px] text-slate-400">⇄</span>
              </button>
            </div>

            {/* Track orders */}
            <button
              id="nav-orders-btn"
              onClick={() => setIsOrdersOpen(true)}
              className="flex items-center gap-1 text-slate-300 hover:text-white transition-colors"
            >
              <Package className="w-3.5 h-3.5 text-cyan-400" />
              <span className="hidden md:inline">Track Orders</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 gap-4">
          
          {/* Logo */}
          <div className="flex items-center gap-3">
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition"
              aria-label="Toggle navigation"
            >
              <Menu className="w-5 h-5" />
            </button>

            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setFilters(prev => ({ ...prev, category: 'all', searchQuery: '' }));
              }}
              id="brand-logo"
              className="flex items-center gap-2.5 group"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 via-indigo-500 to-purple-600 p-0.5 shadow-lg shadow-cyan-500/20 group-hover:shadow-cyan-500/40 transition-all duration-300">
                <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                  <span className="font-display font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-300 text-xl tracking-tighter">
                    NX
                  </span>
                </div>
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5">
                  <span className="font-display font-bold text-xl tracking-tight text-white group-hover:text-cyan-400 transition-colors">
                    NexTech
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-cyan-950 text-cyan-400 border border-cyan-800 px-1.5 py-0.2 rounded">
                    STORE
                  </span>
                </div>
                <span className="text-[10px] text-slate-400 hidden sm:block tracking-wide">
                  Flagship Electronics & Gadgets
                </span>
              </div>
            </a>
          </div>

          {/* Search bar */}
          <div ref={searchRef} className="flex-1 max-w-xl relative hidden md:block">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="header-search-input"
                type="text"
                value={filters.searchQuery}
                onChange={(e) => setFilters(prev => ({ ...prev, searchQuery: e.target.value }))}
                onFocus={() => setSearchFocused(true)}
                placeholder="Search MacBook, S25 Ultra, RTX 5090, Sony ANC, specs..."
                className="w-full bg-slate-900/90 border border-slate-800 focus:border-cyan-500/60 rounded-xl pl-10 pr-9 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 transition-all shadow-inner"
              />
              {filters.searchQuery && (
                <button
                  id="clear-search-btn"
                  onClick={() => setFilters(prev => ({ ...prev, searchQuery: '' }))}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Instant Search Dropdown */}
            {searchFocused && filters.searchQuery.trim() && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-slate-900 border border-slate-700/80 rounded-xl shadow-2xl p-2 z-50 overflow-hidden backdrop-blur-xl">
                {searchResults.length > 0 ? (
                  <div className="flex flex-col gap-1">
                    <div className="px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400 border-b border-slate-800">
                      Found {searchResults.length} Products
                    </div>
                    {searchResults.map(prod => (
                      <div
                        key={prod.id}
                        onClick={() => {
                          setQuickViewProduct(prod);
                          setSearchFocused(false);
                        }}
                        className="flex items-center justify-between p-2 rounded-lg hover:bg-slate-800 cursor-pointer transition"
                      >
                        <div className="flex items-center gap-3">
                          <img
                            src={prod.image}
                            alt={prod.name}
                            className="w-10 h-10 object-cover rounded-lg bg-slate-950 border border-slate-800 shrink-0"
                            referrerPolicy="no-referrer"
                          />
                          <div>
                            <p className="text-sm font-semibold text-white leading-tight">{prod.name}</p>
                            <p className="text-xs text-slate-400">{prod.brand} • {prod.specs[0]?.value}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className="text-sm font-bold text-cyan-400">{formatPrice(prod.price)}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-4 text-center text-sm text-slate-400">
                    No matching devices found for "{filters.searchQuery}"
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Tech Advisor button */}
            <button
              id="advisor-open-btn"
              onClick={() => setIsAdvisorOpen(true)}
              className="flex items-center gap-1.5 bg-gradient-to-r from-indigo-600/30 to-purple-600/30 hover:from-indigo-600/50 hover:to-purple-600/50 text-indigo-200 hover:text-white px-3 py-2 rounded-xl text-xs font-semibold border border-indigo-500/40 hover:border-indigo-400 transition shadow-sm"
              title="Interactive Smart Tech Advisor"
            >
              <Sparkles className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
              <span className="hidden sm:inline">NexBot Advisor</span>
            </button>

            {/* Compare tray button */}
            <button
              id="compare-tray-btn"
              onClick={() => setIsCompareOpen(true)}
              className="relative p-2.5 text-slate-300 hover:text-white rounded-xl hover:bg-slate-800/80 transition"
              title="Compare specs"
            >
              <Scale className="w-5 h-5" />
              {compareList.length > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-indigo-500 text-white text-[11px] font-bold rounded-full flex items-center justify-center shadow-lg animate-bounce">
                  {compareList.length}
                </span>
              )}
            </button>

            {/* Wishlist button */}
            <button
              id="wishlist-tray-btn"
              onClick={() => setIsWishlistOpen(true)}
              className="relative p-2.5 text-slate-300 hover:text-white rounded-xl hover:bg-slate-800/80 transition"
              title="Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-rose-500 text-white text-[11px] font-bold rounded-full flex items-center justify-center shadow-lg">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Shopping cart button */}
            <button
              id="cart-drawer-toggle-btn"
              onClick={() => setIsCartOpen(true)}
              className="relative flex items-center gap-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold px-3.5 py-2 rounded-xl transition shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40"
            >
              <ShoppingCart className="w-5 h-5 text-slate-950" />
              <span className="text-xs hidden md:inline">{formatPrice(cartSubtotal)}</span>
              {cartCount > 0 && (
                <span className="w-5 h-5 bg-slate-950 text-cyan-400 text-[11px] font-extrabold rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>

        </div>

        {/* Mobile Search */}
        <div className="pb-3 md:hidden">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              id="mobile-search-input"
              type="text"
              value={filters.searchQuery}
              onChange={(e) => setFilters(prev => ({ ...prev, searchQuery: e.target.value }))}
              placeholder="Search flagship gadgets..."
              className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-8 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-cyan-500"
            />
            {filters.searchQuery && (
              <button
                onClick={() => setFilters(prev => ({ ...prev, searchQuery: '' }))}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Desktop Category Navigation Ribbon */}
        <nav className="hidden lg:flex items-center gap-1 py-2.5 border-t border-slate-900 overflow-x-auto no-scrollbar">
          {CATEGORIES.map(cat => {
            const isActive = filters.category === cat.id;
            return (
              <button
                key={cat.id}
                id={`cat-nav-${cat.id}`}
                onClick={() => handleCategorySelect(cat.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-cyan-500/15 text-cyan-400 border border-cyan-500/40 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <span>{cat.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-slate-900 border-b border-slate-800 p-4 animate-in slide-in-from-top">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Categories</p>
          <div className="grid grid-cols-2 gap-2 mb-4">
            {CATEGORIES.map(cat => (
              <button
                key={cat.id}
                onClick={() => handleCategorySelect(cat.id)}
                className={`p-2 rounded-lg text-xs font-medium text-left transition flex items-center justify-between ${
                  filters.category === cat.id
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                    : 'bg-slate-800/60 text-slate-300 hover:bg-slate-800'
                }`}
              >
                <span>{cat.label}</span>
                <ChevronDown className="w-3 h-3 -rotate-90 text-slate-500" />
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
