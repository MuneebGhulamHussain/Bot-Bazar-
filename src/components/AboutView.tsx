import React from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import { Compass, ShieldCheck, Heart, Users, Target, Rocket } from 'lucide-react';

export const AboutView: React.FC = () => {
  const { navigateTo } = useMarketplace();

  return (
    <div className="space-y-12 pb-32 max-w-4xl text-left animate-fadeIn">
      <div className="border-b border-white/5 pb-4">
        <h1 className="font-sans font-bold text-3xl text-white">About the NEXUS platform</h1>
        <p className="text-xs text-gray-400 font-sans mt-0.5">
          Connecting modular, reusable engineering with modern autonomous technology.
        </p>
      </div>

      <section className="p-8 rounded-3xl bg-[#090f1cf2] border border-white/5 space-y-4 relative overflow-hidden">
        <div className="absolute right-0 bottom-0 w-80 h-80 bg-[#00f3ff]/5 rounded-full blur-3xl pointer-events-none"></div>
        <h3 className="font-sans font-bold text-xl text-white flex items-center gap-2">
          <Target className="w-5 h-5 text-cyan-400" />
          <span>Our Vision & Mission</span>
        </h3>
        <p className="text-gray-400 text-xs font-sans leading-relaxed">
          Building AI-driven utilities shouldn't mandate starting lines from scratch every single time. Modern teams spend half their velocity configuring identical API structures, requirements layers, sitemap scrapers, or memory matrices. 
        </p>
        <p className="text-gray-400 text-xs font-sans leading-relaxed">
          <strong>NEXUS</strong> is a dedicated workspace component repository where developers can browse production-grade architectural templates with simulated live compilers, purchase lifetimes rights licenses, and deploy secure standalone instances instantly.
        </p>
      </section>

      {/* Target Audience Bento row */}
      <section className="space-y-6">
        <h3 className="font-sans font-bold text-lg text-white">Target Auditor Demographics</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs font-sans">
          <div className="p-5 rounded-2xl bg-[#090f1cf2] border border-white/5 space-y-3">
            <div className="p-2.5 rounded bg-cyan-500/10 border border-cyan-500/20 text-[#00f3ff] w-fit">
              <Users className="w-4 h-4" />
            </div>
            <h4 className="font-sans font-bold text-sm text-white">Startups & Devs</h4>
            <p className="text-gray-400 leading-normal">
              Bypass code configuration drag. Go from cloned repository to verified live deployment in under 15 minutes.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#090f1cf2] border border-white/5 space-y-3">
            <div className="p-2.5 rounded bg-purple-500/10 border border-purple-500/20 text-purple-400 w-fit">
              <Rocket className="w-4 h-4" />
            </div>
            <h4 className="font-sans font-bold text-sm text-white">Corporate Teams</h4>
            <p className="text-gray-400 leading-normal">
              Retain absolute customer data containment by deploying standalone packages inside private local environments.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#090f1cf2] border border-white/5 space-y-3">
            <div className="p-2.5 rounded bg-pink-500/10 border border-pink-500/20 text-pink-400 w-fit">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <h4 className="font-sans font-bold text-sm text-white">Academic Students</h4>
            <p className="text-gray-400 leading-normal">
              Examine clean implementations of advanced agentic frameworks like LangChain, BeautifulSoup, or streamlit dashboards.
            </p>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <div className="p-8 rounded-2xl bg-gradient-to-r from-sky-950/10 to-[#0e172a] border border-[#00f3ff]/20 text-center space-y-4">
        <h3 className="font-sans font-bold text-lg text-white">Ready to examine pre-engineered structures?</h3>
        <button
          onClick={() => navigateTo('explore')}
          className="px-6 py-2.5 rounded-xl font-bold font-sans text-xs text-black bg-[#00f3ff] shadow-[0_0_12px_rgba(0,243,255,0.2)] hover:shadow-[0_0_20px_rgba(0,243,255,0.4)] whitespace-nowrap cursor-pointer hover:scale-[1.01] transition-transform"
        >
          Explore Registry blue prints
        </button>
      </div>
    </div>
  );
};
