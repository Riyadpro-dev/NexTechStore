import React from 'react';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';
import { 
  Star, 
  Heart, 
  Scale, 
  Eye, 
  ShoppingCart, 
  Check, 
  Sparkles,
  Zap
} from 'lucide-react';
import { motion } from 'motion/react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const {
    formatPrice,
    addToCart,
    toggleWishlist,
    isInWishlist,
    toggleCompare,
    isInCompare,
    setQuickViewProduct,
  } = useStore();

  const isFavorited = isInWishlist(product.id);
  const isCompared = isInCompare(product.id);

  // Calculate discount percent
  const discountPercent = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const defaultColor = product.variants?.colors?.[0];
  const defaultStorage = product.variants?.storage?.[0];

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      id={`product-card-${product.id}`}
      className="group relative flex flex-col bg-slate-900/80 hover:bg-slate-900 border border-slate-800 hover:border-cyan-500/40 rounded-2xl p-4 transition-all duration-300 shadow-lg hover:shadow-cyan-950/40 overflow-hidden"
    >
      {/* Top Badges & Quick Action Row */}
      <div className="flex items-center justify-between mb-3 z-10">
        <div className="flex items-center gap-1.5">
          {product.badge && (
            <span className={`text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-md border ${
              product.badge === 'Flagship'
                ? 'bg-purple-950/80 text-purple-300 border-purple-800/60'
                : product.badge === 'Hot Deal'
                ? 'bg-rose-950/80 text-rose-300 border-rose-800/60'
                : product.badge === 'Bestseller'
                ? 'bg-amber-950/80 text-amber-300 border-amber-800/60'
                : 'bg-cyan-950/80 text-cyan-300 border-cyan-800/60'
            }`}>
              {product.badge}
            </span>
          )}
          {discountPercent > 0 && (
            <span className="text-[10px] font-bold bg-emerald-950/80 text-emerald-400 border border-emerald-800/60 px-1.5 py-0.5 rounded-md">
              -{discountPercent}%
            </span>
          )}
        </div>

        {/* Quick icon actions: Compare, Wishlist */}
        <div className="flex items-center gap-1">
          <button
            id={`compare-btn-${product.id}`}
            onClick={(e) => {
              e.stopPropagation();
              toggleCompare(product.id);
            }}
            title={isCompared ? 'Remove from compare' : 'Compare specs'}
            className={`p-1.5 rounded-lg border transition ${
              isCompared
                ? 'bg-indigo-600 text-white border-indigo-500'
                : 'bg-slate-950/80 text-slate-400 hover:text-white border-slate-800 hover:border-slate-700'
            }`}
          >
            <Scale className="w-3.5 h-3.5" />
          </button>

          <button
            id={`wishlist-btn-${product.id}`}
            onClick={(e) => {
              e.stopPropagation();
              toggleWishlist(product.id);
            }}
            title={isFavorited ? 'Remove from wishlist' : 'Save to wishlist'}
            className={`p-1.5 rounded-lg border transition ${
              isFavorited
                ? 'bg-rose-600 text-white border-rose-500'
                : 'bg-slate-950/80 text-slate-400 hover:text-rose-400 border-slate-800 hover:border-slate-700'
            }`}
          >
            <Heart className={`w-3.5 h-3.5 ${isFavorited ? 'fill-white' : ''}`} />
          </button>
        </div>
      </div>

      {/* Image Area with Quick View Hover Overlay */}
      <div 
        onClick={() => setQuickViewProduct(product)}
        className="relative h-48 w-full bg-slate-950 rounded-xl overflow-hidden mb-3 border border-slate-800/80 flex items-center justify-center p-3 cursor-pointer"
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover rounded-lg transition-transform duration-500 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />

        {/* Ambient Overlay Button */}
        <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]">
          <span className="flex items-center gap-1.5 bg-cyan-500 text-slate-950 font-bold text-xs px-3.5 py-1.5 rounded-lg shadow-lg">
            <Eye className="w-3.5 h-3.5" /> Quick Specs
          </span>
        </div>

        {/* Brand Chip */}
        <span className="absolute bottom-2 left-2 text-[10px] font-semibold text-slate-300 bg-slate-950/90 px-2 py-0.5 rounded border border-slate-800">
          {product.brand}
        </span>
      </div>

      {/* Color Variant Dots if any */}
      {product.variants?.colors && product.variants.colors.length > 0 && (
        <div className="flex items-center gap-1 mb-2">
          {product.variants.colors.map(color => (
            <span
              key={color.id}
              title={color.name}
              className="w-2.5 h-2.5 rounded-full border border-slate-700 shadow-sm"
              style={{ backgroundColor: color.colorHex || '#555' }}
            />
          ))}
          <span className="text-[10px] text-slate-500 ml-1">
            {product.variants.colors.length} shades
          </span>
        </div>
      )}

      {/* Title & Short Tagline */}
      <div className="flex-1 min-w-0">
        <h3
          onClick={() => setQuickViewProduct(product)}
          className="text-sm font-bold text-white hover:text-cyan-400 transition-colors line-clamp-1 cursor-pointer leading-snug"
        >
          {product.name}
        </h3>
        <p className="text-xs text-slate-400 line-clamp-1 mt-1 leading-relaxed">
          {product.shortTagline}
        </p>
      </div>

      {/* Highlight Spec Badge */}
      {product.specs[0] && (
        <div className="my-2.5 py-1 px-2 rounded-lg bg-slate-950/70 border border-slate-800/80 text-[11px] text-cyan-300/90 flex items-center gap-1.5 truncate">
          <Zap className="w-3 h-3 text-cyan-400 shrink-0" />
          <span className="truncate">{product.specs[0].value}</span>
        </div>
      )}

      {/* Rating & Stock Status */}
      <div className="flex items-center justify-between text-xs my-1">
        <div className="flex items-center gap-1 text-amber-400 font-semibold">
          <Star className="w-3.5 h-3.5 fill-amber-400" />
          <span>{product.rating}</span>
          <span className="text-slate-500 text-[11px]">({product.reviewCount})</span>
        </div>

        {product.stockCount <= 10 ? (
          <span className="text-[10px] text-rose-400 font-medium">
            Only {product.stockCount} left
          </span>
        ) : (
          <span className="text-[10px] text-emerald-400 font-medium flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            In Stock
          </span>
        )}
      </div>

      {/* Price & Action Row */}
      <div className="flex items-center justify-between pt-3 mt-2 border-t border-slate-800/80">
        <div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-base sm:text-lg font-bold font-display text-white">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-slate-500 line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>
        </div>

        <button
          id={`add-to-cart-btn-${product.id}`}
          onClick={() => addToCart(product, 1, defaultColor, defaultStorage)}
          className="flex items-center gap-1.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs px-3 py-2 rounded-xl transition shadow-md shadow-cyan-500/20 active:scale-95 cursor-pointer"
        >
          <ShoppingCart className="w-3.5 h-3.5" />
          <span>Add</span>
        </button>
      </div>
    </motion.div>
  );
};
