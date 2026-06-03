import React, { useState } from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import { AGENTS } from '../data';
import { 
  CreditCard, 
  User, 
  Mail, 
  Building, 
  Cpu, 
  ShieldCheck, 
  Sparkles,
  ArrowLeft,
  Check
} from 'lucide-react';

export const CheckoutView: React.FC = () => {
  const { cart, userProfile, completePurchase, navigateTo } = useMarketplace();

  // Local form coordinates
  const [fullName, setFullName] = useState(userProfile.name);
  const [email, setEmail] = useState(userProfile.email);
  const [company, setCompany] = useState(userProfile.company);
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'sandbox' | 'github'>('sandbox');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  
  // Loading visual progress state
  const [isSettling, setIsSettling] = useState(false);
  const [settlingStep, setSettlingStep] = useState('');

  const cartAgents = AGENTS.filter(agent => cart.includes(agent.id));
  const subtotal = cartAgents.reduce((sum, item) => sum + item.price, 0);

  const handleSubmitPurchase = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim()) return;

    setIsSettling(true);
    setSettlingStep('Verifying security hashes...');
    
    // Simulate transaction step sequences
    setTimeout(() => {
      setSettlingStep('Locking sandbox subscription codes...');
      setTimeout(() => {
        setSettlingStep('Structuring repository download tokens...');
        setTimeout(() => {
          completePurchase({ name: fullName, email });
          setIsSettling(false);
        }, 1200);
      }, 1000);
    }, 1000);
  };

  return (
    <div className="space-y-8 pb-32 text-left">
      {/* Back to Cart indicator */}
      <button 
        onClick={() => navigateTo('cart')}
        className="flex items-center gap-1.5 text-xs text-gray-500 font-mono hover:text-white transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>RETURN TO CART BUFFERS</span>
      </button>

      <div className="border-b border-white/5 pb-4">
        <h1 className="font-sans font-bold text-3xl text-white">Simulated checkout desk</h1>
        <p className="text-xs text-gray-400 font-sans mt-0.5">
          Process your sandbox deployment licensing credentials.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left hand side Payment Forms */}
        <div className="lg:col-span-8">
          <form onSubmit={handleSubmitPurchase} className="bg-[#090f1cf2] border border-white/5 rounded-2xl p-8 space-y-6">
            {isSettling ? (
              <div className="py-16 text-center space-y-4">
                <div className="w-16 h-16 border-4 border-[#00f3ff] border-t-transparent rounded-full animate-spin mx-auto"></div>
                <div className="space-y-1">
                  <h3 className="font-sans font-bold text-lg text-white">Settling Sandboxes...</h3>
                  <p className="text-xs text-gray-400 font-mono">{settlingStep}</p>
                </div>
              </div>
            ) : (
              <>
                <h3 className="font-sans font-bold text-lg text-white">Billing Information</h3>
                
                {/* Visual Fields Form Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs font-sans">
                  <div className="space-y-1.5 text-left">
                    <label className="text-[10px] uppercase font-mono tracking-widest text-gray-400 font-bold block">Developer Full Name</label>
                    <div className="relative">
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full bg-[#080d19] text-white pl-10 pr-4 py-3 rounded-xl border border-white/5 focus:border-[#00f3ff]/50 focus:outline-none"
                      />
                      <User className="absolute left-3.5 top-3.5 w-4 h-4 text-gray-500" />
                    </div>
                  </div>

                  <div className="space-y-1.5 text-left">
                    <label className="text-[10px] uppercase font-mono tracking-widest text-gray-400 font-bold block">Correspondence Email</label>
                    <div className="relative">
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-[#080d19] text-white pl-10 pr-4 py-3 rounded-xl border border-white/5 focus:border-[#00f3ff]/50 focus:outline-none"
                      />
                      <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-gray-500" />
                    </div>
                  </div>

                  <div className="space-y-1.5 text-left md:col-span-2">
                    <label className="text-[10px] uppercase font-mono tracking-widest text-gray-400 font-bold block">Company / Team Workspace Name</label>
                    <div className="relative">
                      <input
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        className="w-full bg-[#080d19] text-white pl-10 pr-4 py-3 rounded-xl border border-white/5 focus:border-[#00f3ff]/50 focus:outline-none"
                      />
                      <Building className="absolute left-3.5 top-3.5 w-4 h-4 text-gray-500" />
                    </div>
                  </div>
                </div>

                {/* Simulated Payment Credentials Selector */}
                <div className="space-y-3 pt-4 border-t border-white/5">
                  <h4 className="font-sans font-bold text-sm text-white">Simulated Payment Method</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Sandbox bypass selection */}
                    <div
                      id="pay-opt-sandbox"
                      onClick={() => setPaymentMethod('sandbox')}
                      className={`p-4 rounded-xl border cursor-pointer transition-all ${
                        paymentMethod === 'sandbox' 
                          ? 'bg-[#00f3ff]/5 border-[#00f3ff] text-white' 
                          : 'bg-white/5 border-white/5 hover:border-white/10 text-gray-400'
                      }`}
                    >
                      <div className="flex justify-between items-center mb-2">
                        <Cpu className={`w-5 h-5 ${paymentMethod === 'sandbox' ? 'text-[#00f3ff]' : 'text-gray-500'}`} />
                        {paymentMethod === 'sandbox' && <span className="w-2 h-2 bg-[#00f3ff] rounded-full"></span>}
                      </div>
                      <span className="font-sans font-bold text-xs block text-white">Active Pro Sandbox</span>
                      <span className="text-[10px] text-gray-500 font-mono">Bypasses Credit Fees</span>
                    </div>

                    {/* GitHub sync selection */}
                    <div
                      id="pay-opt-github"
                      onClick={() => setPaymentMethod('github')}
                      className={`p-4 rounded-xl border cursor-pointer transition-all ${
                        paymentMethod === 'github' 
                          ? 'bg-[#bd00ff]/5 border-[#bd00ff] text-white' 
                          : 'bg-white/5 border-white/5 hover:border-white/10 text-gray-400'
                      }`}
                    >
                      <div className="flex justify-between items-center mb-2">
                        <Sparkles className={`w-5 h-5 ${paymentMethod === 'github' ? 'text-[#bd00ff]' : 'text-gray-500'}`} />
                        {paymentMethod === 'github' && <span className="w-2 h-2 bg-[#bd00ff] rounded-full"></span>}
                      </div>
                      <span className="font-sans font-bold text-xs block text-white">OAuth Sync Account</span>
                      <span className="text-[10px] text-gray-500 font-mono">Deducts Dev Credits</span>
                    </div>

                    {/* Credit card template selection */}
                    <div
                      id="pay-opt-card"
                      onClick={() => setPaymentMethod('card')}
                      className={`p-4 rounded-xl border cursor-pointer transition-all ${
                        paymentMethod === 'card' 
                          ? 'bg-cyan-500/5 border-sky-500 text-white' 
                          : 'bg-white/5 border-white/5 hover:border-white/10 text-gray-400'
                      }`}
                    >
                      <div className="flex justify-between items-center mb-2">
                        <CreditCard className={`w-5 h-5 ${paymentMethod === 'card' ? 'text-cyan-400' : 'text-gray-500'}`} />
                        {paymentMethod === 'card' && <span className="w-2 h-2 bg-sky-500 rounded-full"></span>}
                      </div>
                      <span className="font-sans font-bold text-xs block text-white">Simulated Card Detail</span>
                      <span className="text-[10px] text-gray-500 font-mono">Test dummy lines</span>
                    </div>
                  </div>
                </div>

                {/* Sub credit fields when 'Card' is selected */}
                {paymentMethod === 'card' && (
                  <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/5 text-xs font-sans animate-fadeIn">
                    <div className="col-span-3 space-y-1">
                      <label className="text-[9px] uppercase font-mono tracking-widest text-gray-400">Card Number (Virtual Sandbox)</label>
                      <input
                        type="text"
                        placeholder="4111 2222 3333 4444"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        className="w-full bg-[#080d19] text-white px-3 py-3 rounded-xl border border-white/5 focus:border-[#00f3ff]/50 focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[9px] uppercase font-mono tracking-widest text-gray-400">Expiry</label>
                      <input
                        type="text"
                        placeholder="MM / YY"
                        value={expiry}
                        onChange={(e) => setExpiry(e.target.value)}
                        className="w-full bg-[#080d19] text-white px-3 py-3 rounded-xl border border-white/5 focus:border-[#00f3ff]/50 focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[9px] uppercase font-mono tracking-widest text-gray-400">CVV</label>
                      <input
                        type="text"
                        placeholder="123"
                        value={cvv}
                        onChange={(e) => setCvv(e.target.value)}
                        className="w-full bg-[#080d19] text-white px-3 py-3 rounded-xl border border-white/5 focus:border-[#00f3ff]/50 focus:outline-none"
                      />
                    </div>
                  </div>
                )}

                {/* Complete verification actions */}
                <div className="pt-6 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-2 text-[10px] font-mono text-gray-500">
                    <ShieldCheck className="w-4 h-4 text-[#00f3ff]" />
                    <span>Complete secure sandbox SSL authentication standards.</span>
                  </div>
                  <button
                    type="submit"
                    id="checkout-complete-trigger"
                    className="px-8 py-3 rounded-xl font-bold font-sans text-xs text-black bg-gradient-to-r from-cyan-400 to-[#00f3ff] shadow-[0_0_15px_rgba(0,243,255,0.3)] hover:shadow-[0_0_25px_rgba(0,243,255,0.5)] cursor-pointer text-center"
                  >
                    Confirm Sandbox Purchase
                  </button>
                </div>
              </>
            )}
          </form>
        </div>

        {/* Right side Invoice order listings preview */}
        <div className="lg:col-span-4 bg-[#090f1cf2] border border-white/5 rounded-2xl p-6 space-y-4 shadow-lg">
          <h3 className="font-sans font-bold text-sm text-white">Cart items summaries</h3>
          <div className="space-y-3 max-h-60 overflow-y-auto">
            {cartAgents.map(item => (
              <div key={item.id} className="flex justify-between items-center text-xs border-b border-white/5 pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded bg-white/5 border border-white/5 flex items-center justify-center p-1 text-sky-400">
                    <Cpu className="w-4 h-4 text-[#00f3ff]" />
                  </div>
                  <div className="text-left">
                    <h4 className="font-sans font-bold text-white text-xs">{item.name}</h4>
                    <span className="text-[9px] font-mono text-gray-500 uppercase">License: Basic</span>
                  </div>
                </div>
                <span className="font-mono text-white font-bold">${item.price}</span>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-white/5 flex justify-between items-baseline font-sans">
            <span className="text-xs text-gray-400">Total charge licensing</span>
            <span className="text-2xl font-mono font-bold text-[#00f3ff]">${subtotal}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
