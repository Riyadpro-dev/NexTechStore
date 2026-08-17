import React from 'react';
import { useStore } from '../context/StoreContext';
import { CATEGORIES } from '../data/categories';
import { 
  Layers, 
  Laptop, 
  Smartphone, 
  Headphones, 
  Gamepad2, 
  Watch, 
  Cpu, 
  Plane, 
  Keyboard 
} from 'lucide-react';
import { ProductCategory } from '../types';

export const CategoryPills: React.FC = () => {
  const { filters, setFilters, products } = useStore();

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Laptop': return <Laptop className="w-4 h-4" />;
      case 'Smartphone': return <Smartphone className="w-4 h-4" />;
      case 'Headphones': return <Headphones className="w-4 h-4" />;
      case 'Gamepad2': return <Gamepad2 className="w-4 h-4" />;
      case 'Watch': return <Watch className="w-4 h-4" />;
      case 'Cpu': return <Cpu className="w-4 h-4" />;
      case 'Plane': return <Plane className="w-4 h-4" />;
      case 'Keyboard': return <Keyboard className="w-4 h-4" />;
      default: return <Layers className="w-4 h-4" />;
    }
  };

  const getCount = (catId: ProductCategory) => {
    if (catId === 'all') return products.length;
    return products.filter(p => p.category === catId).length;
  };

  return (
    <div id="category-pills-bar" className="py-4 border-b border-slate-800/80 bg-slate-950/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
          {CATEGORIES.map(cat => {
            const isSelected = filters.category === cat.id;
            const count = getCount(cat.id);
            return (
              <button
                key={cat.id}
                id={`pill-${cat.id}`}
                onClick={() => setFilters(prev => ({ ...prev, category: cat.id }))}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-bold shadow-md shadow-cyan-500/20 scale-[1.02]'
                    : 'bg-slate-900/80 text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-800'
                }`}
              >
                <span className={isSelected ? 'text-slate-950' : 'text-cyan-400'}>
                  {getCategoryIcon(cat.iconName)}
                </span>
                <span>{cat.label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                    isSelected ? 'bg-slate-950/20 text-slate-950 font-bold' : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
