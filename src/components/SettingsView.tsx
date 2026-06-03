import React, { useState } from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import { 
  Settings, 
  Key, 
  Check, 
  Trash2, 
  RotateCcw, 
  ShieldAlert,
  Sliders,
  Cpu
} from 'lucide-react';

export const SettingsView: React.FC = () => {
  const { userProfile, setUserProfile, clearCart } = useMarketplace();
  
  // API key coordinates
  const [geminiKey, setGeminiKey] = useState('AI_STUDIO_INJECTED_ACTIVE_TOKEN');
  const [isSaved, setIsSaved] = useState(false);
  
  // Switches
  const [sandboxBypass, setSandboxBypass] = useState(true);
  const [telemetry, setTelemetry] = useState(false);

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  const handleDestructiveReset = () => {
    localStorage.clear();
    clearCart();
    window.location.reload();
  };

  return (
    <div className="space-y-10 pb-32 text-left animate-fadeIn">
      <div className="border-b border-white/5 pb-4">
        <h1 className="font-sans font-bold text-3xl text-white">System Settings</h1>
        <p className="text-xs text-gray-400 font-sans mt-0.5">
          Calibrate system variables, Sandbox credentials overrides, and local database keys.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Main Parameters Configuration Form */}
        <div className="lg:col-span-2 space-y-6">
          <form onSubmit={handleSaveSettings} className="bg-[#090f1cf2] border border-white/5 rounded-2xl p-8 space-y-6">
            <h3 className="font-sans font-bold text-lg text-white flex items-center gap-2">
              <Key className="w-5 h-5 text-cyan-400" />
              <span>Integration API Credentials</span>
            </h3>

            <div className="space-y-4 text-xs font-sans">
              <div className="p-4 rounded-xl bg-cyan-950/20 border border-cyan-900/35 text-xs text-gray-400 leading-normal">
                Credentials are automatically routed server-side to secure integrations. Key properties are invisible to browser clients.
              </div>

              <div className="space-y-1.5 text-left">
                <label className="text-[10px] uppercase font-mono tracking-widest text-gray-400 font-bold block">Gemini API Key Proxy Token</label>
                <input
                  type="password"
                  value={geminiKey}
                  onChange={(e) => setGeminiKey(e.target.value)}
                  className="w-full bg-[#080d19] text-white px-4 py-3 rounded-xl border border-white/5 focus:border-[#00f3ff]/50 focus:outline-none font-mono"
                />
              </div>
            </div>

            {/* Sandbox override setups */}
            <div className="space-y-4 pt-6 border-t border-white/5">
              <h3 className="font-sans font-bold text-base text-white flex items-center gap-2">
                <Sliders className="w-5 h-5 text-purple-400" />
                <span>Compiler Sandbox Flags</span>
              </h3>

              <div className="space-y-3 font-sans text-xs">
                {/* Free sandbox bypass */}
                <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5">
                  <div>
                    <span className="font-bold text-white block">Checkout Sandbox Override</span>
                    <span className="text-gray-400 text-[10px]">Forces free sandbox bypass during transaction dockets checkout.</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={sandboxBypass}
                    onChange={(e) => setSandboxBypass(e.target.checked)}
                    className="w-5 h-5 accent-[#00f3ff] cursor-pointer"
                  />
                </div>

                {/* Telemetry switch */}
                <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5">
                  <div>
                    <span className="font-bold text-white block">Anonymized telemetry logging</span>
                    <span className="text-gray-400 text-[10px]">Feeds performance summaries to improve statistical modeling.</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={telemetry}
                    onChange={(e) => setTelemetry(e.target.checked)}
                    className="w-5 h-5 accent-[#00f3ff] cursor-pointer"
                  />
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/5 flex justify-end">
              <button
                type="submit"
                id="settings-save-trigger"
                className="px-6 py-2.5 rounded-xl font-bold font-sans text-xs text-black bg-[#00f3ff] hover:opacity-90 transition-all cursor-pointer flex items-center gap-1.5"
              >
                {isSaved ? (
                  <>
                    <Check className="w-3.5 h-3.5 animate-bounce-slow" />
                    <span>Configuration Flushed & Saved!</span>
                  </>
                ) : (
                  <span>Flush & Save Variables</span>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Right side Destructive reset dashboard */}
        <div className="bg-[#090f1cf2] border border-red-500/10 rounded-2xl p-6 space-y-6 text-xs text-left shadow-lg">
          <h3 className="font-sans font-bold text-sm text-red-400 flex items-center gap-1.5 leading-none">
            <ShieldAlert className="w-5 h-5" />
            <span>Destructive actions</span>
          </h3>

          <div className="space-y-4 font-sans">
            <p className="text-gray-400 text-[11px] leading-relaxed">
              Flush local cache parameters. This will fully wipe any cart contents, purchased agent credentials, favorite stars, and user profile parameters from browser local storage keys.
            </p>

            <button
              id="settings-destructive-wipe"
              onClick={handleDestructiveReset}
              className="w-full py-2.5 rounded-xl font-bold font-sans text-xs text-white border border-red-500/20 bg-red-500/10 hover:bg-red-500/20 transition-all cursor-pointer flex items-center justify-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Full Factory Reset (Local Cache)</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
