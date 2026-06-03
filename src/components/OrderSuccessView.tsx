import React from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import { CheckCircle2, ShoppingBag, ArrowRight, Download, Cpu, Calendar } from 'lucide-react';
import { motion } from 'motion/react';

export const OrderSuccessView: React.FC = () => {
  const { navigateTo, selectedAgentId } = useMarketplace(); // ID passed as slot reference parameter
  const orderId = selectedAgentId || `NEX-${Math.floor(100000 + Math.random() * 900000)}`;

  return (
    <div className="py-16 text-center max-w-md mx-auto space-y-8 animate-fadeIn">
      {/* Glow check visual */}
      <div className="relative w-24 h-24 mx-auto">
        <div className="absolute inset-0 bg-emerald-500/20 rounded-full blur-xl animate-pulse-slow"></div>
        <div className="w-24 h-24 rounded-full bg-emerald-950/30 border border-emerald-500/30 flex items-center justify-center text-emerald-400 relative z-10 shadow-[0_0_25px_rgba(16,185,129,0.2)]">
          <CheckCircle2 className="w-12 h-12" />
        </div>
      </div>

      {/* Texts of accomplishment */}
      <div className="space-y-2">
        <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 font-bold bg-emerald-950/40 border border-emerald-900/35 px-3 py-1 rounded-full px-3 py-0.5 tracking-wide">
          LICENSING TRANSACTION SETTLED
        </span>
        <h1 className="font-sans font-bold text-2xl md:text-3xl text-white">Purchase Confirmed!</h1>
        <p className="text-xs text-gray-400 font-sans leading-relaxed">
          Your credit pipelines checked out securely. The pre-engineered blueprint packages and setup documentation guides are now calibrated to your developer portal.
        </p>
      </div>

      {/* Invoice receipt detailing mock cards */}
      <div className="p-5 rounded-2xl bg-[#090f1cf2] border border-white/5 space-y-3 font-mono text-[11px] text-left">
        <div className="flex justify-between border-b border-white/5 pb-2">
          <span className="text-gray-500">Receipt Docket:</span>
          <span className="text-[#00f3ff] font-bold">{orderId}</span>
        </div>
        <div className="flex justify-between border-b border-white/5 pb-2">
          <span className="text-gray-500">Calibrated Date:</span>
          <span className="text-white">{new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-500">Settled Account:</span>
          <span className="text-gray-300 font-sans uppercase">Pro Active Sandbox Gateway</span>
        </div>
      </div>

      {/* Action coordinates */}
      <div className="space-y-3 pt-4">
        <button
          id="success-action-my-purchases"
          onClick={() => navigateTo('my-purchases')}
          className="w-full py-3 rounded-xl font-bold font-sans text-xs text-black bg-gradient-to-r from-cyan-400 to-[#00f3ff] shadow-[0_0_15px_rgba(0,243,255,0.3)] hover:shadow-[0_0_25px_rgba(0,243,255,0.5)] cursor-pointer text-center flex items-center justify-center gap-2 hover:scale-[1.01] transition-transform"
        >
          <Download className="w-4 h-4" />
          <span>Access Blueprints & Downloads</span>
        </button>

        <button
          onClick={() => navigateTo('discover')}
          className="w-full py-2.5 rounded-xl font-semibold font-sans text-xs border border-white/10 bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all cursor-pointer flex items-center justify-center gap-1.5"
        >
          <span>Return to Marketplace Hub</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
