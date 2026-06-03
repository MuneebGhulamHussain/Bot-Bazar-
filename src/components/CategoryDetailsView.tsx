import React from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import { CATEGORIES, AGENTS } from '../data';
import { renderAgentIcon } from './DiscoverView';
import { ArrowLeft, Star, Heart } from 'lucide-react';
import { motion } from 'motion/react';

export const CategoryDetailsView: React.FC = () => {
  const { 
    selectedCategorySlug, 
    navigateTo, 
    toggleFavorite, 
    isFavorite 
  } = useMarketplace();

  const category = CATEGORIES.find(c => c.slug === selectedCategorySlug);
  const matchedAgents = AGENTS.filter(a => a.categorySlug === selectedCategorySlug);

  if (!category) {
    return (
      <div className="text-center py-20">
        <h3 className="text-white font-sans font-bold text-lg">Focus category not found.</h3>
        <button onClick={() => navigateTo('categories')} className="mt-4 px-4 py-2 bg-[#00f3ff]/10 text-[#00f3ff] rounded-xl border border-[#00f3ff]/30">
          Go back to categories
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-24 text-left">
      {/* Back links */}
      <button 
        onClick={() => navigateTo('categories')}
        className="flex items-center gap-1.5 text-xs text-gray-500 font-mono hover:text-white transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>BACK TO CATEGORIES INDEX</span>
      </button>

      {/* Header pane description */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-[#0a101f] to-[#040812] border border-white/5 relative overflow-hidden">
        <div className="absolute right-0 top-0 w-72 h-72 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="space-y-2 relative z-10">
          <span className="text-[10px] uppercase font-mono tracking-widest text-cyan-400 font-bold">DIRECTORY FOCUS</span>
          <h1 className="font-sans font-bold text-2xl md:text-3xl text-white">{category.name}</h1>
          <p className="text-xs text-gray-400 font-sans max-w-xl leading-relaxed">
            {category.description}
          </p>
        </div>
      </div>

      {/* Grid lists */}
      {matchedAgents.length === 0 ? (
        <div className="text-center py-16 rounded-2xl border border-dashed border-white/5 bg-[#0a101d]/60">
          <h3 className="font-sans font-bold text-base text-gray-400">No active blueprints currently listed</h3>
          <p className="text-xs text-gray-500 mt-1">Our engineering team is actively testing packages for this specialization.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {matchedAgents.map((agent) => {
            const isFav = isFavorite(agent.id);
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
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                onClick={() => navigateTo('agent-details', agent.id)}
                className={`rounded-2xl bg-[#0b101c]/90 p-5 flex flex-col justify-between ${glowStyleClass} cursor-pointer h-[380px] shadow-lg`}
              >
                <div className="space-y-4">
                  <div className="flex justify-between items-start">
                    {renderAgentIcon(agent.iconName, agent.iconColor)}
                    <button
                      id={`cat-details-fav-${agent.id}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFavorite(agent.id);
                      }}
                      className={`p-2 rounded-xl bg-white/5 border border-white/5 hover:border-white/10 hover:bg-white/10 transition-colors cursor-pointer ${isFav ? 'text-rose-500' : 'text-gray-400'}`}
                    >
                      <Heart className="w-3.5 h-3.5 fill-current" />
                    </button>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-sans font-bold text-base text-white leading-snug mt-2">{agent.name}</h3>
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
                      <span className="text-gray-500 text-[10px] font-mono">({agent.reviewCount})</span>
                    </div>
                    <div className="font-mono font-bold text-sm text-[#00f3ff]">
                      ${agent.price}
                    </div>
                  </div>

                  <button
                    id={`cat-details-view-${agent.id}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      navigateTo('agent-details', agent.id);
                    }}
                    className="w-full py-2 rounded-lg text-black bg-gradient-to-r from-sky-400 to-[#00f3ff] font-semibold text-xs text-center"
                  >
                    View Blueprint
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
};
