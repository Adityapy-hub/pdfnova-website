import React, { useState } from "react";
import { Check, Flame, CreditCard, Sparkles, CheckCircle, X, Loader2 } from "lucide-react";
import { PricingPlan } from "../types";

export default function Pricing() {
  const [isYearly, setIsYearly] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState<"form" | "success">("form");
  const [cardName, setCardName] = useState("");
  const [cardNumber, setCardNumber] = useState("");

  const plans: PricingPlan[] = [
    {
      name: "Lite Free",
      priceMonthly: 0,
      priceYearly: 0,
      description: "Perfect for testing essential converter utilities.",
      features: [
        "10 Conversions per day limit",
        "Document size limit up to 5MB",
        "All 12 standard PDF converters",
        "Basic file compression mode",
        "Auto-delete logs after 1 hour"
      ]
    },
    {
      name: "Nova Pro",
      priceMonthly: 15,
      priceYearly: 120, // $10/mo effective
      description: "Advanced AI tools and unrestricted high-speed rendering.",
      features: [
        "Unlimited Conversions every day",
        "Max document upload size up to 100MB",
        "High-fidelity server-side AI Summaries",
        "Unlimited conversational Chat with PDF",
        "Multi-language AI Document Translation",
        "Zero watermarks or advertisement placements",
        "Priority dedicated thread computing"
      ],
      isPopular: true
    },
    {
      name: "Enterprise",
      priceMonthly: 49,
      priceYearly: 390, // $32.50/mo effective
      description: "Secure dedicated team access and robust webhook integrations.",
      features: [
        "Up to 25 connected team members",
        "Unlimited document upload size",
        "Custom programmatic API secret endpoints",
        "Dedicated cloud storage (AWS / Cloudinary / Supabase)",
        "SAML Single-Sign-On integrations (SSO)",
        "99.9% uptime SLA guarantee",
        "24/7 Priority support hotline"
      ]
    }
  ];

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsCheckingOut(true);
    setTimeout(() => {
      setIsCheckingOut(false);
      setCheckoutStep("success");
    }, 1500);
  };

  const closeCheckout = () => {
    setSelectedPlan(null);
    setCheckoutStep("form");
    setCardName("");
    setCardNumber("");
  };

  return (
    <section id="pricing" className="py-24 relative select-none">
      
      {/* Background radial spotlights */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-neon-purple/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 -translate-y-1/2 w-96 h-96 bg-neon-blue/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-1.5 bg-neon-blue/10 border border-neon-blue/20 py-1 px-3.5 rounded-full text-xs text-neon-blue font-semibold mb-3 tracking-wide uppercase">
            <Flame className="w-3.5 h-3.5 animate-pulse" />
            <span>Elastic Pricing Architecture</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
            Plans Optimized for Absolute <span className="bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink bg-clip-text text-transparent">Scale & Speed</span>
          </h2>
          <p className="text-slate-400 mt-4 text-base">
            No long commitments. Select a license that matches your workflow or team volume. Cancel with single click anytime.
          </p>

          {/* Sliding Toggle Control */}
          <div className="flex items-center justify-center space-x-4 mt-10">
            <span className={`text-sm font-semibold transition-colors ${!isYearly ? "text-neon-blue font-bold" : "text-slate-400"}`}>
              Monthly billing
            </span>
            <button
              onClick={() => setIsYearly(!isYearly)}
              className="relative w-12 h-6.5 rounded-full bg-slate-900 border border-white/10 flex items-center p-0.5"
            >
              <div 
                className={`w-5.2 h-5.2 rounded-full bg-gradient-to-r from-neon-blue to-neon-purple transform transition-transform duration-200 ${isYearly ? "translate-x-5.2" : "translate-x-0"}`} 
              />
            </button>
            <span className={`text-sm font-semibold transition-colors flex items-center gap-1.5 ${isYearly ? "text-neon-purple font-bold" : "text-slate-400"}`}>
              <span>Yearly billing</span>
              <span className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] py-0.5 px-2 rounded-full uppercase tracking-wider font-bold shrink-0">
                Save 20%
              </span>
            </span>
          </div>
        </div>

        {/* Pricing Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((p, idx) => {
            const price = isYearly ? p.priceYearly : p.priceMonthly;
            const period = isYearly ? "year" : "mo";
            const isFree = price === 0;

            return (
              <div
                key={idx}
                className={`flex flex-col rounded-3xl relative overflow-hidden transition-all duration-300 group hover:-translate-y-1.5 ${p.isPopular ? "glass-panel-heavy border-neon-blue/40 ring-1 ring-neon-blue/20 p-8 shadow-2xl scale-102 lg:scale-105" : "glass-panel border-white/5 p-8 shadow-lg"}`}
              >
                
                {/* Popular Glow Bar */}
                {p.isPopular && (
                  <>
                    <div className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink" />
                    <span className="absolute top-4 right-4 bg-gradient-to-r from-neon-blue to-neon-purple text-slate-950 font-bold text-[9px] uppercase tracking-widest px-2.5 py-0.5 rounded-md shadow-lg flex items-center gap-1">
                      <Sparkles className="w-2.5 h-2.5 inline" />
                      MOST POPULAR
                    </span>
                  </>
                )}

                {/* Info block */}
                <div className="mb-6">
                  <h3 className="font-display font-bold text-xl text-white tracking-wide group-hover:text-neon-blue transition-colors">
                    {p.name}
                  </h3>
                  <p className="text-xs text-slate-400 mt-2.5 line-clamp-2 min-h-[32px]">
                    {p.description}
                  </p>
                </div>

                {/* Price block */}
                <div className="flex items-baseline mb-8">
                  <span className="font-display font-bold text-4xl text-white">
                    ${price}
                  </span>
                  <span className="text-slate-400 ml-1.5 text-sm">
                    /{period}
                  </span>
                </div>

                {/* Features Checklist */}
                <ul className="space-y-3.5 mb-8 flex-1 text-slate-300">
                  {p.features.map((f, fIdx) => (
                    <li key={fIdx} className="flex items-start text-xs leading-relaxed">
                      <Check className={`w-4 h-4 shrink-0 mr-2.5 mt-0.5 ${p.isPopular ? "text-neon-blue" : "text-neon-purple"}`} />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                {/* Action button */}
                <button
                  onClick={() => setSelectedPlan(p.name)}
                  className={`w-full py-3.5 px-4 rounded-xl font-bold text-xs tracking-wider uppercase transition-all duration-300 cursor-pointer ${p.isPopular ? "bg-gradient-to-r from-neon-blue to-neon-purple text-white shadow-lg shadow-neon-blue/20 hover:opacity-90 active:scale-98" : "bg-white/5 hover:bg-white/10 text-slate-200 border border-white/5 active:scale-98"}`}
                >
                  {isFree ? "Default Access" : `Enroll in ${p.name}`}
                </button>

              </div>
            );
          })}
        </div>
      </div>

      {/* PAYMENT BACKEND MOCK POPUP */}
      {selectedPlan && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="relative w-full max-w-md glass-panel-heavy p-6 sm:p-8 rounded-3xl shadow-2xl border border-white/10">
            
            {/* Close */}
            <button 
              onClick={closeCheckout}
              className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-white/5 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {checkoutStep === "form" ? (
              <form onSubmit={handleCheckoutSubmit} className="space-y-5">
                <div className="text-center mb-6">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-neon-blue/10 text-neon-blue mb-2">
                    <CreditCard className="w-5 h-5" />
                  </span>
                  <h4 className="font-display font-bold text-xl text-white">Upgrade Subscription</h4>
                  <p className="text-xs text-slate-400 mt-1">
                    Activating instant enterprise capabilities for <span className="text-neon-blue font-bold">{selectedPlan}</span>
                  </p>
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                    Account Billing Name
                  </label>
                  <input
                    type="text"
                    required
                    value={cardName}
                    onChange={(e) => setCardName(e.target.value)}
                    placeholder="E.g. Arthur Pendelton"
                    className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-white/5 text-xs text-white outline-none focus:border-neon-blue focus:ring-1 focus:ring-neon-blue"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                    Encrypted Card Placement
                  </label>
                  <div className="relative flex items-center">
                    <input
                      type="text"
                      required
                      maxLength={19}
                      value={cardNumber}
                      placeholder="4000 1234 5678 9010"
                      onChange={(e) => {
                        let val = e.target.value.replace(/\s?/g, '').replace(/(\d{4})/g, '$1 ').trim();
                        setCardNumber(val);
                      }}
                      className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-white/5 text-xs text-white outline-none focus:border-neon-blue focus:ring-1 focus:ring-neon-blue font-mono"
                    />
                    <CreditCard className="absolute right-4 w-4 h-4 text-slate-500" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                      Expiry Date
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="MM/YY"
                      maxLength={5}
                      className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-white/5 text-xs text-white text-center"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                      Security Verification (CVV)
                    </label>
                    <input
                      type="password"
                      required
                      placeholder="***"
                      maxLength={4}
                      className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-white/5 text-xs text-white text-center font-mono"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isCheckingOut}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-neon-blue to-neon-purple text-white font-bold text-xs tracking-widest uppercase hover:opacity-95 shadow-lg flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    {isCheckingOut ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Verifying Escrow...</span>
                      </>
                    ) : (
                      "Sign Secure Agreement"
                    )}
                  </button>
                </div>
              </form>
            ) : (
              <div className="text-center py-6 space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mx-auto text-emerald-400">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h4 className="font-display font-bold text-xl text-white">License Successfully Provisioned!</h4>
                <p className="text-xs text-slate-400 max-w-[280px] mx-auto leading-relaxed">
                  Excellent choice! Your client portal email is updated and <span className="text-neon-blue font-semibold">{selectedPlan}</span> license nodes are successfully mapped.
                </p>
                <div className="pt-4">
                  <button
                    onClick={closeCheckout}
                    className="px-5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 font-semibold text-xs border border-white/5 cursor-pointer"
                  >
                    Dismiss Console
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>
      )}

    </section>
  );
}
