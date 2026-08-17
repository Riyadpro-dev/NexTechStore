import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { 
  X, 
  Package, 
  CheckCircle2, 
  Clock, 
  Truck, 
  MapPin, 
  Calendar,
  ExternalLink,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';
import { Order } from '../types';
import { motion, AnimatePresence } from 'motion/react';

export const OrdersModal: React.FC = () => {
  const { isOrdersOpen, setIsOrdersOpen, orders, formatPrice } = useStore();
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  if (!isOrdersOpen) return null;

  const activeOrder = selectedOrder || orders[0];

  const steps = [
    { label: 'Order Placed', time: 'Aug 15, 10:24 AM', completed: true },
    { label: 'Payment Verified', time: 'Aug 15, 10:25 AM', completed: true },
    { label: 'Warehouse Packing', time: 'In Progress', completed: true },
    { label: 'Dispatched & On Route', time: 'Pending Delivery', completed: false },
    { label: 'Doorstep Delivered', time: 'Est. in 2-3 Days', completed: false },
  ];

  return (
    <AnimatePresence>
      <div id="orders-modal-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/85 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.2 }}
          id="orders-modal"
          className="relative w-full max-w-4xl bg-slate-900 border border-slate-700/80 rounded-3xl shadow-2xl overflow-hidden text-slate-100 max-h-[90vh] flex flex-col"
        >
          {/* Header */}
          <div className="px-6 py-4 border-b border-slate-800 bg-slate-950/80 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-cyan-500/20 text-cyan-400">
                <Package className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base font-bold font-display text-white">Order History & Live Tracking</h2>
                <p className="text-xs text-slate-400">Monitor dispatch, shipment, and warranty receipts</p>
              </div>
            </div>

            <button
              id="close-orders-modal-btn"
              onClick={() => setIsOrdersOpen(false)}
              className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="overflow-y-auto p-6 space-y-6">
            {orders.length === 0 ? (
              <div className="py-16 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center mx-auto text-slate-500">
                  <Package className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">No orders registered yet</h3>
                  <p className="text-xs text-slate-400 mt-1 max-w-xs mx-auto">
                    When you place an order with bKash, card, or cash on delivery, your tracking logs will appear here.
                  </p>
                </div>
                <button
                  onClick={() => setIsOrdersOpen(false)}
                  className="px-5 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs rounded-xl transition"
                >
                  Start Shopping
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                
                {/* Left: Orders List */}
                <div className="md:col-span-5 space-y-3">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Past Orders ({orders.length})
                  </p>
                  {orders.map(ord => (
                    <div
                      key={ord.id}
                      onClick={() => setSelectedOrder(ord)}
                      className={`p-3.5 rounded-2xl border cursor-pointer transition ${
                        activeOrder?.id === ord.id
                          ? 'bg-cyan-950/30 border-cyan-500/80 shadow'
                          : 'bg-slate-950/70 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="font-mono font-bold text-cyan-400">{ord.id}</span>
                        <span className="text-emerald-400 font-semibold uppercase text-[10px] bg-emerald-950 px-2 py-0.5 rounded border border-emerald-800">
                          {ord.status}
                        </span>
                      </div>
                      <p className="text-xs text-slate-300 font-medium">
                        {ord.items.length} items • {formatPrice(ord.total)}
                      </p>
                      <p className="text-[11px] text-slate-500 mt-1">
                        {new Date(ord.createdAt).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Right: Selected Order Detail & Live Timeline */}
                {activeOrder && (
                  <div className="md:col-span-7 space-y-5 bg-slate-950 p-5 rounded-2xl border border-slate-800">
                    <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                      <div>
                        <span className="text-[11px] text-slate-400">Tracking Code</span>
                        <p className="text-sm font-mono font-bold text-cyan-300">{activeOrder.trackingNumber}</p>
                      </div>
                      <div className="text-right">
                        <span className="text-[11px] text-slate-400">Expected Delivery</span>
                        <p className="text-xs font-semibold text-white">{activeOrder.estimatedDelivery}</p>
                      </div>
                    </div>

                    {/* Timeline Progression */}
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                        Live Delivery Progression
                      </p>
                      <div className="space-y-4 relative pl-6 border-l-2 border-slate-800 ml-2">
                        {steps.map((st, i) => (
                          <div key={i} className="relative">
                            <div
                              className={`absolute -left-[31px] top-0.5 w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                                st.completed
                                  ? 'bg-cyan-500 border-cyan-400 text-slate-950'
                                  : 'bg-slate-900 border-slate-700 text-transparent'
                              }`}
                            >
                              {st.completed && <CheckCircle2 className="w-3 h-3 text-slate-950" />}
                            </div>
                            <div>
                              <p className={`text-xs font-bold ${st.completed ? 'text-white' : 'text-slate-500'}`}>
                                {st.label}
                              </p>
                              <p className="text-[11px] text-slate-400">{st.time}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Customer details */}
                    <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800 text-xs space-y-1">
                      <div className="flex items-center gap-1.5 font-bold text-slate-200">
                        <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                        <span>Shipping Destination</span>
                      </div>
                      <p className="text-slate-300">
                        {activeOrder.customer.fullName} • {activeOrder.customer.phone}
                      </p>
                      <p className="text-slate-400">
                        {activeOrder.customer.address}, {activeOrder.customer.city}, {activeOrder.customer.country}
                      </p>
                    </div>

                    {/* Items */}
                    <div className="space-y-2">
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Items in this Package</p>
                      {activeOrder.items.map((item, idx) => (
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

                    {/* Total */}
                    <div className="flex justify-between items-center text-sm font-bold text-white pt-2 border-t border-slate-800">
                      <span>Total Paid:</span>
                      <span className="font-display text-cyan-400">{formatPrice(activeOrder.total)}</span>
                    </div>

                  </div>
                )}

              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
