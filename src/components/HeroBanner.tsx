import React, { useState, useEffect } from 'react';
import { useStore } from '../context/StoreContext';
import { 
  ShieldCheck, 
  Truck, 
  RotateCcw, 
  Headphones, 
  Flame, 
  ChevronRight, 
  Sparkles,
  Zap,
  Star,
  Clock
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const HeroBanner: React.FC = () => {
  const { products, formatPrice, addToCart, setQuickViewProduct, setFilters } = useStore();

  // Featured spotlight items (MacBook M4, S25 Ultra, RTX 5090, Sony WH1000XM5)
  const spotlightIds = ['prod-mbp-m4', 'prod-s25-ultra', 'prod-rtx-5090', 'prod-sony-wh1000xm5'];
  const spotlightProducts = products.filter(p => spotlightIds.includes(p.id));
  const [activeIndex, setActiveIndex] = useState(0);

  // Flash sale countdown timer (hours, mins, secs)
  const [timeLeft, setTimeLeft] = useState({
    hours: 14,
    minutes: 42,
    seconds: 19,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 24, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const currentSpotlight = spotlightProducts[activeIndex] || spotlightProducts[0];

  return (
    <div id="hero-showcase-section" className="relative overflow-hidden pt-6 pb-8 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 border-b border-slate-800">
      
      {/* Background ambient decorative glows */}
      <div className="absolute top-10 left-1/4 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Copy & Value Proposition */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-950/80 border border-cyan-700/50 text-cyan-300 text-xs font-semibold backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-spin" style={{ animationDuration: '4s' }} />
              <span>Next-Generation Hardware 2026</span>
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
              <span className="text-cyan-200">Official Warranty Guaranteed</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-black tracking-tight text-white leading-none">
              Supercharge <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-indigo-400">
                Your Digital Reality.
              </span>
            </h1>

            <p className="text-slate-300 text-base sm:text-lg max-w-xl leading-relaxed">
              Explore pure performance. Flagship M4 laptops, titanium 200MP AI smartphones, Blackwell GPUs, and audiophile spatial acoustics with same-day dispatch.
            </p>

            {/* Flash Sale Pill */}
            <div className="flex flex-wrap items-center gap-3 p-3 bg-slate-900/90 border border-slate-800 rounded-2xl max-w-lg">
              <div className="flex items-center gap-1.5 text-amber-400 font-bold text-xs uppercase tracking-wider bg-amber-950/50 px-2.5 py-1.5 rounded-xl border border-amber-800/40">
                <Clock className="w-4 h-4" />
                <span>Flash Ends In:</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-white">
                <span className="bg-slate-950 px-2 py-1 rounded-lg border border-slate-800 text-cyan-400">
                  {String(timeLeft.hours).padStart(2, '0')}h
                </span>
                <span className="text-slate-600">:</span>
                <span className="bg-slate-950 px-2 py-1 rounded-lg border border-slate-800 text-cyan-400">
                  {String(timeLeft.minutes).padStart(2, '0')}m
                </span>
                <span className="text-slate-600">:</span>
                <span className="bg-slate-950 px-2 py-1 rounded-lg border border-slate-800 text-cyan-400">
                  {String(timeLeft.seconds).padStart(2, '0')}s
                </span>
              </div>
              <span className="text-xs text-emerald-400 font-medium ml-auto flex items-center gap-1">
                <Zap className="w-3 h-3 fill-emerald-400" /> Up to 30% Off
              </span>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                id="hero-explore-btn"
                onClick={() => {
                  const el = document.getElementById('products-catalog-section');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold px-6 py-3.5 rounded-xl transition shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 cursor-pointer"
              >
                <span>Explore Catalog</span>
                <ChevronRight className="w-4 h-4" />
              </button>

              <button
                id="hero-deals-filter-btn"
                onClick={() => {
                  setFilters(prev => ({ ...prev, category: 'all', inStockOnly: true }));
                  const el = document.getElementById('products-catalog-section');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold px-5 py-3.5 rounded-xl border border-slate-700 transition cursor-pointer"
              >
                <Flame className="w-4 h-4 text-amber-400" />
                <span>View Hot Deals</span>
              </button>
            </div>

            {/* Quick stats */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-800/80 max-w-lg">
              <div>
                <p className="text-2xl font-bold font-display text-white">100%</p>
                <p className="text-xs text-slate-400">Authentic Tech</p>
              </div>
              <div>
                <p className="text-2xl font-bold font-display text-cyan-400">24/7</p>
                <p className="text-xs text-slate-400">Tech Support</p>
              </div>
              <div>
                <p className="text-2xl font-bold font-display text-indigo-400">50K+</p>
                <p className="text-xs text-slate-400">Happy Users</p>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Featured Gadget Card */}
          <div className="lg:col-span-5">
            {currentSpotlight && (
              <div className="relative bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-700/80 rounded-3xl p-5 shadow-2xl overflow-hidden group">
                
                {/* Spotlight Selector Tabs */}
                <div className="flex items-center gap-1 mb-4 p-1 bg-slate-950/80 rounded-xl border border-slate-800 overflow-x-auto no-scrollbar">
                  {spotlightProducts.map((prod, idx) => (
                    <button
                      key={prod.id}
                      onClick={() => setActiveIndex(idx)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all flex-1 ${
                        activeIndex === idx
                          ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {prod.brand}
                    </button>
                  ))}
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentSpotlight.id}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-4"
                  >
                    {/* Badge & Rating */}
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider bg-cyan-950 text-cyan-400 border border-cyan-800/60 px-2.5 py-1 rounded-full">
                        {currentSpotlight.badge || 'Featured Flagship'}
                      </span>
                      <div className="flex items-center gap-1 text-amber-400 text-xs font-bold">
                        <Star className="w-3.5 h-3.5 fill-amber-400" />
                        <span>{currentSpotlight.rating}</span>
                        <span className="text-slate-400 font-normal">({currentSpotlight.reviewCount})</span>
                      </div>
                    </div>

                    {/* Image */}
                    <div 
                      onClick={() => setQuickViewProduct(currentSpotlight)}
                      className="relative h-56 sm:h-64 w-full bg-slate-950 rounded-2xl overflow-hidden border border-slate-800/80 group-hover:border-cyan-500/40 transition cursor-pointer flex items-center justify-center p-4"
                    >
                      <img
                        src={currentSpotlight.image}
                        alt={currentSpotlight.name}
                        className="w-full h-full object-cover rounded-xl transition duration-500 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60 pointer-events-none" />
                      
                      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                        <span className="text-[11px] text-cyan-300 font-semibold bg-slate-950/80 backdrop-blur-md px-2.5 py-1 rounded-lg border border-slate-800">
                          {currentSpotlight.specs[0]?.label}: {currentSpotlight.specs[0]?.value}
                        </span>
                        <span className="text-xs bg-cyan-500 text-slate-950 font-bold px-2 py-0.5 rounded shadow">
                          Quick View
                        </span>
                      </div>
                    </div>

                    {/* Product Name & Short Tagline */}
                    <div>
                      <h3 className="text-lg font-bold text-white leading-snug">{currentSpotlight.name}</h3>
                      <p className="text-xs text-slate-400 line-clamp-1 mt-0.5">{currentSpotlight.shortTagline}</p>
                    </div>

                    {/* Pricing & Add to Cart */}
                    <div className="flex items-center justify-between pt-2 border-t border-slate-800">
                      <div>
                        <div className="flex items-baseline gap-2">
                          <span className="text-2xl font-bold font-display text-cyan-400">
                            {formatPrice(currentSpotlight.price)}
                          </span>
                          {currentSpotlight.originalPrice && (
                            <span className="text-xs text-slate-500 line-through">
                              {formatPrice(currentSpotlight.originalPrice)}
                            </span>
                          )}
                        </div>
                        <p className="text-[10px] text-emerald-400 font-medium">In Stock ({currentSpotlight.stockCount} left)</p>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          id={`hero-quickview-${currentSpotlight.id}`}
                          onClick={() => setQuickViewProduct(currentSpotlight)}
                          className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 rounded-xl transition border border-slate-700"
                        >
                          Specs
                        </button>
                        <button
                          id={`hero-addcart-${currentSpotlight.id}`}
                          onClick={() => addToCart(currentSpotlight, 1)}
                          className="px-4 py-2 bg-cyan-500 hover:bg-cyan-400 text-xs font-bold text-slate-950 rounded-xl transition shadow-md shadow-cyan-500/20"
                        >
                          Add to Bag
                        </button>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>

              </div>
            )}
          </div>

        </div>

        {/* Value Guarantees Banner */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10 pt-6 border-t border-slate-800">
          <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-900/60 border border-slate-800/60">
            <div className="p-2.5 rounded-lg bg-cyan-500/10 text-cyan-400 shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-white">Express Delivery</p>
              <p className="text-[11px] text-slate-400">Next-day & doorstep delivery</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-900/60 border border-slate-800/60">
            <div className="p-2.5 rounded-lg bg-indigo-500/10 text-indigo-400 shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-white">Official Warranty</p>
              <p className="text-[11px] text-slate-400">100% Brand authorized</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-900/60 border border-slate-800/60">
            <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-400 shrink-0">
              <RotateCcw className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-white">30-Day Returns</p>
              <p className="text-[11px] text-slate-400">Hassle-free replacement</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-900/60 border border-slate-800/60">
            <div className="p-2.5 rounded-lg bg-purple-500/10 text-purple-400 shrink-0">
              <Headphones className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-white">24/7 Tech Experts</p>
              <p className="text-[11px] text-slate-400">Live consultation & setup</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
