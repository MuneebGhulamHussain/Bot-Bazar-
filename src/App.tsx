import React from 'react';
import { MarketplaceProvider, useMarketplace } from './context/MarketplaceContext';
import { Sidebar } from './components/Sidebar';
import { Navbar } from './components/Navbar';

// Sub views
import { DiscoverView } from './components/DiscoverView';
import { ExploreView } from './components/ExploreView';
import { CategoriesView } from './components/CategoriesView';
import { CategoryDetailsView } from './components/CategoryDetailsView';
import { AgentDetailsView } from './components/AgentDetailsView';
import { CartView } from './components/CartView';
import { CheckoutView } from './components/CheckoutView';
import { OrderSuccessView } from './components/OrderSuccessView';
import { MyPurchasesView } from './components/MyPurchasesView';
import { FavoritesView } from './components/FavoritesView';
import { ProfileView } from './components/ProfileView';
import { AboutView } from './components/AboutView';
import { ContactView } from './components/ContactView';
import { IntegrationsView } from './components/IntegrationsView';
import { AnalyticsView } from './components/AnalyticsView';
import { SettingsView } from './components/SettingsView';

const MarketplaceApp: React.FC = () => {
  const { activeView } = useMarketplace();

  // Render correct catalog views matching selection states
  const renderActiveView = () => {
    switch (activeView) {
      case 'discover':
        return <DiscoverView />;
      case 'explore':
        return <ExploreView />;
      case 'categories':
        return <CategoriesView />;
      case 'category':
        return <CategoryDetailsView />;
      case 'agent-details':
        return <AgentDetailsView />;
      case 'cart':
        return <CartView />;
      case 'checkout':
        return <CheckoutView />;
      case 'order-success':
        return <OrderSuccessView />;
      case 'my-purchases':
        return <MyPurchasesView />;
      case 'favorites':
        return <FavoritesView />;
      case 'profile':
        return <ProfileView />;
      case 'about':
        return <AboutView />;
      case 'contact':
        return <ContactView />;
      case 'integrations':
        return <IntegrationsView />;
      case 'analytics':
        return <AnalyticsView />;
      case 'settings':
        return <SettingsView />;
      default:
        return <DiscoverView />;
    }
  };

  return (
    <div className="min-h-screen bg-[#050507] text-slate-200 flex font-sans select-none overflow-hidden relative">
      {/* Background Atmospheric Glows */}
      <div className="fixed top-[-100px] left-[-100px] w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none z-0"></div>
      <div className="fixed bottom-[-100px] right-[-100px] w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[150px] pointer-events-none z-0"></div>

      {/* Main Structural Left Sidebar */}
      <Sidebar />

      {/* Main Content Pane */}
      <div className="flex-1 flex flex-col pl-64 min-h-screen relative z-10 overflow-hidden">
        {/* Top Header Controls Navbar */}
        <Navbar />

        {/* Master screen scrolling main container */}
        <main className="flex-1 overflow-y-auto px-8 py-8">
          <div className="max-w-7xl mx-auto w-full">
            {renderActiveView()}
          </div>
        </main>

        {/* Bottom Status Bar */}
        <footer className="h-10 bg-white/[0.02] border-t border-white/5 px-6 flex items-center justify-between z-20 shrink-0">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_8px_rgba(34,211,238,0.8)]"></div>
              <span className="text-[10px] text-slate-400 uppercase tracking-tighter">Market Status: High Activity</span>
            </div>
            <span className="text-[10px] text-slate-600">|</span>
            <span className="text-[10px] text-slate-400 uppercase tracking-tighter">24H Volume: 14.2k SOL</span>
          </div>
          <div className="text-[10px] text-slate-500 uppercase tracking-widest font-mono">
            &copy; 2026 NEURALMARKET PROTOCOL • v1.0.4-BETA
          </div>
        </footer>
      </div>
    </div>
  );
};

export default function App() {
  return (
    <MarketplaceProvider>
      <MarketplaceApp />
    </MarketplaceProvider>
  );
}
