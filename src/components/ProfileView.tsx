import React, { useState } from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import { AGENTS } from '../data';
import { 
  User, 
  Mail, 
  Building, 
  Cpu, 
  Key, 
  Check, 
  ShieldCheck, 
  Settings, 
  Bookmark,
  Sparkles
} from 'lucide-react';

export const ProfileView: React.FC = () => {
  const { userProfile, setUserProfile, myPurchases, favorites } = useMarketplace();
  const [name, setName] = useState(userProfile.name);
  const [email, setEmail] = useState(userProfile.email);
  const [company, setCompany] = useState(userProfile.company);
  const [role, setRole] = useState(userProfile.role);
  const [isSaved, setIsSaved] = useState(false);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setUserProfile(prev => ({
      ...prev,
      name,
      email,
      company,
      role,
    }));
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div className="space-y-8 pb-32 text-left animate-fadeIn">
      <div className="border-b border-white/5 pb-4">
        <h1 className="font-sans font-bold text-3xl text-white">Developer profile</h1>
        <p className="text-xs text-gray-400 font-sans mt-0.5">
          Configure your workspace credential integrations and global parameters.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Profile Card Fields Column */}
        <div className="lg:col-span-2 bg-[#090f1cf2] border border-white/5 rounded-2xl p-8 space-y-6">
          <h3 className="font-sans font-bold text-lg text-white">Identity Parameters</h3>
          
          <form onSubmit={handleSaveProfile} className="space-y-5 text-xs font-sans">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-1.5 text-left">
                <label className="text-[10px] uppercase font-mono tracking-widest text-gray-400 font-bold block">Developer Name</label>
                <div className="relative">
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-[#080d19] text-white pl-10 pr-4 py-3 rounded-xl border border-white/5 focus:border-[#00f3ff]/50 focus:outline-none"
                  />
                  <User className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-gray-500" />
                </div>
              </div>

              <div className="space-y-1.5 text-left">
                <label className="text-[10px] uppercase font-mono tracking-widest text-gray-400 font-bold block">Registered Correspondence</label>
                <div className="relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-[#080d19] text-white pl-10 pr-4 py-3 rounded-xl border border-white/5 focus:border-[#00f3ff]/50 focus:outline-none"
                  />
                  <Mail className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-gray-500" />
                </div>
              </div>

              <div className="space-y-1.5 text-left">
                <label className="text-[10px] uppercase font-mono tracking-widest text-gray-400 font-bold block">Company / Workspace</label>
                <div className="relative">
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="w-full bg-[#080d19] text-white pl-10 pr-4 py-3 rounded-xl border border-white/5 focus:border-[#00f3ff]/50 focus:outline-none"
                  />
                  <Building className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-gray-500" />
                </div>
              </div>

              <div className="space-y-1.5 text-left">
                <label className="text-[10px] uppercase font-mono tracking-widest text-gray-400 font-bold block">Focus Role Title</label>
                <div className="relative">
                  <input
                    type="text"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="w-full bg-[#080d19] text-white pl-10 pr-4 py-3 rounded-xl border border-white/5 focus:border-[#00f3ff]/50 focus:outline-none"
                  />
                  <Settings className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-gray-500" />
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/5 flex items-center justify-between gap-4">
              <span className="text-[10px] font-mono text-gray-500">Workspace data auto-synchronizes locally.</span>
              <button
                type="submit"
                id="profile-save-trigger"
                className="px-6 py-2.5 rounded-xl font-bold font-sans text-xs text-black bg-[#00f3ff] hover:opacity-90 transition-all cursor-pointer flex items-center gap-1.5"
              >
                {isSaved ? (
                  <>
                    <Check className="w-3.5 h-3.5 animate-bounce-slow" />
                    <span>Parameters Synchronized!</span>
                  </>
                ) : (
                  <span>Update Profile Parameters</span>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Right Column Metrics Panel */}
        <div className="bg-[#090f1cf2] border border-white/5 rounded-2xl p-6 space-y-6 text-xs text-left shadow-lg">
          <h3 className="font-sans font-bold text-sm text-white">License summary</h3>
          
          <div className="space-y-4 font-sans">
            <div className="p-4 rounded-xl border border-white/5 bg-[#080d19]/40 space-y-1">
              <span className="text-gray-500 font-mono text-[9px] uppercase font-bold block">ACTIVE TIER TARGET</span>
              <span className="text-sm font-bold text-white flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#00f3ff] glow-icon-cyan" />
                <span>NEXUS PRO PLAN</span>
              </span>
              <p className="text-[10px] text-gray-400 font-sans">Unlimited sandbox deployments configured.</p>
            </div>

            <div className="grid grid-cols-2 gap-3 text-center">
              <div className="p-3.5 rounded-xl bg-white/5 border border-white/5">
                <span className="font-mono text-[#00f3ff] text-lg font-bold block">{myPurchases.length}</span>
                <span className="text-[9px] font-mono uppercase text-gray-500 block mt-1">Owned Blueprints</span>
              </div>
              <div className="p-3.5 rounded-xl bg-white/5 border border-white/5">
                <span className="font-mono text-purple-400 text-lg font-bold block">{favorites.length}</span>
                <span className="text-[9px] font-mono uppercase text-gray-500 block mt-1">Starred Specialities</span>
              </div>
            </div>

            {/* Simulated API Key bindings block */}
            <div className="p-4 rounded-xl border border-[#00f3ff]/20 bg-[#00f3ff]/5 space-y-2">
              <span className="text-gray-400 font-mono text-[9px] uppercase font-bold block flex items-center gap-1">
                <Key className="w-3 h-3 text-[#00f3ff]" />
                <span>API Keys mapped</span>
              </span>
              <div className="flex items-center justify-between font-mono text-[10px] text-emerald-400 bg-emerald-950/20 border border-emerald-900/35 px-2 py-1 rounded">
                <span>GEMINI_API_KEY</span>
                <span className="font-sans font-semibold">● ACTIVE</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
