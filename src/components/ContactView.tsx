import React, { useState } from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import { 
  Mail, 
  User, 
  MessageSquare, 
  Send, 
  CheckCircle, 
  Info,
  ShieldCheck
} from 'lucide-react';

export const ContactView: React.FC = () => {
  const { userProfile } = useMarketplace();
  const [name, setName] = useState(userProfile.name);
  const [email, setEmail] = useState(userProfile.email);
  const [message, setMessage] = useState('');
  
  // Loading & success flags
  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    setIsSending(true);

    setTimeout(() => {
      setIsSending(false);
      setIsSent(true);
      setMessage('');
      
      setTimeout(() => {
        setIsSent(false);
      }, 5000);
    }, 1500);
  };

  return (
    <div className="space-y-12 pb-32 max-w-2xl text-left animate-fadeIn">
      <div className="border-b border-white/5 pb-4">
        <h1 className="font-sans font-bold text-3xl text-white">Contact support desk</h1>
        <p className="text-xs text-gray-400 font-sans mt-0.5">
          Submit technical system inquiries or raise general licensing requests.
        </p>
      </div>

      <div className="bg-[#090f1cf2] border border-white/5 rounded-2xl p-8 space-y-6 relative overflow-hidden">
        {isSent && (
          <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-sans flex items-start gap-3 animate-fadeIn">
            <CheckCircle className="w-5 h-5 mt-0.5" />
            <div>
              <span className="font-bold block text-white">Correspondence Transmitted Successfully!</span>
              Your diagnostic logs and inquiry were securely piped into our Support Desk system. An engineering response will reach your mailbox within 4-6 hours.
            </div>
          </div>
        )}

        <form onSubmit={handleSendMessage} className="space-y-5 text-xs font-sans">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-1.5 text-left">
              <label className="text-[10px] uppercase font-mono tracking-widest text-gray-400 font-bold block">Your Name</label>
              <div className="relative">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-[#080d19] text-white pl-10 pr-4 py-3 rounded-xl border border-white/5 focus:border-[#00f3ff]/50 focus:outline-none"
                />
                <User className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-gray-500" />
              </div>
            </div>

            <div className="space-y-1.5 text-left">
              <label className="text-[10px] uppercase font-mono tracking-widest text-gray-400 font-bold block">Your Email</label>
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#080d19] text-white pl-10 pr-4 py-3 rounded-xl border border-white/5 focus:border-[#00f3ff]/50 focus:outline-none"
                />
                <Mail className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-gray-500" />
              </div>
            </div>
          </div>

          <div className="space-y-1.5 text-left">
            <label className="text-[10px] uppercase font-mono tracking-widest text-gray-400 font-bold block">Inquiry Brief / Message Details</label>
            <div className="relative">
              <textarea
                required
                rows={5}
                placeholder="Briefly detail what you request help with..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full bg-[#080d19] text-white pl-10 pr-4 py-3 rounded-xl border border-white/5 focus:border-[#00f3ff]/50 focus:outline-none resize-none font-sans"
              />
              <MessageSquare className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-gray-500" />
            </div>
          </div>

          <div className="pt-4 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-[10px] font-mono text-gray-500">
              <ShieldCheck className="w-4 h-4 text-[#00f3ff]" />
              <span>Diagnostic SSL channels active.</span>
            </div>
            
            <button
              type="submit"
              id="contact-submit-trigger"
              disabled={isSending}
              className="px-6 py-3 rounded-xl font-bold font-sans text-xs text-black bg-[#00f3ff] shadow-[0_0_12px_rgba(0,243,255,0.2)] hover:shadow-[0_0_20px_rgba(0,243,255,0.4)] transition-all cursor-pointer flex items-center justify-center gap-1.5 min-w-[140px] disabled:opacity-50"
            >
              {isSending ? (
                <>
                  <span className="w-3.5 h-3.5 border-2 border-black border-t-transparent rounded-full animate-spin"></span>
                  <span>Transmitting...</span>
                </>
              ) : (
                <>
                  <Send className="w-3.5 h-3.5" />
                  <span>Transmit Message</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
