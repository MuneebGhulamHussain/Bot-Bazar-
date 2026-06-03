import React, { useState, useMemo } from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import { CATEGORIES, AGENTS } from '../data';
import { renderAgentIcon } from './DiscoverView';
import { 
  Star, 
  Search, 
  SlidersHorizontal, 
  ArrowUpDown, 
  Filter, 
  Heart, 
  TrendingUp, 
  Sparkles, 
  X,
  Plus,
  Check
} from 'lucide-react';
import { motion } from 'motion/react';

export const ExploreView: React.FC = () => {
  const { 
    searchQuery, 
    setSearchQuery, 
    navigateTo, 
    toggleFavorite, 
    isFavorite,
    selectedCategorySlug,
    navigateTo: contextNavigateTo
  } = useMarketplace();

  // Filter conditions
  const [selectedCategory, setSelectedCategory] = useState<string>(selectedCategorySlug || 'all');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [sortOption, setSortOption] = useState<string>('featured');
  const [priceRange, setPriceRange] = useState<number>(100);

  // Quick category list header
  const categoriesList = useMemo(() => {
    return [{ slug: 'all', name: 'All Specialties' }, ...CATEGORIES];
  }, []);

  // Gather unique tags
  const allTags = useMemo(() => {
    const tags = new Set<string>();
    AGENTS.forEach(a => a.tags.forEach(t => tags.add(t)));
    return Array.from(tags);
  }, []);

  // Filtering engine combines search string, category tab, tags, and price slider!
  const filteredAgents = useMemo(() => {
    return AGENTS.filter(agent => {
      // 1. Category Filter
      if (selectedCategory !== 'all' && agent.categorySlug !== selectedCategory) {
        return false;
      }
      
      // 2. Tag selection
      if (selectedTag && !agent.tags.includes(selectedTag)) {
        return false;
      }

      // 3. Price boundary
      if (agent.price > priceRange) {
        return false;
      }

      // 4. Keyboard search match query (looks inside name, tagline, description, features)
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        const nameMatch = agent.name.toLowerCase().includes(query);
        const taglineMatch = agent.tagline.toLowerCase().includes(query);
        const descMatch = agent.description.toLowerCase().includes(query);
        const featureMatch = agent.features.some(f => f.toLowerCase().includes(query));
        const techMatch = agent.techStack.some(t => t.toLowerCase().includes(query));
        
        return nameMatch || taglineMatch || descMatch || featureMatch || techMatch;
      }

      return true;
    }).sort((a, b) => {
      // Sorting
      if (sortOption === 'price-low') return a.price - b.price;
      if (sortOption === 'price-high') return b.price - a.price;
      if (sortOption === 'rating') return b.rating - a.rating;
      if (sortOption === 'reviews') return b.reviewCount - a.reviewCount;
      return 0; // Default Featured
    });
  }, [selectedCategory, selectedTag, priceRange, searchQuery, sortOption]);

  const resetFilters = () => {
    setSelectedCategory('all');
    setSelectedTag(null);
    setPriceRange(100);
    setSearchQuery('');
    setSortOption('featured');
  };

  return (
    <div className="space-y-8 pb-24 text-left">
      {/* Search Header layout */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-white/5 pb-6">
        <div>
          <h1 className="font-sans font-bold text-3xl text-white">Explore AI blue prints</h1>
          <p className="text-xs text-gray-400 font-sans mt-1">
            Browse through {filteredAgents.length} verified plug-and-play agent modules.
          </p>
        </div>

        {/* Global state status tags */}
        {searchQuery && (
          <div className="flex items-center gap-2 bg-[#00f3ff]/10 border border-[#00f3ff]/30 px-3 py-1 text-xs font-mono text-[#00f3ff] rounded-xl self-start">
            <span>Query: "{searchQuery}"</span>
            <button onClick={() => setSearchQuery('')} className="hover:text-white cursor-pointer">
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* Main Filter Section */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        {/* Left Side Controller Filters Sidebar */}
        <aside className="lg:col-span-1 bg-white/[0.015] border border-white/5 backdrop-blur-md rounded-2xl p-5 space-y-6">
          <div className="flex items-center justify-between border-b border-white/5 pb-4">
            <span className="font-sans font-bold text-sm text-white flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-cyan-400" />
              <span>Diagnostic Controls</span>
            </span>
            <button 
              onClick={resetFilters}
              className="text-[11px] font-mono text-slate-500 hover:text-white cursor-pointer"
            >
              Reset All
            </button>
          </div>

          {/* Categories select options list */}
          <div className="space-y-2">
            <span className="text-[10px] uppercase font-mono tracking-widest text-slate-500 font-bold">Category Scope</span>
            <div className="space-y-1">
              {categoriesList.map(cat => {
                const isSelected = selectedCategory === cat.slug;
                return (
                  <button
                    key={cat.slug}
                    id={`filter-cat-${cat.slug}`}
                    onClick={() => setSelectedCategory(cat.slug)}
                    className={`w-full flex items-center justify-between text-xs px-3 py-2 rounded-lg transition-all duration-200 cursor-pointer ${
                      isSelected 
                        ? 'bg-cyan-400/10 border border-cyan-400/20 text-cyan-400 font-bold' 
                        : 'text-slate-400 hover:text-white hover:bg-white/5 border border-transparent'
                    }`}
                  >
                    <span>{cat.name}</span>
                    {isSelected && <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full"></span>}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Price Range Slider */}
          <div className="space-y-3">
            <div className="flex justify-between items-center text-xs">
              <span className="text-[10px] uppercase font-mono tracking-widest text-slate-500 font-bold">Max Package Price</span>
              <span className="font-mono text-cyan-400">${priceRange}</span>
            </div>
            <input
              type="range"
              min="20"
              max="100"
              step="5"
              value={priceRange}
              onChange={(e) => setPriceRange(Number(e.target.value))}
              className="w-full accent-cyan-400 bg-white/10 h-1.5 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500 font-mono">
              <span>$20</span>
              <span>$60</span>
              <span>$100</span>
            </div>
          </div>

          {/* Unique tag clouds filter */}
          <div className="space-y-3">
            <span className="text-[10px] uppercase font-mono tracking-widest text-slate-500 font-bold">Tag Keywords</span>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {allTags.map(tag => {
                const isSelected = selectedTag === tag;
                return (
                  <button
                    key={tag}
                    id={`filter-tag-${tag}`}
                    onClick={() => setSelectedTag(isSelected ? null : tag)}
                    className={`px-2 py-1 rounded-md text-[10px] font-mono border transition-all cursor-pointer ${
                      isSelected 
                        ? 'bg-indigo-500/10 border-indigo-500/30 text-indigo-300 font-bold' 
                        : 'bg-white/5 border-white/5 text-slate-400 hover:text-white hover:border-white/10'
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Right side Agent Products Grid list */}
        <div className="lg:col-span-3 space-y-6">
          {/* Grid control bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white/[0.015] border border-white/5 rounded-xl p-4">
            <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
              <Filter className="w-3.5 h-3.5 text-cyan-400" />
              <span>Found {filteredAgents.length} blueprints responding to filter criteria</span>
            </div>

            {/* Sorting */}
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono text-slate-500 uppercase">Sort by:</span>
              <div className="relative">
                <select
                  value={sortOption}
                  onChange={(e) => setSortOption(e.target.value)}
                  className="bg-slate-900 border border-white/10 text-xs text-white rounded-lg px-3 py-1.5 focus:border-cyan-400/50 focus:outline-none appearance-none pr-8 cursor-pointer font-sans"
                >
                  <option value="featured">🔥 Featured Listings</option>
                  <option value="price-low">💵 Price: Low to High</option>
                  <option value="price-high">📈 Price: High to Low</option>
                  <option value="rating">⭐️ Customer Rating</option>
                  <option value="reviews">💬 Volume of Reviews</option>
                </select>
                <ArrowUpDown className="absolute right-2.5 top-2.5 w-3 h-3 text-slate-500 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Product Items Display */}
          {filteredAgents.length === 0 ? (
            <div className="text-center py-20 rounded-2xl border border-dashed border-white/5 bg-white/[0.01]">
              <SlidersHorizontal className="w-12 h-12 text-slate-500 mx-auto opacity-40 animate-bounce" />
              <h3 className="font-sans font-bold text-lg text-white mt-4">Zero Matching Blueprints</h3>
              <p className="text-xs text-slate-400 font-sans mt-1 max-w-sm mx-auto">
                No agents fit the specified diagnostic bounds. Try resetting query keywords or expanding price filters.
              </p>
              <button
                onClick={resetFilters}
                className="mt-6 px-4 py-2 text-xs font-mono rounded-lg bg-cyan-400/10 border border-cyan-400/20 text-cyan-400 hover:bg-cyan-400/20 transition-all cursor-pointer"
              >
                Flush System Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredAgents.map((agent) => {
                const isFav = isFavorite(agent.id);
                
                const colorThemes = {
                  cyan: {
                    hover: 'hover:border-cyan-400/50 hover:shadow-[0_0_30px_rgba(34,211,238,0.15)]',
                    headerBg: 'from-cyan-950/20 to-blue-950/30',
                    spot: 'from-cyan-400',
                    textAccent: 'text-cyan-400'
                  },
                  purple: {
                    hover: 'hover:border-purple-400/50 hover:shadow-[0_0_30px_rgba(168,85,247,0.15)]',
                    headerBg: 'from-purple-950/20 to-indigo-950/30',
                    spot: 'from-purple-400',
                    textAccent: 'text-purple-400'
                  },
                  pink: {
                    hover: 'hover:border-pink-400/50 hover:shadow-[0_0_30px_rgba(236,72,153,0.15)]',
                    headerBg: 'from-pink-950/20 to-rose-950/30',
                    spot: 'from-pink-400',
                    textAccent: 'text-pink-400'
                  },
                  emerald: {
                    hover: 'hover:border-emerald-400/50 hover:shadow-[0_0_30px_rgba(16,185,129,0.15)]',
                    headerBg: 'from-emerald-950/20 to-teal-950/30',
                    spot: 'from-emerald-400',
                    textAccent: 'text-emerald-400'
                  },
                  amber: {
                    hover: 'hover:border-amber-400/50 hover:shadow-[0_0_30px_rgba(245,158,11,0.15)]',
                    headerBg: 'from-amber-950/20 to-orange-950/30',
                    spot: 'from-amber-400',
                    textAccent: 'text-amber-400'
                  },
                  blue: {
                    hover: 'hover:border-blue-400/50 hover:shadow-[0_0_30px_rgba(59,130,246,0.15)]',
                    headerBg: 'from-blue-950/20 to-indigo-950/30',
                    spot: 'from-blue-400',
                    textAccent: 'text-blue-400'
                  }
                };

                const theme = colorThemes[agent.iconColor as keyof typeof colorThemes] || colorThemes.cyan;

                return (
                  <motion.div
                    key={agent.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3 }}
                    className={`bg-white/[0.03] border border-white/10 rounded-2xl p-5 flex flex-col justify-between cursor-pointer transition-all h-[430px] ${theme.hover} group`}
                    onClick={() => navigateTo('agent-details', agent.id)}
                  >
                    <div className="space-y-4">
                      {/* Spotlight Header Thumbnail */}
                      <div className={`h-28 bg-gradient-to-br ${theme.headerBg} rounded-xl mb-3 flex items-center justify-center relative overflow-hidden`}>
                        <div className={`absolute inset-0 opacity-15 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] ${theme.spot} via-transparent to-transparent`}></div>
                        <button
                          id={`explore-fav-${agent.id}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleFavorite(agent.id);
                          }}
                          className={`absolute top-2 right-2 z-10 p-1.5 rounded-full backdrop-blur-md bg-black/40 border border-white/10 hover:border-white/25 hover:bg-white/10 transition-colors cursor-pointer ${isFav ? 'text-rose-500' : 'text-slate-400'}`}
                        >
                          <Heart className="w-3.5 h-3.5 fill-current" />
                        </button>
                        {renderAgentIcon(agent.iconName, agent.iconColor)}
                      </div>

                      <div className="space-y-1.5 text-left">
                        <span className="text-[9px] font-mono uppercase bg-white/5 border border-white/10 text-slate-400 px-2 py-0.5 rounded">
                          {agent.category}
                        </span>
                        <h3 className="font-sans font-bold text-sm text-white group-hover:text-cyan-400 transition-colors pt-1 leading-snug">{agent.name}</h3>
                        <p className="text-[11.5px] text-slate-400 line-clamp-2 leading-relaxed">
                          {agent.description}
                        </p>
                      </div>

                      {/* Displaying tag pill badges inside the card */}
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {agent.tags.slice(0, 3).map(tag => (
                          <span key={tag} className="text-[9px] font-mono text-slate-400 px-2 py-0.5 bg-white/5 rounded-md border border-white/5">
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-3 pt-3 border-t border-white/5 text-left mt-auto">
                      <div className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-1 text-amber-400">
                          <Star className="w-3.5 h-3.5 fill-current" />
                          <span className="font-bold text-xs">{agent.rating}</span>
                          <span className="text-slate-500 text-[9px] font-mono">({agent.reviewCount})</span>
                        </div>
                        <div className={`font-bold text-sm ${theme.textAccent}`}>
                          ${agent.price}
                        </div>
                      </div>

                      <button
                        id={`explore-view-btn-${agent.id}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          navigateTo('agent-details', agent.id);
                        }}
                        className="w-full py-2 bg-gradient-to-r from-cyan-500 to-indigo-600 hover:opacity-95 active:scale-[0.98] text-white font-bold text-[10px] rounded uppercase tracking-wider transition-all cursor-pointer text-center"
                      >
                        Source & Playground
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
