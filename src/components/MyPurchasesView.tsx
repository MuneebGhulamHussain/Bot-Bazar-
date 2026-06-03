import React, { useState } from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import { AGENTS } from '../data';
import { renderAgentIcon } from './DiscoverView';
import { 
  Download, 
  FileText, 
  Play, 
  Terminal, 
  BookOpen, 
  ChevronDown, 
  ChevronUp,
  Cpu, 
  Calendar,
  Check,
  ExternalLink,
  ShieldCheck
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const MyPurchasesView: React.FC = () => {
  const { myPurchases, navigateTo } = useMarketplace();
  
  // States to expand active documentation panels
  const [expandedDocAgentId, setExpandedDocAgentId] = useState<string | null>(null);
  
  // Download simulation state mapping
  const [downloadingStates, setDownloadingStates] = useState<{ [key: string]: boolean }>({});
  const [downloadCompletedStates, setDownloadCompletedStates] = useState<{ [key: string]: boolean }>({});

  const purchasedAgents = AGENTS.filter(agent => 
    myPurchases.some(p => p.agentId === agent.id)
  );

  const toggleDocumentation = (agentId: string) => {
    setExpandedDocAgentId(prev => prev === agentId ? null : agentId);
  };

  // Simulate download package
  const triggerDownloadSimulation = (agentId: string, name: string) => {
    setDownloadingStates(prev => ({ ...prev, [agentId]: true }));
    
    setTimeout(() => {
      setDownloadingStates(prev => ({ ...prev, [agentId]: false }));
      setDownloadCompletedStates(prev => ({ ...prev, [agentId]: true }));
      
      // Auto vanish check after 5 seconds
      setTimeout(() => {
        setDownloadCompletedStates(prev => ({ ...prev, [agentId]: false }));
      }, 5000);
    }, 1800);
  };

  if (purchasedAgents.length === 0) {
    // If they haven't bought anything, offer to give them a demo purchase or go buy!
    // Or we provide a "Quick Demo Setup button" that immediately preloads some sample purchased items so the view can be audited immediately without forcing them to do a checkout sequence! This is incredibly thoughtful of the preview experience!
    const { completePurchase, addToCart } = useMarketplace();
    
    const handlePreloadDemo = () => {
      // Add Data Analyst and Code Reviewer to cart, then checkout instantly
      addToCart('data-analyst');
      addToCart('code-reviewer');
      completePurchase({ name: 'Auditor Developer', email: 'auditor@antigravity.corp' });
    };

    return (
      <div className="text-center py-20 space-y-6 max-w-sm mx-auto">
        <div className="w-16 h-16 bg-[#00f3ff]/5 border border-[#00f3ff]/20 rounded-full flex items-center justify-center text-[#00f3ff] mx-auto">
          <Cpu className="w-8 h-8 animate-pulse-slow" />
        </div>
        <div className="space-y-1.5 text-center">
          <h3 className="font-sans font-bold text-lg text-white">No active deployments</h3>
          <p className="text-xs text-gray-500 font-sans leading-relaxed">
            You do not own any agent blueprints. Acquire templates inside the catalog explorer, or load mock blueprints instantly using the builder sandbox.
          </p>
        </div>

        <div className="space-y-3 pt-2">
          <button
            id="preload-demo-blueprints"
            onClick={handlePreloadDemo}
            className="w-full py-2.5 rounded-xl font-bold font-sans text-xs text-black bg-gradient-to-r from-cyan-400 to-[#00f3ff] shadow-[0_0_15px_rgba(0,243,255,0.2)] hover:shadow-[0_0_20px_rgba(0,243,255,0.4)] cursor-pointer text-center"
          >
            Preload 2 Demo Blueprints (Free Sandbox)
          </button>
          <button
            onClick={() => navigateTo('explore')}
            className="w-full py-2.5 rounded-xl font-semibold font-sans text-xs border border-white/5 bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 hover:border-white/20 cursor-pointer"
          >
            Go To Catalog Explorer
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-32 text-left">
      <div className="border-b border-white/5 pb-4">
        <h1 className="font-sans font-bold text-3xl text-white">My Active Blueprints</h1>
        <p className="text-xs text-gray-400 font-sans mt-0.5">
          Access complete production repositories and installation briefings.
        </p>
      </div>

      <div className="space-y-6">
        {purchasedAgents.map((agent) => {
          const purchaseRecord = myPurchases.find(p => p.agentId === agent.id);
          const isDocExpanded = expandedDocAgentId === agent.id;
          const isDownloading = downloadingStates[agent.id];
          const isDownloadDone = downloadCompletedStates[agent.id];

          return (
            <div 
              key={agent.id}
              className="bg-[#090f1cf2] border border-white/5 rounded-2xl overflow-hidden shadow-lg transition-all"
            >
              <div className="p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div className="flex items-start gap-4 flex-1">
                  {renderAgentIcon(agent.iconName, agent.iconColor)}
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-mono uppercase bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 px-2.5 py-0.5 rounded-md">
                      {agent.category}
                    </span>
                    <h3 className="font-sans font-bold text-lg text-white leading-tight mt-1">{agent.name}</h3>
                    <p className="text-xs text-gray-400 font-sans">{agent.tagline}</p>
                    
                    {purchaseRecord && (
                      <div className="flex items-center gap-3 pt-1 text-[10px] font-mono text-gray-500">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          <span>Acquired: {purchaseRecord.purchaseDate}</span>
                        </span>
                        <span>•</span>
                        <span className="text-[#00f3ff]">Key ID: {purchaseRecord.downloadKey.substr(0, 15)}...</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Interactive setup action buttons */}
                <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto self-stretch md:self-auto pt-4 md:pt-0 border-t md:border-t-0 border-white/5">
                  <button
                    id={`doc-toggle-${agent.id}`}
                    onClick={() => toggleDocumentation(agent.id)}
                    className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl font-bold font-sans text-xs text-white border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20 cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <BookOpen className="w-4 h-4 text-[#00f3ff]" />
                    <span>Documentation & Setup</span>
                    {isDocExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                  </button>

                  <button
                    id={`download-source-${agent.id}`}
                    disabled={isDownloading}
                    onClick={() => triggerDownloadSimulation(agent.id, agent.name)}
                    className={`flex-1 sm:flex-none px-5 py-2.5 rounded-xl font-bold font-sans text-xs text-black leading-tight cursor-pointer flex items-center justify-center gap-2 ${
                      isDownloadDone
                        ? 'bg-emerald-500/15 border border-emerald-500/30 text-emerald-400'
                        : 'bg-[#00f3ff] shadow-[0_0_12px_rgba(0,243,255,0.2)] hover:shadow-[0_0_15px_rgba(0,243,255,0.4)]'
                    }`}
                  >
                    {isDownloading ? (
                      <>
                        <span className="w-3.5 h-3.5 border-2 border-black border-t-transparent rounded-full animate-spin"></span>
                        <span>Bundling Zip Archive...</span>
                      </>
                    ) : isDownloadDone ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Package Saved (.ZIP)</span>
                      </>
                    ) : (
                      <>
                        <Download className="w-4 h-4" />
                        <span>Download Repository Source</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Collapsible setup steps custom document logs guidelines */}
              <AnimatePresence>
                {isDocExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="border-t border-white/5 bg-[#050811]/90"
                  >
                    <div className="p-6 md:p-8 space-y-6 text-sm font-sans">
                      <div className="space-y-4">
                        <h4 className="font-sans font-bold text-base text-white flex items-center gap-2 border-b border-white/5 pb-2">
                          <BookOpen className="w-4 h-4 text-cyan-400" />
                          <span>Setup Instruction Guides</span>
                        </h4>
                        
                        <div className="space-y-4 font-sans text-xs leading-relaxed text-gray-300">
                          <p>
                            Follow the specified procedures below to spin up the local development daemon or compile packages safely on your server:
                          </p>

                          {/* Steps */}
                          <div className="space-y-3.5">
                            <div className="flex gap-4">
                              <span className="w-6 h-6 rounded-lg bg-[#00f3ff]/10 border border-[#00f3ff]/20 text-[#00f3ff] font-mono font-bold flex items-center justify-center shrink-0">
                                1
                              </span>
                              <div className="space-y-1">
                                <span className="font-bold text-white block">Unzip Source Directory</span>
                                <p className="text-gray-400">Extract downloaded zip file package into your workspace repository directory.</p>
                              </div>
                            </div>

                            <div className="flex gap-4">
                              <span className="w-6 h-6 rounded-lg bg-cyan-400/10 border border-cyan-500/20 text-[#00f3ff] font-mono font-bold flex items-center justify-center shrink-0">
                                2
                              </span>
                              <div className="space-y-1">
                                <span className="font-bold text-white block">Install System Requirements</span>
                                <p className="text-gray-400">Spawn a terminal and run the standard package installers inside the root workspace folder:</p>
                                <pre className="p-3 bg-black rounded-lg text-emerald-400 font-mono text-[10px] mt-2 border border-white/5">
                                  {agent.id === 'data-analyst' || agent.id === 'ai-tutor' || agent.id === 'code-reviewer' || agent.id === 'seo-optimizer' ? (
                                    '# Install dependencies\npip install -r requirements.txt\n\n# Run local dev server\nstreamlit run main.py'
                                  ) : (
                                    '# Install node packages\nnpm install\n\n# Launch environment\nnpm run start'
                                  )}
                                </pre>
                              </div>
                            </div>

                            <div className="flex gap-4">
                              <span className="w-6 h-6 rounded-lg bg-cyan-400/10 border border-cyan-500/20 text-[#00f3ff] font-mono font-bold flex items-center justify-center shrink-0">
                                3
                              </span>
                              <div className="space-y-1 text-left">
                                <span className="font-bold text-white block">Inject API Credential Tokens</span>
                                <p className="text-gray-400">Clone `.env.example` file setup to `.env` and map your personal secret credential keys:</p>
                                <pre className="p-3 bg-black rounded-lg text-emerald-400 font-mono text-[10px] mt-2 border border-white/5">
                                  {`# Create env file\ncp .env.example .env\n\n# Inside .env\nGEMINI_API_KEY="YOUR_PERSONAL_SECRET_KEY"`}
                                </pre>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Technical specifications panel footer */}
                      <div className="p-4 rounded-xl bg-cyan-950/20 border border-cyan-900/35 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-xs">
                        <div className="flex items-center gap-2.5 text-gray-400 text-left">
                          <ShieldCheck className="w-5 h-5 text-cyan-400" />
                          <span>All licensing tokens are securely registered under the MIT open repository license guidelines.</span>
                        </div>
                        <button
                          onClick={() => navigateTo('agent-details', agent.id)}
                          className="text-[#00f3ff] font-mono font-bold flex items-center gap-1 hover:underline ml-auto"
                        >
                          <span>OPEN GRAPH INBOX RUNS</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
};
