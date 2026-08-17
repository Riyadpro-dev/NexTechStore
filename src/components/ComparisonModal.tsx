import React from 'react';
import { useStore } from '../context/StoreContext';
import { X, Scale, ShoppingCart, Trash2, Check, ArrowRight, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const ComparisonModal: React.FC = () => {
  const {
    isCompareOpen,
    setIsCompareOpen,
    compareList,
    toggleCompare,
    clearCompare,
    products,
    formatPrice,
    addToCart,
    setQuickViewProduct
  } = useStore();

  if (!isCompareOpen) return null;

  const comparedProducts = products.filter(p => compareList.includes(p.id));

  // Extract all unique spec labels from these products
  const specLabels = Array.from(
    new Set(
      comparedProducts.flatMap(p => p.specs.map(s => s.label))
    )
  );

  return (
    <AnimatePresence>
      <div id="comparison-modal-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/85 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.2 }}
          id="comparison-modal-content"
          className="relative w-full max-w-5xl bg-slate-900 border border-slate-700/80 rounded-3xl shadow-2xl overflow-hidden text-slate-100 max-h-[90vh] flex flex-col"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950/70 shrink-0">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-indigo-500/20 text-indigo-400">
                <Scale className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base font-bold font-display text-white">
                  Hardware & Specs Comparison Matrix
                </h2>
                <p className="text-xs text-slate-400">
                  Comparing {comparedProducts.length} of 4 flagship devices side-by-side
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {comparedProducts.length > 0 && (
                <button
                  id="clear-all-compare-btn"
                  onClick={clearCompare}
                  className="text-xs text-rose-400 hover:text-rose-300 flex items-center gap-1 font-medium transition"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Clear All</span>
                </button>
              )}
              <button
                id="close-compare-modal-btn"
                onClick={() => setIsCompareOpen(false)}
                className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Body */}
          <div className="overflow-auto p-6">
            {comparedProducts.length === 0 ? (
              <div className="py-16 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center mx-auto text-slate-500">
                  <Scale className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">No products in comparison</h3>
                  <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
                    Click the scale icon on any product card or in details view to compare hardware specs, prices, and features side by side.
                  </p>
                </div>
                <button
                  onClick={() => setIsCompareOpen(false)}
                  className="px-4 py-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs rounded-xl transition"
                >
                  Browse Tech Catalog
                </button>
              </div>
            ) : (
              <div className="min-w-[650px]">
                {/* Product Summary Row */}
                <div className="grid" style={{ gridTemplateColumns: `180px repeat(${comparedProducts.length}, 1fr)` }}>
                  <div className="p-3 text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-800 flex items-end pb-4">
                    Device Summary
                  </div>

                  {comparedProducts.map(prod => (
                    <div key={prod.id} className="p-4 border-b border-slate-800 border-l border-slate-800/60 flex flex-col justify-between">
                      <div className="relative">
                        <button
                          onClick={() => toggleCompare(prod.id)}
                          className="absolute top-0 right-0 p-1 text-slate-500 hover:text-rose-400 bg-slate-950/80 rounded-md transition"
                          title="Remove from comparison"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                        <img
                          src={prod.image}
                          alt={prod.name}
                          onClick={() => {
                            setIsCompareOpen(false);
                            setQuickViewProduct(prod);
                          }}
                          className="w-24 h-24 object-cover rounded-xl mx-auto bg-slate-950 p-1 border border-slate-800 cursor-pointer hover:scale-105 transition"
                          referrerPolicy="no-referrer"
                        />
                        <p className="text-xs font-semibold text-cyan-400 mt-2">{prod.brand}</p>
                        <h4 className="text-xs font-bold text-white line-clamp-2 mt-0.5">{prod.name}</h4>
                        <p className="text-sm font-bold font-display text-white mt-1">
                          {formatPrice(prod.price)}
                        </p>
                      </div>

                      <button
                        onClick={() => addToCart(prod, 1)}
                        className="mt-3 flex items-center justify-center gap-1.5 w-full bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs py-2 rounded-xl transition shadow"
                      >
                        <ShoppingCart className="w-3.5 h-3.5" />
                        <span>Add to Bag</span>
                      </button>
                    </div>
                  ))}
                </div>

                {/* Rating & Release Year */}
                <div className="grid bg-slate-950/40" style={{ gridTemplateColumns: `180px repeat(${comparedProducts.length}, 1fr)` }}>
                  <div className="p-3 text-xs font-semibold text-slate-400 border-b border-slate-800">
                    Customer Rating
                  </div>
                  {comparedProducts.map(prod => (
                    <div key={prod.id} className="p-3 text-xs font-bold text-amber-400 border-b border-slate-800 border-l border-slate-800/60">
                      ★ {prod.rating} / 5.0 ({prod.reviewCount} reviews)
                    </div>
                  ))}
                </div>

                {/* Specs Rows */}
                {specLabels.map((label, idx) => (
                  <div
                    key={label}
                    className={`grid ${idx % 2 === 0 ? 'bg-slate-900/60' : 'bg-slate-950/40'}`}
                    style={{ gridTemplateColumns: `180px repeat(${comparedProducts.length}, 1fr)` }}
                  >
                    <div className="p-3 text-xs font-semibold text-slate-300 border-b border-slate-800">
                      {label}
                    </div>
                    {comparedProducts.map(prod => {
                      const spec = prod.specs.find(s => s.label === label);
                      return (
                        <div
                          key={prod.id}
                          className="p-3 text-xs text-slate-200 border-b border-slate-800 border-l border-slate-800/60 font-mono"
                        >
                          {spec ? (
                            <span className={spec.highlight ? 'text-cyan-300 font-semibold' : 'text-slate-300'}>
                              {spec.value}
                            </span>
                          ) : (
                            <span className="text-slate-600">—</span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ))}

                {/* Warranty */}
                <div className="grid bg-slate-950/60" style={{ gridTemplateColumns: `180px repeat(${comparedProducts.length}, 1fr)` }}>
                  <div className="p-3 text-xs font-semibold text-slate-400">
                    Warranty
                  </div>
                  {comparedProducts.map(prod => (
                    <div key={prod.id} className="p-3 text-xs text-emerald-400 border-l border-slate-800/60">
                      {prod.warranty}
                    </div>
                  ))}
                </div>

              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
