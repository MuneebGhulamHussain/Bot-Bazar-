import React from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import { 
  Compass, 
  Layers, 
  Cpu, 
  Blocks, 
  Activity, 
  Settings, 
  Heart, 
  Info, 
  Mail, 
  ShieldCheck, 
  Star,
  Users
} from 'lucide-react';

export const Sidebar: React.FC = () => {
  const { activeView, navigateTo, cart, favorites, myPurchases } = useMarketplace();

  const mainNavItems = [
    { id: 'discover', label: 'Discover', icon: Compass },
    { id: 'explore', label: 'Explore Agents', icon: Users },
    { id: 'categories', label: 'Categories', icon: Layers },
    { id: 'my-purchases', label: 'My Agents', icon: Cpu, badge: myPurchases.length > 0 ? myPurchases.length : undefined },
    { id: 'integrations', label: 'Integrations', icon: Blocks },
    { id: 'analytics', label: 'Analytics', icon: Activity },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const secondaryNavItems = [
    { id: 'favorites', label: 'Favorites', icon: Heart, badge: favorites.length > 0 ? favorites.length : undefined },
    { id: 'about', label: 'About Vision', icon: Info },
    { id: 'contact', label: 'Support Desk', icon: Mail },
  ];

  return (
    <aside className="w-64 bg-white/[0.01] backdrop-blur-xl border-r border-white/5 flex flex-col h-screen fixed top-0 left-0 z-30 overflow-y-auto">
      {/* Brand logo as pictured */}
      <div 
        className="h-16 flex items-center px-6 border-b border-white/5 cursor-pointer bg-white/[0.02]"
        onClick={() => navigateTo('discover')}
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-gradient-to-br from-cyan-400 to-indigo-600 shadow-[0_0_15px_rgba(34,211,238,0.4)] flex items-center justify-center">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
          </div>
          <span className="text-lg font-bold tracking-tighter text-white">NEURAL<span className="text-cyan-400">NEXUS</span></span>
        </div>
      </div>

      {/* Navigation Groups */}
      <div className="flex-1 py-6 px-4 space-y-7">
        <div className="space-y-1.5">
          <p className="text-[10px] uppercase tracking-widest text-slate-500 px-3 pb-2 font-bold">
            Core Engine
          </p>
          {mainNavItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                id={`sidebar-nav-${item.id}`}
                onClick={() => navigateTo(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-sans transition-all duration-200 group ${
                  isActive 
                    ? 'glow-sidebar-active' 
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <div className="flex items-center gap-3">
                  <IconComponent className={`w-4 h-4 transition-all duration-200 ${
                    isActive ? 'text-[#00f3ff] glow-icon-cyan' : 'text-gray-400 group-hover:text-white'
                  }`} />
                  <span className="font-medium">{item.label}</span>
                </div>
                {item.badge && (
                  <span className="px-2 py-0.5 text-[10px] font-mono rounded-full bg-[#00f3ff]/20 text-[#00f3ff] border border-[#00f3ff]/30 shadow-[0_0_6px_rgba(0,243,255,0.3)]">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="space-y-1.5">
          <p className="text-[10px] uppercase tracking-widest text-slate-500 px-3 pb-2 font-bold">
            Product Desk
          </p>
          {secondaryNavItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                id={`sidebar-nav-${item.id}`}
                onClick={() => navigateTo(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-sans transition-all duration-200 group ${
                  isActive 
                    ? 'glow-sidebar-active border-l-2 !border-indigo-500 bg-gradient-to-r from-indigo-500/10 to-transparent text-indigo-400' 
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <div className="flex items-center gap-3">
                  <IconComponent className={`w-4 h-4 transition-all duration-200 ${
                    isActive ? 'text-indigo-400 glow-icon-purple' : 'text-slate-400 group-hover:text-white'
                  }`} />
                  <span className="font-medium">{item.label}</span>
                </div>
                {item.badge && (
                  <span className="px-2 py-0.5 text-[10px] font-mono rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Developer Studio and Pro Plan visual */}
      <div className="p-4 border-t border-white/5">
        <div className="rounded-xl bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-indigo-500/25 p-4 shadow-[0_0_15px_rgba(99,102,241,0.05)] group transition-all duration-300">
          <p className="text-xs text-indigo-200 mb-1 flex items-center gap-1.5 font-bold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
            <span>NEXUS PRO SANDBOX</span>
          </p>
          <div className="text-[10px] text-slate-400 leading-normal mt-1.5 mb-3">
            Unlimited deployments & access tokens active.
          </div>
          <button 
            onClick={() => navigateTo('settings')}
            className="w-full py-2 bg-gradient-to-r from-cyan-500 to-indigo-600 hover:opacity-90 active:scale-[0.98] text-white text-[10px] font-bold rounded uppercase tracking-wider transition-all"
          >
            Open Developer Studio
          </button>
        </div>
      </div>
    </aside>
  );
};
