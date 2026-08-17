import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { 
  X, 
  Sparkles, 
  Laptop, 
  Smartphone, 
  Gamepad2, 
  Headphones, 
  Cpu, 
  Check, 
  ArrowRight, 
  RotateCcw,
  Zap,
  Star,
  ShoppingCart
} from 'lucide-react';
import { Product, ProductCategory } from '../types';
import { motion, AnimatePresence } from 'motion/react';

export const TechAdvisorModal: React.FC = () => {
  const {
    isAdvisorOpen,
    setIsAdvisorOpen,
    products,
    formatPrice,
    addToCart,
    setQuickViewProduct
  } = useStore();

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [deviceType, setDeviceType] = useState<ProductCategory>('laptops');
  const [useCase, setUseCase] = useState<'coding' | 'gaming' | 'creative' | 'travel' | 'audiophile'>('coding');
  const [budgetTier, setBudgetTier] = useState<'budget' | 'mid' | 'flagship'>('flagship');

  if (!isAdvisorOpen) return null;

  // Filter recommendations based on answers
  const getRecommendations = (): Product[] => {
    let list = products.filter(p => {
      if (deviceType === 'laptops') return p.category === 'laptops';
      if (deviceType === 'smartphones') return p.category === 'smartphones';
      if (deviceType === 'gaming') return p.category === 'gaming' || p.category === 'components';
      if (deviceType === 'audio') return p.category === 'audio';
      return true;
    });

    if (budgetTier === 'budget') {
      list = list.sort((a, b) => a.price - b.price);
    } else if (budgetTier === 'flagship') {
      list = list.sort((a, b) => b.price - a.price);
    } else {
      list = list.filter(p => p.price >= 300 && p.price <= 1500);
    }

    return list.slice(0, 3);
  };

  const recommended = getRecommendations();

  const handleReset = () => {
    setStep(1);
    setDeviceType('laptops');
    setUseCase('coding');
    setBudgetTier('flagship');
  };

  return (
    <AnimatePresence>
      <div id="tech-advisor-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/85 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.2 }}
          id="tech-advisor-modal"
          className="relative w-full max-w-2xl bg-slate-900 border border-indigo-500/40 rounded-3xl shadow-2xl overflow-hidden text-slate-100 max-h-[90vh] flex flex-col"
        >
          {/* Header */}
          <div className="px-6 py-4 border-b border-slate-800 bg-gradient-to-r from-indigo-950/80 via-slate-950/80 to-purple-950/80 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
                <Sparkles className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <h2 className="text-base font-bold font-display text-white flex items-center gap-2">
                  <span>NexBot AI Tech Advisor</span>
                  <span className="text-[10px] bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 px-2 py-0.5 rounded-full font-sans font-bold">
                    Interactive Wizard
                  </span>
                </h2>
                <p className="text-xs text-slate-400">Answer 3 quick questions to discover your ideal hardware setup</p>
              </div>
            </div>

            <button
              id="close-advisor-btn"
              onClick={() => setIsAdvisorOpen(false)}
              className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="overflow-y-auto p-6 space-y-6">
            
            {/* Step Indicators */}
            <div className="flex items-center justify-center gap-2">
              {[1, 2, 3, 4].map(s => (
                <div
                  key={s}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    step === s
                      ? 'w-8 bg-indigo-500'
                      : step > s
                      ? 'w-4 bg-emerald-500'
                      : 'w-4 bg-slate-800'
                  }`}
                />
              ))}
            </div>

            {/* STEP 1: Device Type */}
            {step === 1 && (
              <div className="space-y-4">
                <div className="text-center">
                  <h3 className="text-lg font-bold text-white">What gadget are you looking to upgrade?</h3>
                  <p className="text-xs text-slate-400 mt-1">Select your target tech category</p>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  {[
                    { id: 'laptops', label: 'Laptops & Workstations', icon: <Laptop className="w-5 h-5" />, desc: 'M4 MacBooks, ROG Zephyrus' },
                    { id: 'smartphones', label: 'Flagship Smartphone', icon: <Smartphone className="w-5 h-5" />, desc: 'S25 Ultra, iPhone 16 Pro Max' },
                    { id: 'gaming', label: 'Gaming & GPU Hardware', icon: <Gamepad2 className="w-5 h-5" />, desc: 'Steam Deck OLED, RTX 5090' },
                    { id: 'audio', label: 'Acoustics & Headphones', icon: <Headphones className="w-5 h-5" />, desc: 'Sony WH-1000XM5, Bose Ultra' },
                  ].map(item => (
                    <button
                      key={item.id}
                      onClick={() => {
                        setDeviceType(item.id as ProductCategory);
                        setStep(2);
                      }}
                      className="p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-indigo-500/60 hover:bg-slate-900 transition text-left group cursor-pointer"
                    >
                      <div className="text-indigo-400 group-hover:scale-110 transition-transform mb-2">
                        {item.icon}
                      </div>
                      <p className="text-sm font-bold text-white">{item.label}</p>
                      <p className="text-[11px] text-slate-400 mt-0.5">{item.desc}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* STEP 2: Use Case */}
            {step === 2 && (
              <div className="space-y-4">
                <div className="text-center">
                  <h3 className="text-lg font-bold text-white">What is your primary everyday use case?</h3>
                  <p className="text-xs text-slate-400 mt-1">Tailors the compute power, display, and battery specs</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {[
                    { id: 'coding', label: 'Software Engineering & AI Dev', desc: 'Heavy multitasking, docker containers, compiling' },
                    { id: 'gaming', label: 'Competitive Esports & 4K Raytracing', desc: 'Maximum FPS, high-refresh OLED, low latency' },
                    { id: 'creative', label: 'Video Editing & 3D Render', desc: 'Color-accurate DCI-P3 display, fast NVMe, GPU' },
                    { id: 'travel', label: 'Portability & All-Day Battery', desc: 'Thin lightweight chassis, 20+ hr battery runtime' },
                  ].map(item => (
                    <button
                      key={item.id}
                      onClick={() => {
                        setUseCase(item.id as any);
                        setStep(3);
                      }}
                      className="p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-indigo-500/60 hover:bg-slate-900 transition text-left group cursor-pointer"
                    >
                      <p className="text-sm font-bold text-white">{item.label}</p>
                      <p className="text-[11px] text-slate-400 mt-1">{item.desc}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* STEP 3: Budget Tier */}
            {step === 3 && (
              <div className="space-y-4">
                <div className="text-center">
                  <h3 className="text-lg font-bold text-white">Select your budget comfort zone</h3>
                  <p className="text-xs text-slate-400 mt-1">We balance performance per dollar</p>
                </div>

                <div className="grid grid-cols-3 gap-3 pt-2">
                  {[
                    { id: 'budget', label: 'Value & Entry', range: 'Under $500 / ৳60k', desc: 'Best essentials & bang for buck' },
                    { id: 'mid', label: 'Mid-Tier Sweetspot', range: '$500 - $1,500 / ৳180k', desc: 'Balanced pro performance' },
                    { id: 'flagship', label: 'Ultimate Flagship', range: '$1,500+ / ৳200k+', desc: 'Zero compromise top tier' },
                  ].map(item => (
                    <button
                      key={item.id}
                      onClick={() => {
                        setBudgetTier(item.id as any);
                        setStep(4);
                      }}
                      className="p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-indigo-500/60 hover:bg-slate-900 transition text-center group cursor-pointer"
                    >
                      <p className="text-xs font-bold text-white">{item.label}</p>
                      <p className="text-xs font-bold font-mono text-cyan-400 my-1">{item.range}</p>
                      <p className="text-[10px] text-slate-400">{item.desc}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* STEP 4: Results Showcase */}
            {step === 4 && (
              <div className="space-y-5">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <div>
                    <h3 className="text-base font-bold text-white flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-indigo-400" />
                      <span>NexBot Personalized Recommendations</span>
                    </h3>
                    <p className="text-xs text-slate-400">Curated specifically for your workflow</p>
                  </div>

                  <button
                    onClick={handleReset}
                    className="flex items-center gap-1 text-xs text-slate-400 hover:text-white transition"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Retake Quiz</span>
                  </button>
                </div>

                <div className="space-y-3">
                  {recommended.map(prod => (
                    <div
                      key={prod.id}
                      className="p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-indigo-500/40 transition flex flex-col sm:flex-row items-center gap-4"
                    >
                      <img
                        src={prod.image}
                        alt={prod.name}
                        onClick={() => {
                          setIsAdvisorOpen(false);
                          setQuickViewProduct(prod);
                        }}
                        className="w-20 h-20 object-cover rounded-xl bg-slate-900 border border-slate-800 shrink-0 cursor-pointer"
                        referrerPolicy="no-referrer"
                      />

                      <div className="flex-1 min-w-0 text-center sm:text-left">
                        <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider bg-indigo-950/60 px-2 py-0.5 rounded border border-indigo-800/40">
                          {prod.brand} • {prod.specs[0]?.value}
                        </span>
                        <h4
                          onClick={() => {
                            setIsAdvisorOpen(false);
                            setQuickViewProduct(prod);
                          }}
                          className="text-sm font-bold text-white mt-1 line-clamp-1 hover:text-cyan-400 cursor-pointer"
                        >
                          {prod.name}
                        </h4>
                        <p className="text-xs text-slate-400 line-clamp-1 mt-0.5">{prod.shortTagline}</p>
                        <div className="flex items-center justify-center sm:justify-start gap-2 mt-1">
                          <span className="text-sm font-bold font-display text-white">
                            {formatPrice(prod.price)}
                          </span>
                          <span className="text-xs text-amber-400 flex items-center gap-1">
                            <Star className="w-3 h-3 fill-amber-400" /> {prod.rating}
                          </span>
                        </div>
                      </div>

                      <div className="flex sm:flex-col gap-2 shrink-0 w-full sm:w-auto">
                        <button
                          onClick={() => {
                            setIsAdvisorOpen(false);
                            setQuickViewProduct(prod);
                          }}
                          className="flex-1 sm:flex-none px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl border border-slate-700 transition"
                        >
                          Full Specs
                        </button>
                        <button
                          onClick={() => addToCart(prod, 1)}
                          className="flex-1 sm:flex-none flex items-center justify-center gap-1 px-4 py-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold rounded-xl transition shadow"
                        >
                          <ShoppingCart className="w-3.5 h-3.5" />
                          <span>Buy Now</span>
                        </button>
                      </div>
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
