import React, { useState } from "react";
import { Sparkles, LayoutDashboard, Key, Shield, User, Menu, X, LogIn, CheckCircle } from "lucide-react";

interface NavbarProps {
  currentView: "main" | "admin";
  setCurrentView: (view: "main" | "admin") => void;
  onScrollTo: (sectionId: string) => void;
  hasApiKey: boolean;
}

export default function Navbar({ currentView, setCurrentView, onScrollTo, hasApiKey }: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [user, setUser] = useState<{ email: string } | null>(null);
  const [modalFeedback, setModalFeedback] = useState("");

  const handleAction = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setModalFeedback("Please fill out all fields.");
      return;
    }
    setUser({ email });
    setModalFeedback(isSignUp ? "Account created successfully!" : "Logged in successfully!");
    setTimeout(() => {
      setIsLoginModalOpen(false);
      setModalFeedback("");
    }, 1500);
  };

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <>
      <header id="navbar-main" className="sticky top-0 z-40 w-full glass-panel border-b border-white/5 shadow-2xl backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div 
              className="flex items-center space-x-2 cursor-pointer group"
              onClick={() => {
                setCurrentView("main");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            >
              <div className="relative w-9 h-9 flex items-center justify-center rounded-xl bg-gradient-to-br from-neon-blue via-neon-purple to-neon-pink p-[1px] transition-transform group-hover:scale-105">
                <div className="w-full h-full rounded-[11px] bg-slate-950 flex items-center justify-center">
                  <Sparkles className="w-4.5 h-4.5 text-neon-blue group-hover:text-neon-pink transition-colors" />
                </div>
                <div className="absolute -inset-0.5 rounded-xl bg-neon-blue/20 blur opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <span className="font-display font-bold text-xl tracking-wide bg-gradient-to-r from-white via-slate-100 to-neon-blue bg-clip-text text-transparent group-hover:text-white transition-colors">
                PDF<span className="text-neon-blue">Nova</span>
              </span>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
              <button 
                onClick={() => { setCurrentView("main"); onScrollTo("workspace"); }} 
                className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${currentView === "main" ? "text-neon-blue bg-white/5" : "text-slate-300 hover:text-white hover:bg-white/5"}`}
              >
                Workspace & Tools
              </button>
              <button 
                onClick={() => { setCurrentView("main"); onScrollTo("features"); }} 
                className="px-3 py-2 text-sm font-medium text-slate-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
              >
                Features
              </button>
              <button 
                onClick={() => { setCurrentView("main"); onScrollTo("pricing"); }} 
                className="px-3 py-2 text-sm font-medium text-slate-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
              >
                Pricing
              </button>
              <button 
                onClick={() => { setCurrentView("main"); onScrollTo("faqs"); }} 
                className="px-3 py-2 text-sm font-medium text-slate-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
              >
                FAQ
              </button>
              <button 
                onClick={() => setCurrentView(currentView === "admin" ? "main" : "admin")} 
                className={`px-3 py-2 text-sm font-medium rounded-lg transition-all flex items-center space-x-1.5 ${currentView === "admin" ? "text-neon-pink bg-pink-500/10 border border-neon-pink/20" : "text-slate-300 hover:text-neon-pink hover:bg-white/5"}`}
              >
                <LayoutDashboard className="w-4 h-4" />
                <span>Admin Console</span>
              </button>
            </nav>

            {/* Active API Status Indicator & Profile */}
            <div className="hidden md:flex items-center space-x-4">
              <div className="flex items-center space-x-2 bg-slate-900/60 py-1.5 px-3 rounded-full border border-white/5 text-xs text-slate-400">
                <span className={`w-2 h-2 rounded-full ${hasApiKey ? "bg-emerald-400 animate-pulse" : "bg-amber-400 animate-pulse"}`} />
                <span>{hasApiKey ? "Gemini Server Active" : "Gemini Standard Mock"}</span>
              </div>

              {user ? (
                <div className="flex items-center space-x-3">
                  <div className="flex flex-col items-end">
                    <span className="text-xs text-slate-300 font-medium truncate max-w-[120px]">{user.email}</span>
                    <span className="text-[10px] text-neon-blue uppercase tracking-wider font-bold">Pro Active</span>
                  </div>
                  <button 
                    onClick={handleLogout} 
                    className="p-2 text-slate-400 hover:text-white bg-white/5 hover:bg-white/10 rounded-lg transition-colors text-xs"
                    title="Logout"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <button 
                  onClick={() => { setIsSignUp(false); setIsLoginModalOpen(true); }}
                  className="relative group overflow-hidden px-4 py-2 rounded-xl bg-gradient-to-r from-neon-blue to-neon-purple p-[1px] text-sm font-semibold text-white shadow-lg transition-transform hover:scale-102"
                >
                  <span className="absolute inset-0 bg-slate-950 opacity-90 transition-opacity group-hover:opacity-60" />
                  <span className="relative flex items-center space-x-1.5">
                    <LogIn className="w-4 h-4" />
                    <span>Access Portal</span>
                  </span>
                </button>
              )}
            </div>

            {/* Hamburger Mobile Menu button */}
            <div className="md:hidden flex items-center space-x-2">
              <div className="flex items-center space-x-1 bg-slate-900/60 py-1 px-2 rounded-full border border-white/5 text-[10px] text-slate-400">
                <span className={`w-1.5 h-1.5 rounded-full ${hasApiKey ? "bg-emerald-400" : "bg-amber-400"}`} />
              </div>
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
                className="p-2 text-slate-400 hover:text-white focus:outline-none focus:ring-2 focus:ring-neon-blue rounded-lg"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-white/5 bg-slate-950/95 space-y-1 px-4 py-3 shadow-inner">
            <button 
              onClick={() => { setCurrentView("main"); onScrollTo("workspace"); setIsMobileMenuOpen(false); }}
              className="block w-full text-left px-3 py-2 text-base font-medium text-slate-300 hover:text-white hover:bg-white/5 rounded-md"
            >
              Workspace & Tools
            </button>
            <button 
              onClick={() => { setCurrentView("main"); onScrollTo("features"); setIsMobileMenuOpen(false); }}
              className="block w-full text-left px-3 py-2 text-base font-medium text-slate-300 hover:text-white hover:bg-white/5 rounded-md"
            >
              Features
            </button>
            <button 
              onClick={() => { setCurrentView("main"); onScrollTo("pricing"); setIsMobileMenuOpen(false); }}
              className="block w-full text-left px-3 py-2 text-base font-medium text-slate-300 hover:text-white hover:bg-white/5 rounded-md"
            >
              Pricing
            </button>
            <button 
              onClick={() => { setCurrentView("main"); onScrollTo("faqs"); setIsMobileMenuOpen(false); }}
              className="block w-full text-left px-3 py-2 text-base font-medium text-slate-300 hover:text-white hover:bg-white/5 rounded-md"
            >
              FAQ
            </button>
            <button 
              onClick={() => { setCurrentView(currentView === "admin" ? "main" : "admin"); setIsMobileMenuOpen(false); }}
              className="w-full text-left px-3 py-2 text-base font-medium text-neon-pink bg-pink-500/5 hover:bg-pink-500/10 rounded-md flex items-center space-x-2"
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Admin Console</span>
            </button>

            {user ? (
              <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-400">Signed in as</p>
                  <p className="text-sm text-white font-medium truncate max-w-[170px]">{user.email}</p>
                </div>
                <button 
                  onClick={() => { handleLogout(); setIsMobileMenuOpen(false); }} 
                  className="px-3 py-1.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 hover:text-red-300 text-xs rounded-md"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="pt-4 border-t border-white/5">
                <button 
                  onClick={() => { setIsSignUp(false); setIsLoginModalOpen(true); setIsMobileMenuOpen(false); }}
                  className="w-full py-2.5 rounded-xl bg-gradient-to-r from-neon-blue to-neon-purple text-center text-sm font-semibold text-white block hover:opacity-90"
                >
                  Access Portal
                </button>
              </div>
            )}
          </div>
        )}
      </header>

      {/* Login & Sign Up Modal */}
      {isLoginModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="relative w-full max-w-md glass-panel-heavy p-6 sm:p-8 rounded-3xl shadow-2xl animate-fade-in border border-white/10">
            {/* Close Button */}
            <button 
              onClick={() => setIsLoginModalOpen(false)}
              className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-white/5 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header */}
            <div className="text-center mb-6">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-neon-blue to-neon-purple p-[1px] mb-3">
                <div className="w-full h-full rounded-[15px] bg-slate-950 flex items-center justify-center">
                  <Shield className="w-5 h-5 text-neon-blue" />
                </div>
              </div>
              <h3 className="font-display font-bold text-2xl text-white">
                {isSignUp ? "Create your account" : "Welcome back"}
              </h3>
              <p className="text-sm text-slate-400 mt-1">
                {isSignUp ? "Join PDFNova to access server-side suite" : "Sign in to manage your document intelligence"}
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleAction} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                  Email Address
                </label>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com" 
                  required
                  className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-white/5 focus:border-neon-blue focus:ring-1 focus:ring-neon-blue transition-colors text-white text-sm"
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Security Key / Password
                  </label>
                  {!isSignUp && (
                    <span className="text-[10px] text-neon-blue cursor-pointer hover:underline">
                      Forgot?
                    </span>
                  )}
                </div>
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••" 
                  required
                  className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-white/5 focus:border-neon-blue focus:ring-1 focus:ring-neon-blue transition-colors text-white text-sm"
                />
              </div>

              {modalFeedback && (
                <div className={`p-3 rounded-xl text-center text-xs font-medium ${modalFeedback.includes("success") || modalFeedback.includes("created") ? "bg-emerald-500/10 text-emerald-300 border border-emerald-500/20" : "bg-red-500/10 text-red-300 border border-red-500/20"}`}>
                  {modalFeedback.includes("success") || modalFeedback.includes("created") ? <CheckCircle className="w-4 h-4 inline mr-1.5" /> : null}
                  {modalFeedback}
                </div>
              )}

              <button 
                type="submit"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink text-white font-medium text-sm hover:opacity-90 shadow-lg active:scale-98 transition-all hover:shadow-neon-blue/20"
              >
                {isSignUp ? "Regsiter Account" : "Access Console"}
              </button>
            </form>

            {/* Switch Mode */}
            <div className="text-center mt-6 pt-4 border-t border-white/5 text-xs text-slate-400">
              {isSignUp ? (
                <>
                  Already have an account?{" "}
                  <button onClick={() => { setIsSignUp(false); setModalFeedback(""); }} className="text-neon-blue hover:underline font-bold">
                    Login
                  </button>
                </>
              ) : (
                <>
                  New to PDFNova?{" "}
                  <button onClick={() => { setIsSignUp(true); setModalFeedback(""); }} className="text-neon-blue hover:underline font-bold">
                    Create account
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
