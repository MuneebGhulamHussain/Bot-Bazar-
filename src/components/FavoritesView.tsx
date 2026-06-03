import React from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import { AGENTS } from '../data';
import { renderAgentIcon } from './DiscoverView';
import { Heart, Trash2, ShoppingCart, Star, Cpu } from 'lucide-react';
import { motion } from 'motion/react';

export const FavoritesView: React.FC = () => {
  const { favorites, toggleFavorite, navigateTo, addToCart, isInCart } = useMarketplace();

  const favoriteAgents = AGENTS.filter(agent => favorites.includes(agent.id));

  if (favoriteAgents.length === 0) {
    return (
      <div className="text-center py-24 space-y-6 max-w-sm mx-auto">
        <div className="w-16 h-16 bg-[#bd00ff]/5 border border-[#bd00ff]/20 rounded-full flex items-center justify-center text-[#bd00ff] mx-auto">
          <Heart className="w-8 h-8 animate-pulse-slow fill-[#bd00ff]/10" />
        </div>
        <div className="space-y-1.5">
          <h3 className="font-sans font-bold text-lg text-white">No Saved Blueprints</h3>
          <p className="text-xs text-gray-500 font-sans leading-relaxed">
            Your favorites tray is currently empty. Star templates inside the catalog explorer to monitor updates, prices, or configurations.
          </p>
        </div>
        <button
          onClick={() => navigateTo('explore')}
          className="w-full py-2.5 rounded-xl font-bold text-xs bg-gradient-to-r from-cyan-400 to-[#00f3ff] text-black cursor-pointer transition-all"
        >
          Explore Catalog Directory
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-32 text-left animate-fadeIn">
      <div className="border-b border-white/5 pb-4">
        <h1 className="font-sans font-bold text-3xl text-white">Monitoring Vault</h1>
        <p className="text-xs text-gray-400 font-sans mt-0.5">
          Easily track, compare, and quickly basket-checkout your favorited agents below.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {favoriteAgents.map((agent) => {
          const alreadyCarted = isInCart(agent.id);
          const glowClassMap = {
            cyan: 'glow-border-cyan',
            purple: 'glow-border-purple',
            pink: 'glow-border-pink',
            emerald: 'glow-border-cyan',
            amber: 'glow-border-pink',
            blue: 'glow-border-cyan',
          };
          const glowStyleClass = glowClassMap[agent.iconColor as keyof typeof glowClassMap] || 'glow-border-cyan';

          return (
            <motion.div
              key={agent.id}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className={`rounded-2xl bg-[#0b101c]/90 p-5 flex flex-col justify-between ${glowStyleClass} h-[380px] shadow-lg`}
              onClick={() => navigateTo('agent-details', agent.id)}
            >
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  {renderAgentIcon(agent.iconName, agent.iconColor)}
                  <button
                    id={`fav-page-remove-${agent.id}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite(agent.id);
                    }}
                    className="p-2 rounded-xl bg-white/5 border border-white/5 hover:border-white/10 hover:bg-white/10 hover:text-red-400 transition-colors cursor-pointer text-rose-500"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="space-y-2">
                  <span className="text-[10px] font-mono uppercase text-sky-400 bg-sky-950/40 px-2 py-0.5 rounded-md">
                    {agent.category}
                  </span>
                  <h3 className="font-sans font-bold text-base text-white mt-1">{agent.name}</h3>
                  <p className="text-xs text-gray-400 font-sans line-clamp-2 leading-relaxed">
                    {agent.description}
                  </p>
                </div>
              </div>

              <div className="space-y-3 pt-3 border-t border-white/5">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1 text-amber-400">
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <span className="font-bold">{agent.rating}</span>
                  </div>
                  <div className="font-mono font-bold text-sm text-[#00f3ff]">
                    ${agent.price}
                  </div>
                </div>

                {/* Integration triggers */}
                <div className="flex gap-2">
                  <button
                    id={`fav-page-cart-toggle-${agent.id}`}
                    disabled={alreadyCarted}
                    onClick={(e) => {
                      e.stopPropagation();
                      addToCart(agent.id);
                    }}
                    className={`flex-1 py-2 rounded-lg font-semibold font-sans text-xs flex items-center justify-center gap-1.5 border transition-all cursor-pointer ${
                      alreadyCarted
                        ? 'border-emerald-500/25 bg-emerald-500/5 text-emerald-400 cursor-not-allowed'
                        : 'border-white/10 bg-white/5 text-white hover:bg-white/10'
                    }`}
                  >
                    <ShoppingCart className="w-3.5 h-3.5" />
                    <span>{alreadyCarted ? 'Carted' : 'Add to Cart'}</span>
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      navigateTo('agent-details', agent.id);
                    }}
                    className="px-3 py-2 rounded-lg font-mono text-xs text-black bg-[#00f3ff] hover:opacity-90 leading-none transition-all cursor-pointer flex items-center justify-center"
                  >
                    OPEN
                  </button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
