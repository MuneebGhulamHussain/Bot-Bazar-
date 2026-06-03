import React from 'react';
import { 
  Activity, 
  TrendingUp, 
  Cpu, 
  Clock, 
  ShieldCheck, 
  DollarSign, 
  Zap,
  BarChart2
} from 'lucide-react';

export const AnalyticsView: React.FC = () => {
  // Statistics items arrays
  const metrics = [
    { label: 'Cumulative Dispatch loops', count: '14,248 runs', trend: '+15.2% MoM', icon: Cpu, color: 'text-cyan-400 bg-cyan-950/20 border-cyan-500/20' },
    { label: 'API Quotas consumed', count: '102.4K units', trend: 'Active Pro Plan', icon: Zap, color: 'text-purple-400 bg-purple-950/20 border-purple-500/20' },
    { label: 'Calculated Developer Savings', count: '$1,840.00', trend: 'LIFETIME EARNINGS', icon: DollarSign, color: 'text-emerald-400 bg-emerald-950/20 border-emerald-500/20' },
    { label: 'System Success Rate', count: '99.82%', trend: 'OPTIMIZED LATENCY', icon: ShieldCheck, color: 'text-[#00f3ff] bg-sky-950/20 border-sky-500/20' },
  ];

  // Visual graph specs
  const activities = [
    { hour: '08:00', load: 82, label: 'Data Analyst Run' },
    { hour: '10:00', load: 94, label: 'Code Reviewer Audit' },
    { hour: '12:00', load: 45, label: 'SEO Opt Agent' },
    { hour: '14:00', load: 60, label: 'Quiz Gen Draft' },
    { hour: '16:00', load: 88, label: 'CRM Assistant Pipeline' },
    { hour: '18:00', load: 15, label: 'Blog Outline Write' },
  ];

  return (
    <div className="space-y-8 pb-32 text-left animate-fadeIn">
      <div className="border-b border-white/5 pb-4">
        <h1 className="font-sans font-bold text-3xl text-white">Auditor Live Analytics</h1>
        <p className="text-xs text-gray-400 font-sans mt-0.5">
          Real-time metrics auditing your deployed sandboxes load levels.
        </p>
      </div>

      {/* Grid of metrics blocks */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((m, idx) => {
          const Icon = m.icon;
          return (
            <div key={idx} className="p-5 rounded-xl bg-[#090f1cf2] border border-white/5 space-y-4">
              <div className="flex justify-between items-start">
                <span className="text-[10px] font-mono text-gray-400 uppercase font-bold">{m.label}</span>
                <div className={`p-2 rounded-lg border ${m.color}`}>
                  <Icon className="w-4 h-4" />
                </div>
              </div>
              <div className="space-y-1">
                <span className="text-xl font-mono text-white font-bold block">{m.count}</span>
                <span className="text-[10px] font-mono text-emerald-400">{m.trend}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* CSS Graphical Loads Chart display bar matching corporate design */}
      <div className="p-6 rounded-2xl bg-[#090f1cf2] border border-[#00f3ff]/15 space-y-6">
        <h3 className="font-sans font-bold text-sm text-white flex items-center gap-2">
          <BarChart2 className="w-4 h-4 text-cyan-400" />
          <span>Hourly Sandbox Core Utilization (%)</span>
        </h3>

        <div className="flex items-end justify-between gap-3 h-52 pt-8 font-mono text-[10px] text-gray-500">
          {activities.map((act, idx) => (
            <div key={idx} className="flex-1 flex flex-col items-center gap-3 group shrink-0">
              {/* Dynamic numeric percentages hover load */}
              <span className="opacity-0 group-hover:opacity-100 transition-opacity text-cyan-400 font-bold mb-1">
                {act.load}%
              </span>
              
              {/* Animated CSS column bars */}
              <div className="w-full bg-[#0a1222] rounded-lg h-36 relative overflow-hidden flex items-end">
                <div 
                  className="w-full bg-gradient-to-t from-[#bd00ff] to-[#00f3ff] rounded-md shadow-[0_0_15px_rgba(0,243,255,0.4)] transition-all duration-1000"
                  style={{ height: `${act.load}%` }}
                ></div>
              </div>
              
              <div className="text-center">
                <span className="text-white block font-medium">{act.hour}</span>
                <span className="text-[9px] text-gray-500 font-sans line-clamp-1">{act.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
