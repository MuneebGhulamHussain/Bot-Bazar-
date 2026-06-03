import React, { useState } from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import { CATEGORIES, AGENTS } from '../data';
import { 
  ArrowRight, 
  Star, 
  Sparkles, 
  CheckCircle2, 
  Compass, 
  Cpu, 
  ShieldCheck, 
  Search,
  ShoppingCart,
  Heart,
  Briefcase,
  PenTool,
  GraduationCap,
  Code,
  PieChart,
  TrendingUp,
  Mail,
  User,
  Zap
} from 'lucide-react';
import { motion } from 'motion/react';

// Dynamic Icon Mapping Utility
export const renderAgentIcon = (iconName: string, iconColor: string) => {
  const icons: { [key: string]: React.FC<any> } = {
    PieChart,
    PenTool,
    Mail,
    Code,
    User,
    GraduationCap,
    TrendingUp,
  };

  const IconComp = icons[iconName] || Cpu;

  const colorMap = {
    cyan: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20 shadow-[0_0_15px_rgba(34,211,238,0.2)]',
    purple: 'bg-purple-500/10 text-purple-400 border-purple-500/20 shadow-[0_0_15px_rgba(168,85,247,0.2)]',
    pink: 'bg-pink-500/10 text-pink-400 border-pink-500/20 shadow-[0_0_15px_rgba(236,72,153,0.2)]',
    emerald: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20 shadow-[0_0_15px_rgba(16,185,129,0.2)]',
    amber: 'bg-amber-500/10 text-amber-400 border-amber-500/20 shadow-[0_0_15px_rgba(245,158,11,0.2)]',
    blue: 'bg-blue-500/10 text-blue-400 border-blue-500/20 shadow-[0_0_15px_rgba(59,130,246,0.2)]',
  };

  const colorStyle = colorMap[iconColor as keyof typeof colorMap] || colorMap.cyan;

  return (
    <div className={`w-12 h-12 rounded-full border flex items-center justify-center backdrop-blur-md ${colorStyle}`}>
      <IconComp className="w-6 h-6" />
    </div>
  );
};

export const DiscoverView: React.FC = () => {
  const { navigateTo, addToCart, cart, toggleFavorite, isFavorite } = useMarketplace();
  const [localSearch, setLocalSearch] = useState('');
  const { setSearchQuery } = useMarketplace();

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchQuery(localSearch);
    navigateTo('explore');
  };

  const featuredAgents = AGENTS.slice(0, 4);

  return (
    <div className="space-y-16 pb-20">
      {/* Hero Section */}
      <section className="relative rounded-3xl overflow-hidden bg-white/[0.02] border border-white/5 p-12 text-center md:text-left md:flex items-center justify-between gap-12 shadow-[0_0_40px_rgba(0,0,0,0.3)]">
        <div className="absolute right-0 top-0 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute left-1/4 bottom-0 w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none"></div>

        <div className="flex-1 space-y-6 max-w-2xl relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-400/10 border border-cyan-400/20 text-cyan-400 text-xs font-mono font-bold tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>NEXUS COMPONENT PROTOCOL</span>
          </div>

          <h1 className="font-sans font-bold text-4xl md:text-5xl text-white tracking-tight leading-tight">
            AI Agent Marketplace – <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400 drop-shadow-sm">
              Buy Ready-Made Templates
            </span>
          </h1>

          <p className="text-sm text-slate-400 font-sans leading-relaxed">
            Discover, review, and integrate high-performance pre-engineered templates into your custom cloud workflow. Connect standard LangChain workflows, PDF visual summaries, and autonomous SEO configurations without starting lines from scratch.
          </p>

          <form onSubmit={handleHeroSearch} className="flex gap-2 max-w-lg">
            <div className="relative flex-1">
              <input
                type="text"
                placeholder="Find a specialist (e.g. Code Auditor, Copier)..."
                value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
                className="w-full bg-white/5 text-white pl-10 pr-4 py-3 rounded-full text-xs border border-white/10 focus:border-cyan-400/50 focus:outline-none placeholder-slate-500 font-sans"
              />
              <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-500" />
            </div>
            <button
              type="submit"
              className="px-6 py-3 font-bold text-xs rounded-full text-black hover:opacity-95 transition-all cursor-pointer bg-white shadow-[0_0_15px_rgba(255,255,255,0.1)] hover:bg-cyan-400 hover:shadow-[0_0_15px_rgba(34,211,238,0.4)] whitespace-nowrap uppercase tracking-wider"
            >
              Search Catalog
            </button>
          </form>

          <div className="flex flex-wrap gap-6 pt-2 text-xs font-mono text-slate-400">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-cyan-400" />
              <span>Full Source Code Packages</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-indigo-400" />
              <span>Interactive Playground</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-purple-400" />
              <span>Setup Manuals Included</span>
            </div>
          </div>
        </div>

        {/* Right Graphical Visual (Representing the server node graphic in the picture) */}
        <div className="hidden lg:flex flex-1 justify-center relative z-10">
          <div className="relative w-72 h-72 rounded-3xl border border-white/5 bg-white/[0.01] flex items-center justify-center shadow-[0_0_30px_rgba(0,0,0,0.5)]">
            <div className="absolute inset-4 rounded-2xl border border-white/5 bg-white/[0.02] flex items-center justify-center p-6">
              <div className="absolute inset-0 bg-cyan-400/5 rounded-2xl animate-pulse-slow"></div>
              <div className="space-y-4 text-center z-10 w-full">
                <div className="w-16 h-16 mx-auto rounded-full bg-cyan-900/30 border border-cyan-400/30 flex items-center justify-center shadow-[0_0_20px_rgba(34,211,238,0.2)]">
                  <Cpu className="w-8 h-8 text-cyan-400 animate-spin" style={{ animationDuration: '8s' }} />
                </div>
                <div className="space-y-1">
                  <h3 className="font-mono text-xs font-bold text-white tracking-widest uppercase">NODE STATE: ACTIVE</h3>
                  <p className="text-[10px] font-mono text-cyan-400">SYSTEM DISPATCH READY</p>
                </div>
                <div className="p-3 bg-black/40 border border-white/5 rounded-xl text-left font-mono text-[9px] text-slate-400 max-h-24 overflow-hidden">
                  <span className="text-cyan-400">[$]</span> init nexus_hub...<br />
                  <span className="text-indigo-400">[~]</span> cache mapped: 18 agents<br />
                  <span className="text-emerald-400">[✓]</span> verification code approved
                </div>
              </div>
            </div>
            {/* Spinning decorative orbit rings */}
            <div className="absolute w-80 h-80 rounded-full border border-dashed border-cyan-400/10 animate-spin" style={{ animationDuration: '30s' }}></div>
            <div className="absolute w-60 h-60 rounded-full border border-dashed border-indigo-400/10 animate-spin" style={{ animationDuration: '20s' }}></div>
          </div>
        </div>
      </section>

      {/* Featured Agent Products Section (Layout matches the user image exactly) */}
      <section className="space-y-6">
        <div className="flex items-end justify-between">
          <div className="space-y-1.5">
            <p className="text-xs uppercase font-mono tracking-widest text-[#00f3ff] font-bold">Featured Agents</p>
            <h2 className="font-sans font-bold text-2xl text-white">Intelligent solutions for every workflow</h2>
          </div>
          <button 
            onClick={() => navigateTo('explore')} 
            className="flex items-center gap-1.5 text-xs text-[#00f3ff] font-mono font-bold hover:underline group cursor-pointer"
          >
            <span>VIEW ENTIRE CATALOG</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Dynamic Card Overlay Grid (Fleshed out with Card hover animations) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredAgents.map((agent) => {
            const isFav = isFavorite(agent.id);
            
            // Map icon color to premium glow and spotlight gradients from Immersive UI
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
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className={`bg-white/[0.03] border border-white/10 rounded-2xl p-5 flex flex-col justify-between cursor-pointer transition-all h-[420px] ${theme.hover} group`}
                onClick={() => navigateTo('agent-details', agent.id)}
              >
                {/* Visual Icon Badge Centered & Action Overlays */}
                <div className="space-y-4">
                  {/* Spotlight Header Thumbnail */}
                  <div className={`h-28 bg-gradient-to-br ${theme.headerBg} rounded-xl mb-3 flex items-center justify-center relative overflow-hidden`}>
                    <div className={`absolute inset-0 opacity-15 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] ${theme.spot} via-transparent to-transparent`}></div>
                    <div className="absolute top-2 right-2 z-10">
                      <button
                        id={`fav-btn-${agent.id}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleFavorite(agent.id);
                        }}
                        className={`p-1.5 rounded-full backdrop-blur-md bg-black/40 border border-white/10 hover:border-white/25 hover:bg-white/10 transition-colors cursor-pointer ${isFav ? 'text-rose-500' : 'text-slate-400'}`}
                      >
                        <Heart className="w-3.5 h-3.5 fill-current" />
                      </button>
                    </div>
                    {renderAgentIcon(agent.iconName, agent.iconColor)}
                  </div>

                  {/* Descriptions */}
                  <div className="space-y-1.5 text-left">
                    <span className="text-[9px] font-mono uppercase bg-white/5 border border-white/10 text-slate-400 px-2 py-0.5 rounded">
                      {agent.category}
                    </span>
                    <h3 className="font-sans font-bold text-sm text-white group-hover:text-cyan-400 transition-colors pt-1 leading-snug">{agent.name}</h3>
                    <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed">
                      {agent.description}
                    </p>
                  </div>
                </div>

                {/* Lower meta block & deploy button */}
                <div className="space-y-3 pt-3 border-t border-white/5 text-left mt-auto">
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-1 text-amber-400">
                      <Star className="w-3 h-3 fill-current" />
                      <span className="font-bold text-xs">{agent.rating}</span>
                      <span className="text-slate-500 text-[9px] font-mono">({agent.reviewCount})</span>
                    </div>
                    <div className={`font-bold text-sm ${theme.textAccent}`}>
                      ${agent.price}
                    </div>
                  </div>

                  <button
                    id={`deploy-btn-${agent.id}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      navigateTo('agent-details', agent.id);
                    }}
                    className="w-full py-2 bg-gradient-to-r from-cyan-500 to-indigo-600 hover:opacity-95 active:scale-[0.98] text-white font-bold text-[10px] rounded uppercase tracking-wider transition-all cursor-pointer text-center"
                  >
                    Deploy / View Details
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Category Directory Row */}
      <section className="space-y-8">
        <div className="text-left">
          <p className="text-xs uppercase font-mono tracking-widest text-[#bd00ff] font-bold">Taxonomy</p>
          <h2 className="font-sans font-bold text-2xl text-white mt-1">Browse agents by focus category</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CATEGORIES.map((cat) => {
            const glowClassMap = {
              cyan: 'hover:border-cyan-400/40 hover:shadow-[0_0_20px_rgba(34,211,238,0.1)]',
              pink: 'hover:border-pink-400/40 hover:shadow-[0_0_20px_rgba(236,72,153,0.1)]',
              purple: 'hover:border-purple-400/40 hover:shadow-[0_0_20px_rgba(168,85,247,0.1)]',
              blue: 'hover:border-blue-400/40 hover:shadow-[0_0_20px_rgba(59,130,246,0.1)]',
              emerald: 'hover:border-emerald-400/40 hover:shadow-[0_0_20px_rgba(16,185,129,0.1)]',
              amber: 'hover:border-amber-400/40 hover:shadow-[0_0_20px_rgba(245,158,11,0.1)]',
            };
            const hoverGlow = glowClassMap[cat.glowColor as keyof typeof glowClassMap] || glowClassMap.cyan;

            return (
              <div
                key={cat.slug}
                onClick={() => navigateTo('category', cat.slug)}
                className={`p-6 rounded-2xl bg-white/[0.02] border border-white/5 cursor-pointer hover:bg-white/[0.04] transition-all duration-300 ${hoverGlow}`}
              >
                <div className="flex items-center gap-4">
                  <div className={`p-2.5 rounded-full bg-white/5 border border-white/10 text-cyan-400 group-hover:scale-110 transition-transform`}>
                    <Cpu className="w-5 h-5" />
                  </div>
                  <div className="text-left">
                    <h3 className="font-sans font-bold text-sm text-white">{cat.name}</h3>
                    <p className="text-xs text-slate-400 font-sans mt-1 line-clamp-2 leading-relaxed">
                      {cat.description}
                    </p>
                    <span className="inline-block mt-3 text-[9px] font-mono text-cyan-400 bg-cyan-400/5 px-2 py-0.5 rounded border border-cyan-400/10">
                      {cat.agentCount} available blueprints
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Structured "How it Works" Segment */}
      <section className="bg-gradient-to-br from-[#0c1326] to-[#040812] border border-white/5 rounded-3xl p-10 relative overflow-hidden tech-grid">
        <div className="absolute right-1/4 top-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative text-center max-w-xl mx-auto space-y-3 mb-12">
          <span className="text-[10px] font-mono text-cyan-400 tracking-widest uppercase">Integration Workflow</span>
          <h2 className="font-sans font-bold text-2xl text-white">From Checkout to Deployed Agent in 3 Steps</h2>
          <p className="text-xs text-gray-400 font-sans">
            Streamlining standard pipeline automation: integrate reusable modular codes safely under 15 minutes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
          <div className="space-y-4 text-center md:text-left">
            <div className="w-12 h-12 mx-auto md:mx-0 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center font-mono font-bold text-cyan-400">
              01
            </div>
            <h3 className="font-sans font-bold text-base text-white">Select Blueprint</h3>
            <p className="text-xs text-gray-400 font-sans leading-relaxed">
              Explore templates catering to Pandas science, CRM pipeline updates, automated sitemaps parsing, and responsive mail support.
            </p>
          </div>

          <div className="space-y-4 text-center md:text-left">
            <div className="w-12 h-12 mx-auto md:mx-0 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center font-mono font-bold text-purple-400">
              02
            </div>
            <h3 className="font-sans font-bold text-base text-white">Download Codebase</h3>
            <p className="text-xs text-gray-400 font-sans leading-relaxed">
              Acquire complete repository structures featuring preloaded requirements, secure credential managers, and API connectors.
            </p>
          </div>

          <div className="space-y-4 text-center md:text-left">
            <div className="w-12 h-12 mx-auto md:mx-0 rounded-xl bg-pink-500/10 border border-pink-500/20 flex items-center justify-center font-mono font-bold text-pink-400">
              03
            </div>
            <h3 className="font-sans font-bold text-base text-white">Hook Credential Keys</h3>
            <p className="text-xs text-gray-400 font-sans leading-relaxed">
              Plug your personal API tokens directly inside the verified env blueprint, load the requirements shell, and dispatch the agent loops.
            </p>
          </div>
        </div>
      </section>

      {/* Decorative Brand footer banner */}
      <footer className="pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-gray-500 font-sans">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded bg-gradient-to-br from-cyan-400 to-purple-400 p-0.5">
            <div className="w-full h-full bg-[#080d19] rounded flex items-center justify-center font-sans font-extrabold text-[10px] text-white">N</div>
          </div>
          <span>© 2026 NEXUS Solutions. Pre-engineered template library. All rights reserved.</span>
        </div>
        <div className="flex gap-6">
          <a onClick={() => navigateTo('about')} className="hover:text-[#00f3ff] transition-colors cursor-pointer">Vision Policy</a>
          <a onClick={() => navigateTo('contact')} className="hover:text-[#00f3ff] transition-colors cursor-pointer">Technical Support</a>
          <a onClick={() => navigateTo('explore')} className="hover:text-[#00f3ff] transition-colors cursor-pointer">Repository Directory</a>
        </div>
      </footer>
    </div>
  );
};
