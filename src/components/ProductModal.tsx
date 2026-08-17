import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { 
  X, 
  Star, 
  ShoppingCart, 
  Heart, 
  Scale, 
  ShieldCheck, 
  Truck, 
  Check, 
  Share2, 
  MessageSquare, 
  Send,
  Sparkles
} from 'lucide-react';
import { ProductVariant } from '../types';
import { motion, AnimatePresence } from 'motion/react';

export const ProductModal: React.FC = () => {
  const {
    quickViewProduct,
    setQuickViewProduct,
    formatPrice,
    addToCart,
    toggleWishlist,
    isInWishlist,
    toggleCompare,
    isInCompare,
    reviews,
    addReview,
    addToast
  } = useStore();

  if (!quickViewProduct) return null;

  const product = quickViewProduct;
  const isFavorited = isInWishlist(product.id);
  const isCompared = isInCompare(product.id);

  // Active state for gallery, colors, storage
  const [selectedImg, setSelectedImg] = useState<string>(product.galleryImages?.[0] || product.image);
  const [selectedColor, setSelectedColor] = useState<ProductVariant | undefined>(
    product.variants?.colors?.[0]
  );
  const [selectedStorage, setSelectedStorage] = useState<ProductVariant | undefined>(
    product.variants?.storage?.[0]
  );
  const [activeTab, setActiveTab] = useState<'specs' | 'features' | 'reviews'>('specs');

  // Review form state
  const [newReviewAuthor, setNewReviewAuthor] = useState('');
  const [newReviewComment, setNewReviewComment] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);

  const productReviews = reviews[product.id] || [];

  // Calculate customized price
  const priceModifier = (selectedStorage?.priceModifier || 0) + (selectedColor?.priceModifier || 0);
  const finalPrice = product.price + priceModifier;

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    addToast('Link Copied', 'Product link copied to clipboard', 'info');
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewComment.trim()) return;
    addReview(product.id, newReviewRating, newReviewComment, newReviewAuthor);
    setNewReviewComment('');
    setNewReviewAuthor('');
  };

  return (
    <AnimatePresence>
      <div id="product-details-modal-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-slate-950/80 backdrop-blur-md">
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.2 }}
          id="product-details-modal"
          className="relative w-full max-w-4xl bg-slate-900 border border-slate-700/80 rounded-3xl shadow-2xl overflow-hidden text-slate-100 max-h-[90vh] flex flex-col"
        >
          {/* Top close bar */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950/60 shrink-0">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-cyan-400 bg-cyan-950/80 border border-cyan-800/60 px-2 py-0.5 rounded">
                {product.brand}
              </span>
              <span className="text-xs text-slate-400">• {product.releaseYear} Edition</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                id="modal-share-btn"
                onClick={handleShare}
                className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition"
                title="Share product"
              >
                <Share2 className="w-4 h-4" />
              </button>
              <button
                id="modal-close-btn"
                onClick={() => setQuickViewProduct(null)}
                className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition"
                aria-label="Close product view"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Modal Body (Scrollable) */}
          <div className="overflow-y-auto p-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
              
              {/* Left Column: Image Gallery */}
              <div className="md:col-span-6 space-y-4">
                <div className="h-72 sm:h-80 w-full bg-slate-950 rounded-2xl overflow-hidden border border-slate-800 flex items-center justify-center p-4">
                  <img
                    src={selectedImg}
                    alt={product.name}
                    className="w-full h-full object-cover rounded-xl"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Thumbnails */}
                {product.galleryImages && product.galleryImages.length > 1 && (
                  <div className="flex items-center gap-2 overflow-x-auto pb-1">
                    {product.galleryImages.map((img, idx) => (
                      <button
                        key={idx}
                        onClick={() => setSelectedImg(img)}
                        className={`w-16 h-16 rounded-xl overflow-hidden border-2 shrink-0 transition ${
                          selectedImg === img
                            ? 'border-cyan-400 shadow-md shadow-cyan-500/20'
                            : 'border-slate-800 opacity-60 hover:opacity-100'
                        }`}
                      >
                        <img src={img} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </button>
                    ))}
                  </div>
                )}

                {/* Warranty & Delivery badges */}
                <div className="p-3.5 bg-slate-950/80 rounded-xl border border-slate-800 space-y-2 text-xs">
                  <div className="flex items-center gap-2 text-slate-300">
                    <ShieldCheck className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span>{product.warranty}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-300">
                    <Truck className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Free doorstep express shipping included</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Details & Variant Selection */}
              <div className="md:col-span-6 space-y-5">
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold font-display text-white leading-snug">
                    {product.name}
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">{product.description}</p>
                </div>

                {/* Ratings and reviews bar */}
                <div className="flex items-center gap-3 text-xs">
                  <div className="flex items-center gap-1 text-amber-400 font-bold bg-amber-950/40 border border-amber-800/40 px-2 py-0.5 rounded-lg">
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                    <span>{product.rating}</span>
                  </div>
                  <span className="text-slate-400">
                    Based on {product.reviewCount + productReviews.length} verified buyer reviews
                  </span>
                </div>

                {/* Price Display */}
                <div className="flex items-baseline gap-3 p-3 bg-slate-950/60 rounded-xl border border-slate-800/80">
                  <span className="text-3xl font-display font-extrabold text-cyan-400">
                    {formatPrice(finalPrice)}
                  </span>
                  {product.originalPrice && (
                    <span className="text-sm text-slate-500 line-through">
                      {formatPrice(product.originalPrice + priceModifier)}
                    </span>
                  )}
                  <span className="text-xs text-emerald-400 font-semibold ml-auto">
                    {product.stockCount} Units Ready in Warehouse
                  </span>
                </div>

                {/* Color Variants Picker */}
                {product.variants?.colors && product.variants.colors.length > 0 && (
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center justify-between">
                      <span>Color: {selectedColor?.name}</span>
                    </label>
                    <div className="flex items-center gap-2">
                      {product.variants.colors.map(color => (
                        <button
                          key={color.id}
                          onClick={() => setSelectedColor(color)}
                          className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-medium transition ${
                            selectedColor?.id === color.id
                              ? 'border-cyan-400 bg-cyan-500/10 text-white'
                              : 'border-slate-800 bg-slate-950 text-slate-400 hover:text-white'
                          }`}
                        >
                          <span
                            className="w-3 h-3 rounded-full border border-slate-700"
                            style={{ backgroundColor: color.colorHex || '#555' }}
                          />
                          <span>{color.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Storage / Configuration Specs Picker */}
                {product.variants?.storage && product.variants.storage.length > 0 && (
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Configuration / Capacity
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {product.variants.storage.map(st => (
                        <button
                          key={st.id}
                          onClick={() => setSelectedStorage(st)}
                          className={`flex items-center justify-between p-2.5 rounded-xl border text-xs transition ${
                            selectedStorage?.id === st.id
                              ? 'border-cyan-400 bg-cyan-500/10 text-white font-semibold'
                              : 'border-slate-800 bg-slate-950 text-slate-400 hover:text-white'
                          }`}
                        >
                          <span>{st.name}</span>
                          {st.priceModifier && st.priceModifier > 0 ? (
                            <span className="text-[11px] text-cyan-400">+{formatPrice(st.priceModifier)}</span>
                          ) : null}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex items-center gap-3 pt-2">
                  <button
                    id="modal-add-to-cart-btn"
                    onClick={() => {
                      addToCart(product, 1, selectedColor, selectedStorage);
                    }}
                    className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold py-3 px-6 rounded-xl transition shadow-lg shadow-cyan-500/25 active:scale-98 cursor-pointer"
                  >
                    <ShoppingCart className="w-4 h-4 text-slate-950" />
                    <span>Add to Bag</span>
                  </button>

                  <button
                    id="modal-wishlist-toggle-btn"
                    onClick={() => toggleWishlist(product.id)}
                    className={`p-3 rounded-xl border transition cursor-pointer ${
                      isFavorited
                        ? 'bg-rose-600 text-white border-rose-500'
                        : 'bg-slate-950 text-slate-400 hover:text-rose-400 border-slate-800'
                    }`}
                    title="Wishlist"
                  >
                    <Heart className={`w-5 h-5 ${isFavorited ? 'fill-white' : ''}`} />
                  </button>

                  <button
                    id="modal-compare-toggle-btn"
                    onClick={() => toggleCompare(product.id)}
                    className={`p-3 rounded-xl border transition cursor-pointer ${
                      isCompared
                        ? 'bg-indigo-600 text-white border-indigo-500'
                        : 'bg-slate-950 text-slate-400 hover:text-indigo-400 border-slate-800'
                    }`}
                    title="Compare"
                  >
                    <Scale className="w-5 h-5" />
                  </button>
                </div>

              </div>

            </div>

            {/* Bottom Tabs: Specs vs Features vs Reviews */}
            <div className="pt-4 border-t border-slate-800">
              <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
                <button
                  onClick={() => setActiveTab('specs')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
                    activeTab === 'specs'
                      ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Hardware Specs Matrix
                </button>
                <button
                  onClick={() => setActiveTab('features')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
                    activeTab === 'features'
                      ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Key Highlights ({product.keyFeatures.length})
                </button>
                <button
                  onClick={() => setActiveTab('reviews')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
                    activeTab === 'reviews'
                      ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  User Reviews ({productReviews.length})
                </button>
              </div>

              {/* Tab 1: Specs */}
              {activeTab === 'specs' && (
                <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {product.specs.map((spec, i) => (
                    <div
                      key={i}
                      className={`flex items-start justify-between p-2.5 rounded-lg border ${
                        spec.highlight
                          ? 'bg-cyan-950/30 border-cyan-900/60 text-cyan-200 font-semibold'
                          : 'bg-slate-950/60 border-slate-800/80 text-slate-300'
                      }`}
                    >
                      <span className="text-slate-400 shrink-0 mr-3">{spec.label}</span>
                      <span className="text-right font-mono">{spec.value}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Tab 2: Key Features */}
              {activeTab === 'features' && (
                <div className="pt-4 space-y-2">
                  {product.keyFeatures.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-950/60 border border-slate-800 text-xs text-slate-200">
                      <Check className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Tab 3: Reviews */}
              {activeTab === 'reviews' && (
                <div className="pt-4 space-y-6">
                  {/* Reviews List */}
                  <div className="space-y-3">
                    {productReviews.length > 0 ? (
                      productReviews.map(rev => (
                        <div key={rev.id} className="p-3.5 bg-slate-950/80 rounded-xl border border-slate-800 space-y-1.5">
                          <div className="flex items-center justify-between text-xs">
                            <div className="flex items-center gap-2 font-bold text-white">
                              <span>{rev.author}</span>
                              {rev.verified && (
                                <span className="text-[10px] text-emerald-400 bg-emerald-950 px-1.5 py-0.2 rounded border border-emerald-800">
                                  Verified Buyer
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-1 text-amber-400 font-semibold">
                              <Star className="w-3 h-3 fill-amber-400" />
                              <span>{rev.rating}.0</span>
                              <span className="text-slate-500 ml-2">{rev.date}</span>
                            </div>
                          </div>
                          <p className="text-xs text-slate-300">{rev.comment}</p>
                        </div>
                      ))
                    ) : (
                      <p className="text-xs text-slate-500 italic">No custom user reviews yet. Be the first to share your thoughts!</p>
                    )}
                  </div>

                  {/* Add Review Form */}
                  <form onSubmit={handleReviewSubmit} className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-3">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                      <MessageSquare className="w-3.5 h-3.5 text-cyan-400" />
                      <span>Write a Verified Customer Review</span>
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        placeholder="Your Name (e.g., Fahim Ahmed)"
                        value={newReviewAuthor}
                        onChange={(e) => setNewReviewAuthor(e.target.value)}
                        required
                        className="bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-cyan-500"
                      />

                      <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs">
                        <span className="text-slate-400">Rating:</span>
                        <div className="flex items-center gap-1">
                          {[1, 2, 3, 4, 5].map(star => (
                            <button
                              type="button"
                              key={star}
                              onClick={() => setNewReviewRating(star)}
                              className="text-amber-400"
                            >
                              <Star className={`w-4 h-4 ${star <= newReviewRating ? 'fill-amber-400' : 'text-slate-700'}`} />
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <textarea
                      placeholder="Share your experience with performance, build quality, battery, or audio..."
                      value={newReviewComment}
                      onChange={(e) => setNewReviewComment(e.target.value)}
                      required
                      rows={2}
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-cyan-500"
                    />

                    <button
                      type="submit"
                      className="flex items-center gap-1.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs px-4 py-2 rounded-xl transition cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Submit Review</span>
                    </button>
                  </form>
                </div>
              )}
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
