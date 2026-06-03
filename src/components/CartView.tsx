import React, { useState } from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import { AGENTS } from '../data';
import { renderAgentIcon } from './DiscoverView';
import { 
  Trash2, 
  ArrowLeft, 
  ShoppingBag, 
  ChevronRight, 
  Tag, 
  ShieldCheck, 
  CheckCircle,
  Percent
} from 'lucide-react';

export const CartView: React.FC = () => {
  const { cart, removeFromCart, navigateTo } = useMarketplace();
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoDiscount, setPromoDiscount] = useState(0); // decimal e.g. 0.20 for 20%
  const [promoError, setPromoError] = useState('');

  const cartAgents = AGENTS.filter(agent => cart.includes(agent.id));
  
  const subtotal = cartAgents.reduce((sum, item) => sum + item.price, 0);
  const discountAmount = subtotal * promoDiscount;
  const total = subtotal - discountAmount;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    setPromoError('');
    if (promoCode.trim().toUpperCase() === 'NEXUS20') {
      setPromoDiscount(0.20);
      setPromoApplied(true);
    } else if (promoCode.trim().toUpperCase() === 'FREEAGENT') {
      setPromoDiscount(1.0);
      setPromoApplied(true);
    } else {
      setPromoError('Invalid coupon! Try code: "NEXUS20" for 20% off.');
    }
  };

  const handleGoToCheckout = () => {
    // Save coupon metadata into payment flow if they applied any
    navigateTo('checkout');
  };

  if (cartAgents.length === 0) {
    return (
      <div className="text-center py-24 space-y-6 max-w-sm mx-auto">
        <div className="w-16 h-16 bg-[#00f3ff]/5 border border-[#00f3ff]/20 rounded-full flex items-center justify-center text-cyan-400 mx-auto">
          <ShoppingBag className="w-8 h-8 animate-bounce-slow" />
        </div>
        <div className="space-y-1.5">
          <h3 className="font-sans font-bold text-lg text-white">Your Cart is Vacant</h3>
          <p className="text-xs text-gray-500 font-sans leading-relaxed">
            There are no precompiled blueprint systems in your checkout buffers.
          </p>
        </div>
        <button
          onClick={() => navigateTo('explore')}
          className="w-full py-2.5 rounded-xl font-bold text-xs bg-gradient-to-r from-cyan-400 to-[#00f3ff] text-black cursor-pointer shadow-[0_0_15px_rgba(0,243,255,0.2)] hover:shadow-[0_0_20px_rgba(0,243,255,0.4)] transition-all"
        >
          Explore Catalog Directory
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-32 text-left">
      <div className="border-b border-white/5 pb-4">
        <h1 className="font-sans font-bold text-3xl text-white">Review checkout buffers</h1>
        <p className="text-xs text-gray-400 font-sans mt-0.5">
          Review systems listed for integration license.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left hand details cart listings */}
        <div className="lg:col-span-8 space-y-4">
          {cartAgents.map((agent) => (
            <div 
              key={agent.id}
              className="p-5 rounded-2xl bg-[#090f1cf2] border border-white/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
            >
              <div className="flex items-center gap-4 flex-1">
                {renderAgentIcon(agent.iconName, agent.iconColor)}
                <div className="space-y-1.5 text-left">
                  <span className="text-[9px] font-mono uppercase text-sky-400 bg-sky-950/20 px-2 py-0.5 rounded">
                    {agent.category}
                  </span>
                  <h3 className="font-sans font-bold text-base text-white">{agent.name}</h3>
                  <p className="text-xs text-gray-400 font-sans line-clamp-1">{agent.tagline}</p>
                </div>
              </div>

              <div className="flex items-center gap-6 self-stretch sm:self-auto justify-between sm:justify-end border-t sm:border-t-0 border-white/5 pt-3 sm:pt-0">
                <div className="font-mono font-bold text-base text-white">
                  ${agent.price}
                </div>
                <button
                  id={`cart-remove-item-${agent.id}`}
                  onClick={() => removeFromCart(agent.id)}
                  className="p-2 text-gray-500 hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-all cursor-pointer border border-transparent hover:border-red-500/20"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}

          {/* Quick back navigator button */}
          <button 
            onClick={() => navigateTo('explore')}
            className="flex items-center gap-1.5 text-xs text-[#00f3ff] font-mono hover:underline cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>KEEP BROWSING BLUEPRINTS</span>
          </button>
        </div>

        {/* Right hand invoice summary specs card */}
        <div className="lg:col-span-4 bg-[#090f1cf2] border border-[#00f3ff]/15 rounded-2xl p-6 space-y-6 shadow-[0_0_20px_rgba(0,243,255,0.03)]">
          <h3 className="font-sans font-bold text-base text-white">Invoice Summary</h3>

          {/* Calculated figures lists */}
          <div className="space-y-3 font-sans text-xs border-b border-white/5 pb-4">
            <div className="flex justify-between text-gray-400">
              <span>Template License Base ({cartAgents.length})</span>
              <span className="font-mono text-white">${subtotal}</span>
            </div>
            {promoApplied && (
              <div className="flex justify-between text-emerald-400 font-semibold animate-fadeIn bg-emerald-950/20 border border-emerald-900/25 p-2 rounded-lg">
                <span className="flex items-center gap-1">
                  <Percent className="w-3.5 h-3.5" />
                  <span>Promo Coupon Discount</span>
                </span>
                <span className="font-mono">-${discountAmount.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between text-gray-400">
              <span>Development Sandboxes hosting</span>
              <span className="font-mono text-emerald-400 font-bold uppercase">Included free</span>
            </div>
          </div>

          <div className="flex justify-between items-baseline font-sans">
            <span className="font-bold text-sm text-white">Estimated licensing Cost</span>
            <span className="text-2xl font-mono font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400 shadow-sm">
              ${total.toFixed(2)}
            </span>
          </div>

          {/* Promo code fields Form */}
          <form onSubmit={handleApplyPromo} className="space-y-2">
            <label className="text-[10px] uppercase font-mono tracking-widest text-gray-500 font-bold block text-left">Coupon Voucher Code</label>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="e.g. NEXUS20"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                disabled={promoApplied}
                className="flex-1 bg-[#080d19] text-white px-3 py-2 rounded-lg text-xs font-mono border border-white/5 focus:border-[#00f3ff]/50 focus:outline-none uppercase disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={promoApplied || !promoCode.trim()}
                className="px-4 py-2 bg-white/5 border border-white/10 hover:border-white/20 text-white rounded-lg text-xs font-mono uppercase cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Apply code
              </button>
            </div>
            
            {promoError && <p className="text-[10px] font-mono text-rose-500 mt-1">{promoError}</p>}
            {promoApplied && (
              <p className="text-[10px] font-mono text-emerald-400 mt-1 flex items-center gap-1">
                <CheckCircle className="w-3 h-3" />
                <span>Coupon successfully calibrated! Coupon rates applied.</span>
              </p>
            )}
          </form>

          {/* Security policy assurances */}
          <div className="p-3.5 rounded-xl bg-cyan-950/20 border border-cyan-900/35 flex items-start gap-3">
            <ShieldCheck className="w-4 h-4 text-cyan-400 mt-0.5" />
            <div className="font-sans text-[10px] text-gray-400 leading-normal text-left">
              <span className="text-white font-medium block">Verified Security standards</span>
              You have active sandbox parameters on the Pro Plan. Complete layout transactions bypass standard merchant processors.
            </div>
          </div>

          <button
            id="cart-proceed-to-checkout"
            onClick={handleGoToCheckout}
            className="w-full py-3 rounded-xl font-bold text-xs text-black bg-gradient-to-r from-cyan-400 to-sky-400 shadow-[0_0_15px_rgba(0,243,255,0.3)] hover:shadow-[0_0_25px_rgba(0,243,255,0.5)] cursor-pointer text-center"
          >
            Coordinate Checkout Process
          </button>
        </div>
      </div>
    </div>
  );
};
