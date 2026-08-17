import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { 
  Send, 
  MapPin, 
  Phone, 
  Mail, 
  ShieldCheck, 
  Sparkles, 
  CheckCircle2, 
  Globe 
} from 'lucide-react';

export const Footer: React.FC = () => {
  const { addToast } = useStore();
  const [emailInput, setEmailInput] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput.trim()) return;
    setSubscribed(true);
    addToast('Subscribed!', 'Use coupon code NEXTECH50 for $50 / ৳6,000 off your first flagship order!', 'success');
  };

  return (
    <footer id="main-store-footer" className="bg-slate-950 border-t border-slate-800 text-slate-400 text-xs">
      
      {/* Top Newsletter & Promo Banner */}
      <div className="border-b border-slate-900 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 text-cyan-400 font-bold">
              <Sparkles className="w-4 h-4" />
              <span>Join the NexTech Hardware VIP Club</span>
            </div>
            <p className="text-white text-lg font-display font-bold">
              Unlock Exclusive Launch Discounts & Early Access to RTX 50-Series & M4 Drops
            </p>
            <p className="text-slate-400 text-xs">
              Subscribe now and receive an instant 15% discount coupon on your first order.
            </p>
          </div>

          <div className="w-full md:w-auto max-w-md">
            {subscribed ? (
              <div className="flex items-center gap-2 p-3 bg-emerald-950/80 border border-emerald-800/80 rounded-xl text-emerald-300 font-semibold">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>Coupon code <strong className="text-white font-mono">NEXTECH50</strong> has been applied to your session!</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  required
                  placeholder="Enter your email address..."
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  className="bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-500 flex-1"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold rounded-xl transition shadow cursor-pointer shrink-0"
                >
                  Join VIP
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-500 to-indigo-600 flex items-center justify-center font-display font-black text-slate-950 text-sm">
                NX
              </div>
              <span className="text-base font-bold font-display text-white">NexTech Store</span>
            </div>
            <p className="text-slate-400 leading-relaxed max-w-sm">
              Your authorized destination for cutting-edge flagship laptops, AI smartphones, spatial acoustic hardware, and bespoke PC components with genuine manufacturer warranties.
            </p>
            <div className="space-y-1.5 text-slate-300">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span>Level 4, Block D, Banani 11, Dhaka 1213, Bangladesh</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span>+880 1700-NEXTECH (Hotline 9 AM - 10 PM)</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span>support@nextechstore.com</span>
              </div>
            </div>
          </div>

          {/* Quick Categories */}
          <div className="space-y-3">
            <p className="font-bold text-white uppercase tracking-wider text-xs">Categories</p>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-cyan-400 transition">Apple M4 MacBooks</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition">Galaxy S25 Ultra 5G</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition">GeForce RTX 5090 GPUs</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition">Sony & Bose ANC Audio</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition">Steam Deck OLED Handheld</a></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div className="space-y-3">
            <p className="font-bold text-white uppercase tracking-wider text-xs">Customer Care</p>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-cyan-400 transition">Live Order Tracking</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition">Official Warranty Claims</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition">30-Day Doorstep Returns</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition">EMI & Corporate Financing</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition">NexBot AI Hardware Advisory</a></li>
            </ul>
          </div>

          {/* Physical Stores */}
          <div className="space-y-3">
            <p className="font-bold text-white uppercase tracking-wider text-xs">Store Locations</p>
            <ul className="space-y-2">
              <li><span className="text-white font-medium">Dhaka:</span> Banani 11 & Bashundhara City</li>
              <li><span className="text-white font-medium">Chittagong:</span> GEC Circle Flagship</li>
              <li><span className="text-white font-medium">Sylhet:</span> Kumarpara Tech Hub</li>
              <li><span className="text-white font-medium">Global Hub:</span> San Francisco, CA</li>
            </ul>
          </div>

        </div>

        {/* Payment Methods & Bottom Bar */}
        <div className="pt-8 mt-8 border-t border-slate-900 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500">
            © 2026 NexTech Store Inc. All rights reserved. Precision engineering for tech enthusiasts.
          </p>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] text-slate-500 mr-2">Accepted Payment Options:</span>
            <span className="px-2 py-1 bg-pink-950/60 border border-pink-800/60 text-pink-400 rounded text-[10px] font-bold">bKash</span>
            <span className="px-2 py-1 bg-orange-950/60 border border-orange-800/60 text-orange-400 rounded text-[10px] font-bold">Nagad</span>
            <span className="px-2 py-1 bg-slate-900 border border-slate-800 text-cyan-400 rounded text-[10px] font-bold">Visa / MC</span>
            <span className="px-2 py-1 bg-emerald-950/60 border border-emerald-800/60 text-emerald-400 rounded text-[10px] font-bold">Cash on Delivery</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
