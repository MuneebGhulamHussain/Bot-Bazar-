import React, { useState } from 'react';
import { 
  Slack, 
  Workflow, 
  Database, 
  Code,
  CheckCircle,
  AlertCircle,
  Blocks,
  Zap
} from 'lucide-react';

export const IntegrationsView: React.FC = () => {
  const [integrations, setIntegrations] = useState([
    { id: 'slack', name: 'Slack workspaces Integration', desc: 'Auto-feed agent summary diagnostic outputs in corporate channels.', icon: Slack, connected: true },
    { id: 'zapier', name: 'Zapier Automation Webhooks', desc: 'Pipe raw inputs from over 5,000+ custom applications.', icon: Zap, connected: false },
    { id: 'sql', name: 'SQL/NoSQL Vector Databases', desc: 'Secure local storage to dump agent logs and training buffers.', icon: Database, connected: true },
    { id: 'github', name: 'GitHub Action Repositories', desc: 'Activate automated code evaluations on pull requests.', icon: Code, connected: false },
  ]);

  const toggleConnection = (id: string) => {
    setIntegrations(prev => prev.map(item => {
      if (item.id === id) {
        return { ...item, connected: !item.connected };
      }
      return item;
    }));
  };

  return (
    <div className="space-y-8 pb-32 text-left animate-fadeIn">
      <div className="border-b border-white/5 pb-4">
        <h1 className="font-sans font-bold text-3xl text-white">Security Integrations</h1>
        <p className="text-xs text-gray-400 font-sans mt-0.5">
          Connect your precompiled templates securely with corporate operations, webhooks, and databases.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {integrations.map((item) => {
          const Icon = item.icon;
          return (
            <div 
              key={item.id}
              className={`p-6 rounded-2xl bg-[#090f1cf2] border transition-all duration-300 ${
                item.connected 
                  ? 'border-cyan-500/30 shadow-[0_0_15px_rgba(0,243,255,0.03)]' 
                  : 'border-white/5 hover:border-white/10'
              }`}
            >
              <div className="flex justify-between items-start mb-4">
                <div className={`p-3 rounded-xl ${item.connected ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20' : 'bg-white/5 text-gray-400'}`}>
                  <Icon className="w-5 h-5" />
                </div>
                
                <button
                  id={`integration-toggle-${item.id}`}
                  onClick={() => toggleConnection(item.id)}
                  className={`px-3 py-1.5 rounded-lg text-[10px] font-mono tracking-wider uppercase font-bold border transition-colors cursor-pointer ${
                    item.connected
                      ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/20'
                      : 'bg-[#00f3ff]/10 border-[#00f3ff]/20 text-[#00f3ff] hover:bg-[#00f3ff]/20'
                  }`}
                >
                  {item.connected ? 'Connected' : 'Hook Adapter'}
                </button>
              </div>

              <div className="space-y-1">
                <h3 className="font-sans font-bold text-sm text-white">{item.name}</h3>
                <p className="text-xs text-gray-400 font-sans leading-relaxed">{item.desc}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
