import React from 'react';
import { useStore } from '../context/StoreContext';
import { CATEGORIES, BRANDS } from '../data/categories';
import { Filter, RotateCcw, Check, Star, DollarSign } from 'lucide-react';
import { ProductCategory } from '../types';

export const FilterSidebar: React.FC = () => {
  const { filters, setFilters, resetFilters, products, formatPrice } = useStore();

  const handleBrandToggle = (brand: string) => {
    setFilters(prev => {
      const exists = prev.brand.includes(brand);
      const newBrands = exists
        ? prev.brand.filter(b => b !== brand)
        : [...prev.brand, brand];
      return { ...prev, brand: newBrands };
    });
  };

  const getBrandCount = (brand: string) => {
    return products.filter(p => p.brand === brand).length;
  };

  const hasActiveFilters =
    filters.category !== 'all' ||
    filters.brand.length > 0 ||
    filters.minRating > 0 ||
    filters.inStockOnly ||
    filters.priceRange[0] > 0 ||
    filters.priceRange[1] < 4000 ||
    filters.searchQuery !== '';

  return (
    <div id="filter-sidebar" className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-6 sticky top-24 backdrop-blur-md">
      
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-800">
        <div className="flex items-center gap-2 text-white font-bold text-sm">
          <Filter className="w-4 h-4 text-cyan-400" />
          <span>Filters & Refinements</span>
        </div>
        {hasActiveFilters && (
          <button
            id="reset-filters-btn"
            onClick={resetFilters}
            className="text-xs text-cyan-400 hover:text-cyan-300 flex items-center gap-1 font-medium transition cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset</span>
          </button>
        )}
      </div>

      {/* Sort By Dropdown */}
      <div>
        <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2">
          Sort Products
        </label>
        <select
          id="sort-select"
          value={filters.sortBy}
          onChange={(e) => setFilters(prev => ({ ...prev, sortBy: e.target.value as any }))}
          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
        >
          <option value="featured">Featured & Flagships</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating">Highest Rated</option>
          <option value="newest">Latest 2025/2026 Releases</option>
        </select>
      </div>

      {/* Categories */}
      <div>
        <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2">
          Category
        </label>
        <div className="space-y-1 max-h-48 overflow-y-auto pr-1">
          {CATEGORIES.map(cat => {
            const isSelected = filters.category === cat.id;
            return (
              <button
                key={cat.id}
                id={`filter-cat-${cat.id}`}
                onClick={() => setFilters(prev => ({ ...prev, category: cat.id }))}
                className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs transition cursor-pointer ${
                  isSelected
                    ? 'bg-cyan-500/20 text-cyan-300 font-semibold border border-cyan-500/30'
                    : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                }`}
              >
                <span>{cat.label}</span>
                {isSelected && <Check className="w-3.5 h-3.5 text-cyan-400" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
          <span>Price Cap</span>
          <span className="text-cyan-400 font-mono font-bold">
            Up to {formatPrice(filters.priceRange[1])}
          </span>
        </div>
        <input
          type="range"
          min="50"
          max="4000"
          step="50"
          value={filters.priceRange[1]}
          onChange={(e) =>
            setFilters(prev => ({
              ...prev,
              priceRange: [prev.priceRange[0], Number(e.target.value)],
            }))
          }
          className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
        />
        <div className="flex justify-between text-[11px] text-slate-500 mt-1">
          <span>{formatPrice(50)}</span>
          <span>{formatPrice(4000)}</span>
        </div>
      </div>

      {/* Brands Multi-Select */}
      <div>
        <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2">
          Brands ({BRANDS.length})
        </label>
        <div className="space-y-1.5 max-h-44 overflow-y-auto pr-1">
          {BRANDS.map(brand => {
            const isChecked = filters.brand.includes(brand);
            const count = getBrandCount(brand);
            return (
              <label
                key={brand}
                className="flex items-center justify-between px-2 py-1 rounded-lg hover:bg-slate-800/60 cursor-pointer text-xs group"
              >
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => handleBrandToggle(brand)}
                    className="w-3.5 h-3.5 rounded border-slate-700 bg-slate-950 text-cyan-500 focus:ring-cyan-500/20"
                  />
                  <span className={isChecked ? 'text-cyan-300 font-semibold' : 'text-slate-300 group-hover:text-white'}>
                    {brand}
                  </span>
                </div>
                <span className="text-[10px] text-slate-500 font-mono">({count})</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Minimum Rating */}
      <div>
        <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2">
          Minimum Rating
        </label>
        <div className="grid grid-cols-4 gap-1">
          {[0, 4.0, 4.5, 4.8].map(rating => (
            <button
              key={rating}
              onClick={() => setFilters(prev => ({ ...prev, minRating: rating }))}
              className={`py-1.5 px-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1 transition ${
                filters.minRating === rating
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                  : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              {rating === 0 ? (
                'All'
              ) : (
                <>
                  <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                  <span>{rating}+</span>
                </>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* In Stock Only Toggle */}
      <div className="pt-2 border-t border-slate-800">
        <label className="flex items-center justify-between cursor-pointer">
          <span className="text-xs text-slate-300 font-medium">In Stock Only</span>
          <input
            type="checkbox"
            checked={filters.inStockOnly}
            onChange={(e) => setFilters(prev => ({ ...prev, inStockOnly: e.target.checked }))}
            className="w-4 h-4 rounded border-slate-700 bg-slate-950 text-cyan-500 focus:ring-cyan-500/20"
          />
        </label>
      </div>

    </div>
  );
};
