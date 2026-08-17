import React from 'react';
import { useStore } from '../context/StoreContext';
import { X, Heart, ShoppingCart, Trash2, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const WishlistDrawer: React.FC = () => {
  const {
    isWishlistOpen,
    setIsWishlistOpen,
    wishlist,
    toggleWishlist,
    products,
    formatPrice,
    addToCart,
    setQuickViewProduct
  } = useStore();

  if (!isWishlistOpen) return null;

  const savedProducts = products.filter(p => wishlist.includes(p.id));

  return (
    <AnimatePresence>
      <div id="wishlist-drawer-overlay" className="fixed inset-0 z-50 overflow-hidden bg-slate-950/75 backdrop-blur-sm">
        <div className="absolute inset-0" onClick={() => setIsWishlistOpen(false)} />

        <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            id="wishlist-drawer-panel"
            className="w-screen max-w-md bg-slate-900 border-l border-slate-800 text-slate-100 flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="px-6 py-4 border-b border-slate-800 bg-slate-950/80 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-rose-500/20 text-rose-400">
                  <Heart className="w-5 h-5 fill-rose-500" />
                </div>
                <div>
                  <h2 className="text-base font-bold font-display text-white">Your Saved Favorites</h2>
                  <p className="text-xs text-slate-400">{savedProducts.length} devices bookmarked</p>
                </div>
              </div>

              <button
                id="close-wishlist-btn"
                onClick={() => setIsWishlistOpen(false)}
                className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {savedProducts.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12">
                  <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center text-slate-500">
                    <Heart className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">No saved gadgets</h3>
                    <p className="text-xs text-slate-400 mt-1 max-w-xs">
                      Click the heart icon on any device to save it to your wishlist for later.
                    </p>
                  </div>
                  <button
                    onClick={() => setIsWishlistOpen(false)}
                    className="px-5 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs rounded-xl transition"
                  >
                    Browse Tech Catalog
                  </button>
                </div>
              ) : (
                savedProducts.map(prod => (
                  <div
                    key={prod.id}
                    className="flex gap-3 p-3 bg-slate-950/70 border border-slate-800/80 rounded-2xl relative group"
                  >
                    <img
                      src={prod.image}
                      alt={prod.name}
                      onClick={() => {
                        setIsWishlistOpen(false);
                        setQuickViewProduct(prod);
                      }}
                      className="w-20 h-20 object-cover rounded-xl bg-slate-900 border border-slate-800 shrink-0 cursor-pointer"
                      referrerPolicy="no-referrer"
                    />

                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between">
                          <p className="text-[11px] font-semibold text-cyan-400">{prod.brand}</p>
                          <button
                            onClick={() => toggleWishlist(prod.id)}
                            className="text-slate-500 hover:text-rose-400 transition"
                            title="Remove"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <h4
                          onClick={() => {
                            setIsWishlistOpen(false);
                            setQuickViewProduct(prod);
                          }}
                          className="text-xs font-bold text-white line-clamp-1 hover:text-cyan-400 cursor-pointer"
                        >
                          {prod.name}
                        </h4>
                        <p className="text-xs font-bold font-display text-white mt-1">
                          {formatPrice(prod.price)}
                        </p>
                      </div>

                      <button
                        onClick={() => addToCart(prod, 1)}
                        className="mt-2 flex items-center justify-center gap-1.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs py-1.5 px-3 rounded-lg transition"
                      >
                        <ShoppingCart className="w-3 h-3" />
                        <span>Move to Bag</span>
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Move all to cart button if wishlist has items */}
            {savedProducts.length > 0 && (
              <div className="p-6 bg-slate-950/90 border-t border-slate-800 shrink-0">
                <button
                  onClick={() => {
                    savedProducts.forEach(p => addToCart(p, 1));
                    setIsWishlistOpen(false);
                  }}
                  className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold py-3 rounded-xl transition shadow"
                >
                  <ShoppingCart className="w-4 h-4" />
                  <span>Add All ({savedProducts.length}) to Cart</span>
                </button>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
};
