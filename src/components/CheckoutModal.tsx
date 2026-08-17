import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { 
  X, 
  CheckCircle2, 
  ShieldCheck, 
  CreditCard, 
  Truck, 
  ArrowRight, 
  ArrowLeft, 
  Printer, 
  Package, 
  Smartphone,
  Coins,
  Copy,
  ExternalLink
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Order } from '../types';
import { motion, AnimatePresence } from 'motion/react';

export const CheckoutModal: React.FC = () => {
  const {
    isCheckoutOpen,
    setIsCheckoutOpen,
    cart,
    cartSubtotal,
    discountAmount,
    shippingFee,
    taxAmount,
    cartTotal,
    formatPrice,
    placeOrder,
    activePromo,
    setIsOrdersOpen,
    addToast
  } = useStore();

  const [step, setStep] = useState<'shipping' | 'payment' | 'success'>('shipping');
  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);

  // Form states
  const [formData, setFormData] = useState({
    fullName: 'Riyad Hasan',
    email: 'hriyad007@gmail.com',
    phone: '+880 1712 345678',
    address: 'House 42, Road 11, Banani Block D',
    city: 'Dhaka',
    postalCode: '1213',
    country: 'Bangladesh',
  });

  const [paymentMethod, setPaymentMethod] = useState<Order['paymentMethod']>('bkash');
  const [bkashNumber, setBkashNumber] = useState('01712345678');
  const [trxId, setTrxId] = useState('TRX9827419');

  if (!isCheckoutOpen) return null;

  const handleNextToPayment = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('payment');
  };

  const handleCompleteOrder = () => {
    const newOrder = placeOrder(formData, paymentMethod);
    setCompletedOrder(newOrder);
    setStep('success');

    // Trigger celebration confetti
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#06b6d4', '#3b82f6', '#8b5cf6', '#10b981'],
      });
    } catch (e) {
      // ignore
    }
  };

  const handlePrintReceipt = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      <div id="checkout-modal-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/85 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.2 }}
          id="checkout-modal"
          className="relative w-full max-w-3xl bg-slate-900 border border-slate-700/80 rounded-3xl shadow-2xl overflow-hidden text-slate-100 max-h-[90vh] flex flex-col"
        >
          {/* Header */}
          <div className="px-6 py-4 border-b border-slate-800 bg-slate-950/80 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-cyan-500/20 text-cyan-400">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base font-bold font-display text-white">
                  {step === 'success' ? 'Order Confirmed!' : 'Secure Express Checkout'}
                </h2>
                <p className="text-xs text-slate-400">
                  {step === 'shipping' && 'Step 1 of 2: Shipping & Delivery Info'}
                  {step === 'payment' && 'Step 2 of 2: Payment Verification'}
                  {step === 'success' && 'Receipt & Live Delivery Tracking'}
                </p>
              </div>
            </div>

            <button
              id="close-checkout-modal-btn"
              onClick={() => {
                setIsCheckoutOpen(false);
                setStep('shipping');
              }}
              className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body Content */}
          <div className="overflow-y-auto p-6 space-y-6">
            
            {/* STEP 1: Shipping Address */}
            {step === 'shipping' && (
              <form onSubmit={handleNextToPayment} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-500"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1.5">
                      Email Address (For Invoices) *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-500"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-500"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1.5">
                      City / District *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-500"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1.5">
                      Street Address & Apt / Office Suite *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-500"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1.5">
                      Postal Code / Zip
                    </label>
                    <input
                      type="text"
                      value={formData.postalCode}
                      onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-500"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1.5">
                      Country
                    </label>
                    <input
                      type="text"
                      value={formData.country}
                      onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                </div>

                {/* Order Review Box */}
                <div className="p-4 bg-slate-950/80 rounded-2xl border border-slate-800 space-y-2">
                  <div className="flex justify-between text-xs text-slate-400">
                    <span>Items Total ({cart.length} gadgets)</span>
                    <span className="font-mono text-white">{formatPrice(cartSubtotal)}</span>
                  </div>
                  {discountAmount > 0 && (
                    <div className="flex justify-between text-xs text-emerald-400">
                      <span>Discount ({activePromo})</span>
                      <span className="font-mono">-{formatPrice(discountAmount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-xs text-slate-400">
                    <span>Shipping Fee</span>
                    <span className="font-mono text-white">
                      {shippingFee === 0 ? 'FREE' : formatPrice(shippingFee)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm font-bold text-white pt-2 border-t border-slate-800">
                    <span>Amount Payable</span>
                    <span className="font-display text-cyan-400">{formatPrice(cartTotal)}</span>
                  </div>
                </div>

                <button
                  type="submit"
                  id="checkout-to-payment-btn"
                  className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-extrabold py-3.5 rounded-xl transition shadow-lg shadow-cyan-500/25 active:scale-98 cursor-pointer"
                >
                  <span>Continue to Payment</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}

            {/* STEP 2: Payment Method */}
            {step === 'payment' && (
              <div className="space-y-6">
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-3">
                    Choose Payment Gateway
                  </label>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {/* bKash */}
                    <div
                      onClick={() => setPaymentMethod('bkash')}
                      className={`p-3.5 rounded-2xl border cursor-pointer transition flex items-center gap-3 ${
                        paymentMethod === 'bkash'
                          ? 'bg-pink-950/30 border-pink-500 text-white shadow'
                          : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:bg-slate-950'
                      }`}
                    >
                      <div className="w-9 h-9 rounded-xl bg-pink-600 text-white font-bold flex items-center justify-center shrink-0">
                        bK
                      </div>
                      <div>
                        <p className="text-xs font-bold text-white">bKash Instant Gateway</p>
                        <p className="text-[10px] text-pink-300">0% transaction charge</p>
                      </div>
                    </div>

                    {/* Nagad */}
                    <div
                      onClick={() => setPaymentMethod('nagad')}
                      className={`p-3.5 rounded-2xl border cursor-pointer transition flex items-center gap-3 ${
                        paymentMethod === 'nagad'
                          ? 'bg-orange-950/30 border-orange-500 text-white shadow'
                          : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:bg-slate-950'
                      }`}
                    >
                      <div className="w-9 h-9 rounded-xl bg-orange-600 text-white font-bold flex items-center justify-center shrink-0">
                        Ng
                      </div>
                      <div>
                        <p className="text-xs font-bold text-white">Nagad Digital Payment</p>
                        <p className="text-[10px] text-orange-300">Instant verification</p>
                      </div>
                    </div>

                    {/* Card */}
                    <div
                      onClick={() => setPaymentMethod('card')}
                      className={`p-3.5 rounded-2xl border cursor-pointer transition flex items-center gap-3 ${
                        paymentMethod === 'card'
                          ? 'bg-cyan-950/30 border-cyan-500 text-white shadow'
                          : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:bg-slate-950'
                      }`}
                    >
                      <div className="w-9 h-9 rounded-xl bg-cyan-600 text-slate-950 font-bold flex items-center justify-center shrink-0">
                        <CreditCard className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-white">Credit / Debit Cards</p>
                        <p className="text-[10px] text-cyan-300">Visa, Mastercard, Amex</p>
                      </div>
                    </div>

                    {/* Cash on Delivery */}
                    <div
                      onClick={() => setPaymentMethod('cod')}
                      className={`p-3.5 rounded-2xl border cursor-pointer transition flex items-center gap-3 ${
                        paymentMethod === 'cod'
                          ? 'bg-emerald-950/30 border-emerald-500 text-white shadow'
                          : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:bg-slate-950'
                      }`}
                    >
                      <div className="w-9 h-9 rounded-xl bg-emerald-600 text-slate-950 font-bold flex items-center justify-center shrink-0">
                        <Truck className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-white">Cash on Doorstep Delivery</p>
                        <p className="text-[10px] text-emerald-300">Pay upon unboxing inspection</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Simulated Payment Verification details */}
                {(paymentMethod === 'bkash' || paymentMethod === 'nagad') && (
                  <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-3 text-xs">
                    <p className="text-slate-300">
                      Send <strong className="text-cyan-400">{formatPrice(cartTotal)}</strong> to Merchant Wallet Number <strong className="text-pink-400 font-mono">01799-887766</strong> (Option: Make Payment).
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="text-[11px] text-slate-400 block mb-1">Your Account Number</label>
                        <input
                          type="text"
                          value={bkashNumber}
                          onChange={(e) => setBkashNumber(e.target.value)}
                          className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] text-slate-400 block mb-1">Transaction ID (TrxID)</label>
                        <input
                          type="text"
                          value={trxId}
                          onChange={(e) => setTrxId(e.target.value)}
                          className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white font-mono uppercase"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Actions */}
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setStep('shipping')}
                    className="px-4 py-3 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold rounded-xl transition flex items-center gap-1.5"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>

                  <button
                    id="complete-order-btn"
                    onClick={handleCompleteOrder}
                    className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-extrabold py-3.5 rounded-xl transition shadow-lg shadow-emerald-500/25 active:scale-98 cursor-pointer"
                  >
                    <CheckCircle2 className="w-5 h-5 text-slate-950" />
                    <span>Confirm Order ({formatPrice(cartTotal)})</span>
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: Order Success Confirmation */}
            {step === 'success' && completedOrder && (
              <div className="space-y-6 text-center">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto ring-8 ring-emerald-500/10">
                  <CheckCircle2 className="w-9 h-9" />
                </div>

                <div>
                  <h3 className="text-xl font-bold font-display text-white">
                    Thank You for Your Order!
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">
                    Your flagship hardware order has been registered and is being prepared for dispatch.
                  </p>
                </div>

                {/* Order Details Card */}
                <div className="p-5 bg-slate-950 rounded-2xl border border-slate-800 text-left space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-800">
                    <div>
                      <span className="text-[11px] text-slate-500">Order Reference</span>
                      <p className="text-sm font-mono font-bold text-white">{completedOrder.id}</p>
                    </div>
                    <div>
                      <span className="text-[11px] text-slate-500">Tracking Code</span>
                      <p className="text-sm font-mono font-bold text-cyan-400">{completedOrder.trackingNumber}</p>
                    </div>
                    <div>
                      <span className="text-[11px] text-slate-500">Estimated Arrival</span>
                      <p className="text-sm font-semibold text-emerald-400">{completedOrder.estimatedDelivery}</p>
                    </div>
                  </div>

                  {/* Items List in Receipt */}
                  <div className="space-y-2">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Purchased Items</p>
                    {completedOrder.items.map((item, idx) => (
                      <div key={idx} className="flex items-center justify-between text-xs py-1 border-b border-slate-900">
                        <div className="flex items-center gap-2">
                          <img src={item.image} alt="" className="w-8 h-8 rounded-lg object-cover bg-slate-900" referrerPolicy="no-referrer" />
                          <div>
                            <p className="font-semibold text-white">{item.name}</p>
                            {item.variantInfo && <p className="text-[10px] text-slate-400">{item.variantInfo}</p>}
                          </div>
                        </div>
                        <span className="font-mono text-cyan-400">
                          {item.quantity}x {formatPrice(item.price)}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Totals */}
                  <div className="pt-2 text-xs space-y-1">
                    <div className="flex justify-between text-slate-400">
                      <span>Subtotal:</span>
                      <span className="font-mono">{formatPrice(completedOrder.subtotal)}</span>
                    </div>
                    {completedOrder.discount > 0 && (
                      <div className="flex justify-between text-emerald-400">
                        <span>Discount:</span>
                        <span className="font-mono">-{formatPrice(completedOrder.discount)}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-sm font-bold text-white pt-1 border-t border-slate-800">
                      <span>Total Paid:</span>
                      <span className="font-display text-cyan-400">{formatPrice(completedOrder.total)}</span>
                    </div>
                  </div>
                </div>

                {/* Post Order Action Buttons */}
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <button
                    onClick={handlePrintReceipt}
                    className="flex items-center gap-1.5 px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold rounded-xl border border-slate-700 transition"
                  >
                    <Printer className="w-4 h-4" />
                    <span>Print Invoice</span>
                  </button>

                  <button
                    onClick={() => {
                      setIsCheckoutOpen(false);
                      setIsOrdersOpen(true);
                    }}
                    className="flex items-center gap-1.5 px-5 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-extrabold rounded-xl transition shadow"
                  >
                    <Package className="w-4 h-4" />
                    <span>Track in Order History</span>
                  </button>
                </div>
              </div>
            )}

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
