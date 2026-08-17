import React from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { Navbar } from './components/Navbar';
import { HeroBanner } from './components/HeroBanner';
import { CategoryPills } from './components/CategoryPills';
import { FilterSidebar } from './components/FilterSidebar';
import { ProductCard } from './components/ProductCard';
import { ProductModal } from './components/ProductModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { ComparisonModal } from './components/ComparisonModal';
import { WishlistDrawer } from './components/WishlistDrawer';
import { OrdersModal } from './components/OrdersModal';
import { TechAdvisorModal } from './components/TechAdvisorModal';
import { Footer } from './components/Footer';
import { ToastContainer } from './components/ToastContainer';
import { 
  Sparkles, 
  Layers, 
  Flame, 
  SearchX, 
  RotateCcw, 
  SlidersHorizontal,
  Scale
} from 'lucide-react';
import { motion } from 'motion/react';

const StoreContent: React.FC = () => {
  const {
    filteredProducts,
    filters,
    setFilters,
    resetFilters,
    compareList,
    setIsCompareOpen,
  } = useStore();

  const [mobileFiltersOpen, setMobileFiltersOpen] = React.useState(false);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-black">
      
      {/* Navigation */}
      <Navbar />

      {/* Hero Spotlight & Value Guarantees */}
      <HeroBanner />

      {/* Quick Category Switcher */}
      <CategoryPills />

      {/* Main Catalog Section */}
      <main id="products-catalog-section" className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Section Header & Active Filter summary */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800/80">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl sm:text-2xl font-bold font-display text-white">
                {filters.category === 'all'
                  ? 'All Flagship Electronics'
                  : filters.category.toUpperCase() + ' Collection'}
              </h2>
              <span className="text-xs bg-cyan-950 text-cyan-400 border border-cyan-800 font-bold px-2 py-0.5 rounded-full font-mono">
                {filteredProducts.length} Items Available
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Showing verified high-performance consumer hardware and computer electronics
            </p>
          </div>

          {/* Controls on Right */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Mobile Filter Toggle */}
            <button
              id="mobile-filter-btn"
              onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
              className="lg:hidden flex items-center gap-1.5 px-3 py-2 bg-slate-900 border border-slate-800 hover:border-slate-700 text-xs font-semibold text-slate-200 rounded-xl transition"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-cyan-400" />
              <span>Filters</span>
            </button>

            {/* Quick Compare Floating Pill */}
            {compareList.length > 0 && (
              <button
                id="floating-compare-trigger"
                onClick={() => setIsCompareOpen(true)}
                className="flex items-center gap-1.5 px-3.5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-indigo-600/30 transition animate-pulse cursor-pointer"
              >
                <Scale className="w-3.5 h-3.5" />
                <span>Compare Specs ({compareList.length})</span>
              </button>
            )}
          </div>
        </div>

        {/* Mobile Filter Drawer Accordion */}
        {mobileFiltersOpen && (
          <div className="lg:hidden my-4">
            <FilterSidebar />
          </div>
        )}

        {/* Grid Layout: Sidebar + Products */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6">
          
          {/* Desktop Filter Sidebar */}
          <aside className="hidden lg:block lg:col-span-3">
            <FilterSidebar />
          </aside>

          {/* Products Grid */}
          <section className="lg:col-span-9">
            {filteredProducts.length === 0 ? (
              <div className="py-20 text-center space-y-4 bg-slate-900/40 rounded-3xl border border-slate-800/80 p-8">
                <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center mx-auto text-slate-500">
                  <SearchX className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">No products found</h3>
                  <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
                    We couldn't find any devices matching your current filter criteria or search query.
                  </p>
                </div>
                <button
                  id="empty-reset-filters-btn"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs rounded-xl transition shadow cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset All Filters</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {filteredProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </section>

        </div>

      </main>

      {/* Modals & Drawers */}
      <ProductModal />
      <CartDrawer />
      <CheckoutModal />
      <ComparisonModal />
      <WishlistDrawer />
      <OrdersModal />
      <TechAdvisorModal />
      <ToastContainer />

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <StoreProvider>
      <StoreContent />
    </StoreProvider>
  );
}
