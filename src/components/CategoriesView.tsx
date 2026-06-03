import React from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import { CATEGORIES } from '../data';
import { 
  Briefcase, 
  PenTool, 
  GraduationCap, 
  Code, 
  PieChart, 
  TrendingUp, 
  Layers, 
  ArrowRight,
  Cpu
} from 'lucide-react';
import { motion } from 'motion/react';

// Maps and matches category slug to icons
const getCategoryIcon = (iconName: string) => {
  const icons: { [key: string]: React.FC<any> } = {
    Briefcase,
    PenTool,
    GraduationCap,
    Code,
    PieChart,
    TrendingUp,
  };
  return icons[iconName] || Layers;
};

export const CategoriesView: React.FC = () => {
  const { navigateTo } = useMarketplace();

  return (
    <div className="space-y-8 pb-24 text-left">
      <div>
        <h1 className="font-sans font-bold text-3xl text-white">Focus Specializations</h1>
        <p className="text-xs text-gray-400 font-sans mt-1">
          Select a catalog domain focus below to filter pre-built automated agent packages.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {CATEGORIES.map((cat, index) => {
          const IconComp = getCategoryIcon(cat.iconName);
          
          const glowColorMap = {
            cyan: 'glow-border-cyan',
            pink: 'glow-border-pink',
            purple: 'glow-border-purple',
            blue: 'glow-border-cyan',
            emerald: 'glow-border-cyan',
            amber: 'glow-border-pink',
          };
          const glowStyle = glowColorMap[cat.glowColor as keyof typeof glowColorMap] || 'glow-border-cyan';

          return (
            <motion.div
              key={cat.slug}
              id={`category-card-${cat.slug}`}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              onClick={() => navigateTo('category', cat.slug)}
              className={`rounded-2xl bg-[#0b101c]/90 p-6 cursor-pointer flex flex-col justify-between ${glowStyle} h-[240px] shadow-md`}
            >
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <div className="p-3 rounded-xl bg-white/5 border border-white/5 text-[#00f3ff]">
                    <IconComp className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-mono text-gray-500 uppercase font-bold">
                    DOMAIN BLUEPRINT
                  </span>
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-sans font-bold text-lg text-white group-hover:text-[#00f3ff] transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-gray-400 font-sans line-clamp-2 leading-relaxed">
                    {cat.description}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-white/5 text-xs">
                <span className="font-mono text-[10px] text-cyan-400 font-bold bg-cyan-950/20 px-2 py-0.5 rounded border border-cyan-900/30">
                  {cat.agentCount} system packages
                </span>
                <div className="flex items-center gap-1 font-mono font-bold text-[10px] text-[#00f3ff] group-hover:translate-x-1 transition-transform">
                  <span>DEPLOY SPECS</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
