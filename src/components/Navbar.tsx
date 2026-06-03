import React, { useState } from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import { 
  Search, 
  ShoppingBag, 
  Bell, 
  Sparkles, 
  User, 
  ChevronDown,
  X,
  CheckCircle,
  Clock
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const { 
    searchQuery, 
    setSearchQuery, 
    navigateTo, 
    cart, 
    userProfile 
  } = useMarketplace();

  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: '1', title: 'Agent Updated', text: 'Data Analyst Agent updated to v1.1.2 with correlation optimizations.', read: false, time: '10 mins ago' },
    { id: '2', title: 'New Release Available', text: 'SEO Optimization Agent has entered the marketplace!', read: true, time: '2 hours ago' },
    { id: '3', title: 'Sandbox Token Primed', text: 'Your development API quotas have reset for the Pro tier.', read: true, time: '1 day ago' },
  ]);

  const unreadCount = notifications.filter(n => !n.read).length;

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigateTo('explore');
  };

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  return (
    <header className="h-16 bg-white/[0.02] backdrop-blur-xl border-b border-white/5 flex items-center justify-between px-8 sticky top-0 z-20">
      {/* Search Input Bar (simulates look of the image) */}
      <form onSubmit={handleSearchSubmit} className="relative w-80 group">
        <input
          type="text"
          placeholder="Search AI agents (e.g. Pandas, CRM)..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-white/5 text-white pl-10 pr-4 py-1.5 rounded-full text-xs placeholder-slate-500 border border-white/10 group-hover:border-white/25 focus:border-cyan-400/50 focus:outline-none transition-all duration-300"
        />
        <Search className="absolute left-3.5 top-2 w-3.5 h-3.5 text-slate-500 group-hover:text-slate-400 group-focus-within:text-cyan-400 transition-colors" />
        {searchQuery && (
          <button 
            type="button" 
            onClick={() => setSearchQuery('')}
            className="absolute right-3.5 top-2.5 text-slate-500 hover:text-white"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </form>

      {/* Action Indicators */}
      <div className="flex items-center gap-5 relative">
        <button 
          id="navbar-search-trigger"
          onClick={() => navigateTo('explore')}
          className="hidden md:flex items-center gap-1 px-4 py-1.5 rounded-full bg-white text-black text-[11px] font-bold tracking-wide shadow-[0_0_15px_rgba(255,255,255,0.1)] hover:bg-cyan-400 transition-all cursor-pointer hover:shadow-[0_0_15px_rgba(34,211,238,0.4)]"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>PROACTIVE SEARCH</span>
        </button>

        {/* Notifications */}
        <div className="relative">
          <button 
            id="navbar-bell-trigger"
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 rounded-full bg-white/5 border border-white/10 text-slate-400 hover:text-white hover:bg-white/10 hover:border-cyan-400/50 transition-all text-xs relative cursor-pointer"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 bg-cyan-400 rounded-full flex items-center justify-center text-[8px] font-bold text-black shadow-[0_0_8px_rgba(34,211,238,0.8)]">
                {unreadCount}
              </span>
            )}
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-3 w-80 rounded-2xl bg-slate-900/90 backdrop-blur-xl border border-white/10 p-4 shadow-[0_10px_30px_rgba(0,0,0,0.5)] z-50">
              <div className="flex items-center justify-between pb-3 border-b border-white/5 mb-3">
                <span className="font-sans font-bold text-sm text-white">Inbox Briefings</span>
                {unreadCount > 0 && (
                  <button 
                    onClick={markAllRead} 
                    className="text-[11px] font-mono text-[#00f3ff] hover:underline"
                  >
                    Mark read
                  </button>
                )}
              </div>
              <div className="space-y-3 max-h-64 overflow-y-auto">
                {notifications.map(item => (
                  <div key={item.id} className={`p-2.5 rounded-lg border text-xs font-sans ${item.read ? 'bg-[#050507]/40 border-transparent text-slate-400' : 'bg-cyan-400/5 border-cyan-400/20 text-white'}`}>
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="font-bold flex items-center gap-1">
                        {!item.read && <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full"></span>}
                        {item.title}
                      </span>
                      <span className="text-[9px] font-mono text-slate-500">{item.time}</span>
                    </div>
                    <p className="leading-relaxed opacity-90">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Shopping Cart Icon */}
        <button 
          id="navbar-cart-trigger"
          onClick={() => navigateTo('cart')}
          className="p-2 rounded-full bg-white/5 border border-white/10 text-slate-400 hover:text-white hover:bg-white/10 hover:border-cyan-400/50 transition-all text-xs relative cursor-pointer"
        >
          <ShoppingBag className="w-4 h-4" />
          {cart.length > 0 && (
            <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 bg-cyan-400 rounded-full flex items-center justify-center text-[8px] font-bold text-black shadow-[0_0_8px_rgba(34,211,238,0.8)]">
              {cart.length}
            </span>
          )}
        </button>

        {/* User Badging */}
        <div 
          onClick={() => navigateTo('profile')}
          className="flex items-center gap-3 pl-3 border-l border-white/5 cursor-pointer group"
        >
          <div className="w-8 h-8 rounded-full overflow-hidden border border-white/10 flex items-center justify-center cursor-pointer hover:bg-white/5 group-hover:border-cyan-400/50 transition-all duration-300">
            <img 
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80" 
              alt={userProfile.name} 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="hidden lg:block text-left">
            <div className="text-xs font-bold text-white group-hover:text-cyan-400 transition-colors">{userProfile.name}</div>
            <div className="text-[10px] font-mono text-slate-400 flex items-center gap-1 uppercase mt-0.5">
              <span>{userProfile.tier} DEPLOYER</span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-500 group-hover:text-white transition-colors" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
