import React, { useState, useEffect } from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import { AGENTS } from '../data';
import { renderAgentIcon } from './DiscoverView';
import { 
  Star, 
  ShoppingCart, 
  Heart, 
  Folder, 
  File, 
  Terminal, 
  Play, 
  Code2, 
  Settings2, 
  Check, 
  ChevronRight, 
  Info,
  Layers,
  ArrowLeft,
  Users,
  Eye,
  FileCode,
  Sparkles,
  Download
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const AgentDetailsView: React.FC = () => {
  const { 
    selectedAgentId, 
    navigateTo, 
    addToCart, 
    isInCart, 
    toggleFavorite, 
    isFavorite 
  } = useMarketplace();

  // Find targeted agent
  const agent = AGENTS.find(a => a.id === selectedAgentId);

  // Tab State
  const [activeTab, setActiveTab] = useState<'overview' | 'files' | 'playground' | 'reviews'>('overview');

  // Interactive File Explorer state
  const [expandedFolders, setExpandedFolders] = useState<{ [key: string]: boolean }>({ 'data_analyst_agent': true, 'content_writer': true, 'email_assistant': true, 'code_reviewer': true });
  const [selectedFileContent, setSelectedFileContent] = useState<string>('');
  const [selectedFileName, setSelectedFileName] = useState<string>('');

  // Interactive Playground states
  const [playgroundInput, setPlaygroundInput] = useState<string>('');
  const [playgroundLogs, setPlaygroundLogs] = useState<string[]>([]);
  const [playgroundStepIdx, setPlaygroundStepIdx] = useState<number>(-1);
  const [playgroundFinalOutput, setPlaygroundFinalOutput] = useState<string>('');
  const [playgroundIsRunning, setPlaygroundIsRunning] = useState<boolean>(false);
  const [temperature, setTemperature] = useState<number>(0.7);
  const [maxTokens, setMaxTokens] = useState<number>(1024);

  // Toast confirmation message popups
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    if (agent) {
      setPlaygroundInput(agent.demoPlayground.defaultInput);
      setPlaygroundLogs([]);
      setPlaygroundStepIdx(-1);
      setPlaygroundFinalOutput('');
      setPlaygroundIsRunning(false);
      
      // Select first file by default
      if (agent.fileStructure && agent.fileStructure.length > 0) {
        const root = agent.fileStructure[0];
        if (root.children && root.children.length > 0) {
          const firstFile = root.children.find(c => c.type === 'file');
          if (firstFile) {
            setSelectedFileContent(firstFile.content || '');
            setSelectedFileName(firstFile.name);
          }
        }
      }
    }
  }, [agent]);

  if (!agent) {
    return (
      <div className="text-center py-24">
        <h3 className="text-white font-sans font-bold text-lg">Agent profile not located.</h3>
        <button onClick={() => navigateTo('discover')} className="mt-4 px-4 py-2 bg-[#00f3ff]/10 text-[#00f3ff] rounded-xl border border-[#00f3ff]/30 hover:bg-[#00f3ff]/20">
          Go To Home screen
        </button>
      </div>
    );
  }

  const alreadyCarted = isInCart(agent.id);
  const isFav = isFavorite(agent.id);

  // Triggering the custom toast popup
  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const handleAddToCart = () => {
    addToCart(agent.id);
    showToast(`"${agent.name}" added to shopping cart!`);
  };

  const handleInstantCheckout = () => {
    addToCart(agent.id);
    navigateTo('cart');
  };

  // Toggle Folder expansion inside files tab
  const toggleFolder = (folderName: string) => {
    setExpandedFolders(prev => ({ ...prev, [folderName]: !prev[folderName] }));
  };

  // Run dynamic playground simulation loops
  const runPlaygroundSimulation = () => {
    if (!playgroundInput.trim()) return;

    setPlaygroundIsRunning(true);
    setPlaygroundLogs([]);
    setPlaygroundStepIdx(-1);
    setPlaygroundFinalOutput('');

    const runSteps = async () => {
      for (let i = 0; i < agent.demoPlayground.steps.length; i++) {
        setPlaygroundStepIdx(i);
        setPlaygroundLogs(prev => [...prev, `[LOG ${new Date().toLocaleTimeString()}] ${agent.demoPlayground.steps[i]}`]);
        // Delay for realism
        await new Promise(resolve => setTimeout(resolve, 1400));
      }
      setPlaygroundFinalOutput(agent.demoPlayground.simulatedOutput);
      setPlaygroundIsRunning(false);
    };

    runSteps();
  };

  return (
    <div className="space-y-8 pb-32 text-left relative">
      {/* Toast Notification Container */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div 
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-6 right-6 bg-[#090f1c] border border-emerald-500/50 text-white px-5 py-3 rounded-xl shadow-[0_10px_30px_rgba(16,185,129,0.3)] z-50 flex items-center gap-3 font-sans text-xs"
          >
            <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <Check className="w-3.5 h-3.5" />
            </div>
            <span className="font-medium">{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Back button and directory track */}
      <div className="flex items-center gap-4 text-xs font-mono text-gray-500">
        <button 
          onClick={() => navigateTo('explore')}
          className="flex items-center gap-1 hover:text-white transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>DIRECTORY ARCHIVE</span>
        </button>
        <ChevronRight className="w-3 h-3" />
        <span className="text-gray-400 uppercase font-bold tracking-widest text-[#00f3ff]/80">{agent.name}</span>
      </div>

      {/* Main visual header pane */}
      <section className="glass-panel-neon-cyan rounded-3xl p-8 relative overflow-hidden flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
        <div className="absolute right-0 top-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute left-1/3 bottom-0 w-72 h-72 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none"></div>

        <div className="flex items-start gap-6 relative z-10 flex-1">
          {renderAgentIcon(agent.iconName, agent.iconColor)}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[10px] font-mono uppercase bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 px-2.5 py-0.5 rounded-md">
                {agent.category}
              </span>
              <div className="flex items-center gap-1 text-amber-400 text-xs font-bold pl-2 border-l border-white/10">
                <Star className="w-3.5 h-3.5 fill-current" />
                <span>{agent.rating}</span>
                <span className="text-gray-500 text-[10px] font-mono">({agent.reviewCount} user audits)</span>
              </div>
            </div>
            <h1 className="font-sans font-bold text-2xl md:text-3xl text-white tracking-tight leading-tight">
              {agent.name}
            </h1>
            <p className="text-sm text-gray-400 font-sans max-w-xl">
              {agent.tagline}
            </p>
          </div>
        </div>

        {/* Pricing Actions Box */}
        <div className="w-full lg:w-72 bg-[#090f1c]/90 border border-white/5 rounded-2xl p-6 relative z-10 space-y-4 shadow-lg self-stretch flex flex-col justify-between">
          <div className="flex items-baseline justify-between">
            <span className="text-[10px] uppercase font-mono tracking-widest text-gray-500 font-bold">LIFETIME BLUEPRINT LICENSE</span>
            <span className="text-2xl font-mono font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
              ${agent.price}
            </span>
          </div>

          <div className="space-y-2">
            <button
              id="details-action-instant-buy"
              onClick={handleInstantCheckout}
              className="w-full py-3 rounded-xl font-bold font-sans text-xs text-black bg-[#00f3ff] shadow-[0_0_15px_rgba(0,243,255,0.3)] hover:shadow-[0_0_20px_rgba(0,243,255,0.5)] transition-all cursor-pointer text-center hover:scale-[1.01]"
            >
              Integrate Now / Instant Checkout
            </button>
            <button
              id="details-action-cart-toggle"
              disabled={alreadyCarted}
              onClick={handleAddToCart}
              className={`w-full py-2.5 rounded-xl font-semibold font-sans text-xs border transition-all cursor-pointer flex items-center justify-center gap-2 ${
                alreadyCarted
                  ? 'border-emerald-500/30 bg-emerald-500/5 text-emerald-400 cursor-not-allowed'
                  : 'border-white/10 bg-white/5 text-white hover:bg-white/10 hover:border-white/20'
              }`}
            >
              <ShoppingCart className="w-3.5 h-3.5" />
              <span>{alreadyCarted ? 'Ready in Shopping Cart' : 'Reserve & Add to Cart'}</span>
            </button>
          </div>

          <div className="flex justify-between items-center text-[10px] text-gray-500 font-mono">
            <div className="flex items-center gap-1">
              <Check className="w-3 h-3 text-[#00f3ff]" />
              <span>Instant Packages</span>
            </div>
            <button
              id="details-action-favorite-toggle"
              onClick={() => toggleFavorite(agent.id)}
              className="flex items-center gap-1 hover:text-white transition-colors cursor-pointer"
            >
              <Heart className={`w-3 h-3 fill-current ${isFav ? 'text-rose-500' : ''}`} />
              <span>{isFav ? 'In Saved Lists' : 'Add Favorite'}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Tabs Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        {/* Navigation layout tabs left sidebar */}
        <div className="lg:col-span-1 bg-[#090f1cf2] border border-white/5 rounded-2xl p-4 space-y-1">
          <p className="text-[10px] uppercase font-mono tracking-widest text-[#00f3ff]/50 px-2 pb-2 font-bold">
            Specifications Tabs
          </p>
          <button
            id="tab-overview-btn"
            onClick={() => setActiveTab('overview')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-sans font-semibold transition-all cursor-pointer ${
              activeTab === 'overview' ? 'bg-[#00f3ff]/10 text-[#00f3ff] border border-[#00f3ff]/20' : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Info className="w-4 h-4" />
            <span>Structured Blueprint Overview</span>
          </button>
          <button
            id="tab-files-btn"
            onClick={() => setActiveTab('files')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-sans font-semibold transition-all cursor-pointer ${
              activeTab === 'files' ? 'bg-[#00f3ff]/10 text-[#00f3ff] border border-[#00f3ff]/20' : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Code2 className="w-4 h-4" />
            <span>Included Repository Files ({agent.fileStructure.length})</span>
          </button>
          <button
            id="tab-playground-btn"
            onClick={() => setActiveTab('playground')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-sans font-semibold transition-all cursor-pointer ${
              activeTab === 'playground' ? 'bg-[#bd00ff]/10 text-[#bd00ff] border border-[#bd00ff]/20 shadow-[0_0_10px_rgba(189,0,255,0.06)]' : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Terminal className="w-4 h-4 text-[#bd00ff]" />
            <span className="flex items-center gap-1.5">
              <span>Interactive Sandbox Test</span>
              <span className="px-1.5 py-0.5 rounded text-[8px] font-mono bg-[#bd00ff]/20 text-[#bd00ff] leading-none uppercase">Live Run</span>
            </span>
          </button>
          <button
            id="tab-reviews-btn"
            onClick={() => setActiveTab('reviews')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-sans font-semibold transition-all cursor-pointer ${
              activeTab === 'reviews' ? 'bg-[#00f3ff]/10 text-[#00f3ff] border border-[#00f3ff]/20' : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Auditors Reviews ({agent.reviewCount})</span>
          </button>
        </div>

        {/* Tab display pane */}
        <div className="lg:col-span-3 bg-[#090f1cf2] border border-white/5 rounded-2xl p-6 min-h-[480px]">
          {activeTab === 'overview' && (
            <div className="space-y-8 animate-fadeIn">
              <div className="space-y-3">
                <h3 className="font-sans font-bold text-lg text-white">Full Functional Overview</h3>
                <p className="text-gray-400 text-xs font-sans leading-relaxed">
                  {agent.detailedOverview}
                </p>
              </div>

              {/* Core capabilities list */}
              <div className="space-y-4">
                <h4 className="font-mono text-[10px] uppercase tracking-widest text-[#00f3ff] font-bold">Key Capabilities</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {agent.features.map((feat, idx) => (
                    <div key={idx} className="p-4 rounded-xl border border-white/5 bg-[#0e1628]/40 flex items-start gap-3">
                      <div className="p-1.5 rounded bg-cyan-500/10 border border-cyan-500/20 text-[#00f3ff] mt-0.5">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <span className="text-xs text-gray-300 font-sans leading-relaxed">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technologies specifications */}
              <div className="space-y-3 pt-4 border-t border-white/5">
                <h4 className="font-mono text-[10px] uppercase tracking-widest text-purple-400 font-bold">Integration Technology Stack</h4>
                <div className="flex flex-wrap gap-2 pt-1">
                  {agent.techStack.map(tech => (
                    <span key={tech} className="px-3 py-1.5 rounded-lg bg-purple-950/20 border border-purple-900/30 text-xs font-mono text-purple-400">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Screenshots section mimics looking at pictures */}
              <div className="space-y-3 pt-6 border-t border-white/5">
                <h4 className="font-mono text-[10px] uppercase tracking-widest text-pink-400 font-bold">Workspace Screenshot mockups</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="aspect-video rounded-xl border border-white/5 bg-[#070b13] flex items-center justify-center p-3 relative overflow-hidden group">
                    <div className="absolute inset-0 bg-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <Eye className="w-8 h-8 text-cyan-400 opacity-20 absolute group-hover:scale-110 transition-transform" />
                    <span className="font-mono text-[9px] text-gray-500">MOCKUP: ACTIVE RUN TIME LOGS</span>
                  </div>
                  <div className="aspect-video rounded-xl border border-white/5 bg-[#070b13] flex items-center justify-center p-3 relative overflow-hidden group">
                    <div className="absolute inset-0 bg-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <Eye className="w-8 h-8 text-purple-400 opacity-20 absolute group-hover:scale-110 transition-transform" />
                    <span className="font-mono text-[9px] text-gray-500">MOCKUP: VISUAL GRAPH CHART INTERFACE</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'files' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="space-y-1.5">
                <h3 className="font-sans font-bold text-lg text-white">Repository File Explorer</h3>
                <p className="text-xs text-gray-400 font-sans">
                  Inspect the source package hierarchy. Open files directly to examine the clean implementation lines.
                </p>
              </div>

              {/* Dual pane tactile file browser */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-5 rounded-2xl border border-white/5 bg-[#080d1a] overflow-hidden min-h-[380px]">
                {/* Left hand folder directory lists */}
                <div className="md:col-span-5 border-r border-white/5 p-4 space-y-3 overflow-y-auto max-h-[420px]">
                  <span className="text-[10px] uppercase font-mono tracking-widest text-[#00f3ff]/60 px-2 font-bold block">
                    Source Packages
                  </span>
                  <div className="space-y-1 text-xs font-mono">
                    {agent.fileStructure.map((node) => (
                      <div key={node.name} className="space-y-1">
                        {node.type === 'folder' ? (
                          <div className="space-y-1">
                            {/* Folder link trigger */}
                            <button
                              onClick={() => toggleFolder(node.name)}
                              className="w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-white hover:bg-white/5 cursor-pointer text-left"
                            >
                              <Folder className="w-4 h-4 text-amber-400 fill-amber-500/20" />
                              <span className="font-bold">{node.name}/</span>
                            </button>

                            {/* Sub items selection triggers */}
                            {expandedFolders[node.name] && node.children && (
                              <div className="pl-6 border-l border-white/5 space-y-0.5 mt-0.5">
                                {node.children.map(child => (
                                  <button
                                    key={child.name}
                                    id={`file-explorer-item-${child.name}`}
                                    onClick={() => {
                                      setSelectedFileContent(child.content || '');
                                      setSelectedFileName(child.name);
                                    }}
                                    className={`w-full flex items-center gap-2 px-2 py-1 rounded-md text-left transition-colors cursor-pointer ${
                                      selectedFileName === child.name 
                                        ? 'bg-[#00f3ff]/10 text-[#00f3ff] font-bold border border-[#00f3ff]/10' 
                                        : 'text-gray-400 hover:text-white hover:bg-white/5'
                                    }`}
                                  >
                                    <FileCode className={`w-3.5 h-3.5 ${selectedFileName === child.name ? 'text-[#00f3ff]' : 'text-gray-500'}`} />
                                    <span>{child.name}</span>
                                  </button>
                                ))}
                              </div>
                            )}
                          </div>
                        ) : (
                          <button
                            onClick={() => {
                              setSelectedFileContent(node.content || '');
                              setSelectedFileName(node.name);
                            }}
                            className={`w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-left cursor-pointer ${selectedFileName === node.name ? 'bg-[#00f3ff]/10 text-[#00f3ff]' : 'text-gray-400 hover:text-white'}`}
                          >
                            <File className="w-4 h-4 text-gray-400" />
                            <span>{node.name}</span>
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right hand Code visualization panel */}
                <div className="md:col-span-7 bg-[#050912]/80 flex flex-col justify-between min-h-[320px]">
                  {/* Panel head mock text */}
                  <div className="flex items-center justify-between border-b border-white/5 px-4 py-2 text-[10px] font-mono text-gray-500 bg-[#080d19]">
                    <span className="flex items-center gap-1.5 text-gray-400">
                      <Terminal className="w-3.5 h-3.5 text-[#00f3ff]" />
                      <span>{selectedFileName || 'Select a file'}</span>
                    </span>
                    <span className="text-[9px]">READ-ONLY CODE BUFFER</span>
                  </div>

                  {/* Program lines preview box */}
                  <div className="flex-1 p-4 font-mono text-[11px] leading-relaxed overflow-x-auto text-left max-h-[340px] overflow-y-auto">
                    {selectedFileContent ? (
                      <pre className="text-gray-300">
                        <code>
                          {selectedFileContent.split('\n').map((line, idx) => (
                            <div key={idx} className="flex gap-4 hover:bg-white/5 pl-1 rounded">
                              <span className="text-gray-600 select-none text-right w-5 inline-block">{idx + 1}</span>
                              <span className="text-emerald-400/90">{line}</span>
                            </div>
                          ))}
                        </code>
                      </pre>
                    ) : (
                      <div className="text-center text-gray-500 py-16">
                        No file coordinates chosen. Click on a file to inspect.
                      </div>
                    )}
                  </div>

                  {/* Actions inside source viewer */}
                  <div className="p-3 border-t border-white/5 bg-[#080d19] flex justify-between items-center text-[10px] font-mono text-gray-400">
                    <span>Syntax highlighter active</span>
                    <span className="text-sky-400">PRO PLAN LICENSED</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'playground' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="space-y-1.5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div>
                  <h3 className="font-sans font-bold text-lg text-white flex items-center gap-2">
                    <Terminal className="w-5 h-5 text-[#bd00ff]" />
                    <span>Deployer Simulation Sandbox</span>
                  </h3>
                  <p className="text-xs text-gray-400 font-sans mt-0.5">
                    Query mock prompts inside our interactive compiler state machine and test dynamic agent pipelines.
                  </p>
                </div>
                
                {/* Visual live token usage counter */}
                <span className="bg-[#bd00ff]/10 border border-[#bd00ff]/30 text-[#bd00ff] text-[10px] font-mono font-bold px-2 rounded-full px-2 py-0.5 tracking-wide">
                  QUOTA: UNLIMITED
                </span>
              </div>

              {/* Playground setup fields sliders */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-4 rounded-xl bg-[#080d1a] border border-white/5">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-mono tracking-widest text-gray-400 font-bold block">Model Temperature</label>
                  <input
                    type="range"
                    min="0.1"
                    max="1.0"
                    step="0.05"
                    value={temperature}
                    onChange={(e) => setTemperature(Number(e.target.value))}
                    className="w-full h-1 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-[#bd00ff]"
                  />
                  <div className="flex justify-between text-[9px] font-mono text-gray-500">
                    <span>0.1 (Precise)</span>
                    <span className="text-white">{temperature}</span>
                    <span>1.0 (Creative)</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-mono tracking-widest text-gray-400 font-bold block">Max Target Tokens</label>
                  <input
                    type="range"
                    min="256"
                    max="2048"
                    step="128"
                    value={maxTokens}
                    onChange={(e) => setMaxTokens(Number(e.target.value))}
                    className="w-full h-1 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-[#bd00ff]"
                  />
                  <div className="flex justify-between text-[9px] font-mono text-gray-500">
                    <span>256</span>
                    <span className="text-white">{maxTokens}</span>
                    <span>2048</span>
                  </div>
                </div>

                <div className="space-y-1.5 text-left">
                  <span className="text-[10px] uppercase font-mono tracking-widest text-gray-400 font-bold">API Gateway status</span>
                  <div className="font-mono text-xs text-emerald-400 font-bold flex items-center gap-1.5 mt-1 bg-emerald-950/20 border border-emerald-900/40 p-2 rounded-lg">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                    <span>NEX_GW_OK: READY</span>
                  </div>
                </div>
              </div>

              {/* Execution Form Input & Console Display */}
              <div className="space-y-4">
                <div className="space-y-1.5 text-left">
                  <span className="text-[10px] uppercase font-mono tracking-widest text-gray-400 font-bold">{agent.demoPlayground.inputLabel}</span>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder={agent.demoPlayground.placeholder}
                      value={playgroundInput}
                      onChange={(e) => setPlaygroundInput(e.target.value)}
                      disabled={playgroundIsRunning}
                      className="w-full bg-[#080d19] text-white px-4 py-3 rounded-xl text-xs font-sans border border-white/5 focus:border-[#bd00ff]/50 focus:outline-none placeholder-gray-500 disabled:opacity-50"
                    />
                    <button
                      id="playground-run-simulation"
                      disabled={playgroundIsRunning || !playgroundInput.trim()}
                      onClick={runPlaygroundSimulation}
                      className="px-5 py-3 font-medium text-xs rounded-xl text-black bg-gradient-to-r from-purple-500 to-fuchsia-400 hover:opacity-90 leading-tight transition-transform duration-100 cursor-pointer shadow-[0_0_15px_rgba(189,0,255,0.3)] hover:shadow-[0_0_20px_rgba(189,0,255,0.5)] flex items-center gap-1.5 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                    >
                      {playgroundIsRunning ? (
                        <>
                          <span className="w-3.5 h-3.5 border-2 border-black border-t-transparent rounded-full animate-spin"></span>
                          <span>Executing...</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-3.5 h-3.5 fill-current" />
                          <span>Dispatch Sandbox</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Console shell container displaying execution records */}
                <div className="rounded-2xl border border-white/5 bg-[#050811] overflow-hidden flex flex-col justify-between min-h-[290px]">
                  <div className="flex items-center justify-between border-b border-white/5 px-4 py-2 text-[10px] font-mono text-gray-500 bg-[#080d19]">
                    <span className="flex items-center gap-1.5 text-purple-400">
                      <Terminal className="w-3.5 h-3.5 glow-icon-purple" />
                      <span>CONSOLE LOGGER</span>
                    </span>
                    <span>PROCESS STREAMING</span>
                  </div>

                  {/* Logs scroll line */}
                  <div className="flex-1 p-5 font-mono text-[11px] space-y-2 overflow-y-auto max-h-[300px]">
                    {playgroundLogs.length === 0 && (
                      <div className="text-center text-gray-500 py-16">
                        No operations evaluated. Complete input details above and click 'Dispatch Sandbox' to verify processing lines.
                      </div>
                    )}

                    {playgroundLogs.map((log, idx) => (
                      <motion.div 
                        key={idx}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className={`text-left leading-normal ${idx === playgroundStepIdx ? 'text-[#00f3ff]' : 'text-gray-400'}`}
                      >
                        <span className="text-gray-600 mr-2">&gt;&gt;</span>
                        {log}
                      </motion.div>
                    ))}

                    {/* Highly stylized compiled markdown visual results */}
                    {playgroundFinalOutput && (
                      <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="mt-6 border-t border-dashed border-white/10 pt-6 space-y-4"
                      >
                        <div className="flex items-center gap-1 font-mono text-[10px] uppercase text-emerald-400 font-bold">
                          <Check className="w-3.5 h-3.5" />
                          <span>COMPILED OUTPUT RETRIEVED SUCCESSFULLY (MOCKED DATA)</span>
                        </div>

                        <div className="p-4 rounded-xl border border-emerald-500/10 bg-[#0a1523]/40 text-left text-xs font-sans text-gray-300 leading-relaxed shadow-[0_0_15px_rgba(16,185,129,0.03)] border-l-2 !border-l-emerald-500">
                          {/* Parse simple markdown tags manually for aesthetics */}
                          {playgroundFinalOutput.split('\n').map((para, pIdx) => {
                            if (para.startsWith('### ')) {
                              return <h4 key={pIdx} className="font-bold text-sm text-white mt-4 mb-2">{para.replace('### ', '')}</h4>;
                            } else if (para.startsWith('**')) {
                              return <p key={pIdx} className="font-bold text-white mt-2">{para}</p>;
                            } else if (para.startsWith('- **')) {
                              return (
                                <div key={pIdx} className="flex gap-2 pl-3 py-0.5">
                                  <span>•</span>
                                  <span>{para.replace('- ', '')}</span>
                                </div>
                              );
                            } else if (para.startsWith('```')) {
                              if (para === '```' || para === '```python' || para === '```javascript') return null;
                              return <pre key={pIdx} className="p-3 bg-black/60 rounded-lg text-emerald-400 text-[10px] font-mono overflow-x-auto my-3">{para}</pre>;
                            }
                            return <p key={pIdx} className="mt-1.5 opacity-90">{para}</p>;
                          })}
                        </div>
                      </motion.div>
                    )}
                  </div>

                  <div className="p-3 border-t border-white/5 bg-[#080d19] flex justify-between items-center text-[10px] font-mono text-gray-500">
                    <span>Memory allocations: OK</span>
                    <span className="text-emerald-400 font-bold">RUN COMPLETE</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="space-y-6 animate-fadeIn text-left">
              <div className="space-y-1.5 pb-4 border-b border-white/5">
                <h3 className="font-sans font-bold text-lg text-white">Auditors Evaluations</h3>
                <p className="text-xs text-gray-400 font-sans">
                  Read complete peer-to-peer analyses written by active developer team systems.
                </p>
              </div>

              <div className="space-y-4">
                {agent.reviews.map((rev) => (
                  <div key={rev.id} className="p-5 rounded-2xl border border-white/5 bg-[#0e1628]/30 space-y-3">
                    <div className="flex justify-between items-start gap-4">
                      {/* Writer avatar detail */}
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl overflow-hidden border border-white/5 bg-gray-800">
                          <img src={rev.avatar} alt={rev.user} className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <h4 className="font-bold font-sans text-xs text-white">{rev.user}</h4>
                          <span className="text-[9px] font-mono text-gray-500 uppercase">Verified Buyer • {rev.date}</span>
                        </div>
                      </div>

                      {/* Score stars */}
                      <div className="flex items-center gap-0.5 text-amber-400">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star 
                            key={i} 
                            className={`w-3.5 h-3.5 ${i < Math.floor(rev.rating) ? 'fill-current' : 'opacity-20'}`} 
                          />
                        ))}
                      </div>
                    </div>

                    <p className="text-xs text-gray-300 font-sans leading-relaxed pl-13">
                      "{rev.text}"
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
