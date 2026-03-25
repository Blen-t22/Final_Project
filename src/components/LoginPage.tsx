
import React, { useState } from 'react';
import { ShieldCheck, Lock, User, ChevronRight, Zap, Globe, Shield, Cpu, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

interface LoginPageProps {
  onLogin: () => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [showLogin, setShowLogin] = useState(false);

  return (
    <div className="min-h-screen bg-[#020617] overflow-x-hidden selection:bg-blue-500/30">
      {/* Background Orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-600/10 rounded-full blur-[120px]" />
      </div>

      {/* Navigation */}
      <nav className="relative z-10 flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-600/20">
            <ShieldCheck className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-bold text-white tracking-tighter font-display">SENTINEL AI</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
          <a href="#" className="hover:text-white transition-colors">Platform</a>
          <a href="#" className="hover:text-white transition-colors">Solutions</a>
          <a href="#" className="hover:text-white transition-colors">Intelligence</a>
          <a href="#" className="hover:text-white transition-colors">Enterprise</a>
        </div>
        <button 
          onClick={() => setShowLogin(true)}
          className="bg-white text-black px-6 py-2.5 rounded-full font-bold text-sm hover:bg-slate-200 transition-all active:scale-95"
        >
          Access Dashboard
        </button>
      </nav>

      {/* Hero Section */}
      <main className="relative z-10 max-w-7xl mx-auto px-8 pt-20 pb-32">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold mb-6">
              <Zap className="w-3 h-3" />
              <span>V2.0 NOW LIVE WITH QUANTUM DETECTION</span>
            </div>
            <h1 className="text-6xl lg:text-8xl font-bold font-display leading-[0.9] tracking-tighter mb-8 text-gradient">
              Next-Gen <br /> AI Firewall.
            </h1>
            <p className="text-xl text-slate-400 max-w-lg mb-10 leading-relaxed">
              Sentinel AI leverages deep learning to predict and neutralize threats before they reach your network. Enterprise-grade security, simplified.
            </p>
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={() => setShowLogin(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full font-bold flex items-center gap-2 transition-all blue-glow group"
              >
                Get Started
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="bg-slate-900 hover:bg-slate-800 text-white border border-slate-800 px-8 py-4 rounded-full font-bold transition-all">
                Watch Demo
              </button>
            </div>
            
            <div className="mt-16 flex items-center gap-8 opacity-50 grayscale">
              <span className="text-xs font-bold tracking-widest uppercase">Trusted By</span>
              <div className="flex gap-6">
                <div className="w-24 h-6 bg-slate-800 rounded" />
                <div className="w-20 h-6 bg-slate-800 rounded" />
                <div className="w-28 h-6 bg-slate-800 rounded" />
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-blue-600/20 blur-[100px] rounded-full animate-pulse" />
            <div className="relative glass rounded-3xl p-8 border-white/10 shadow-2xl animate-float">
              <div className="flex items-center justify-between mb-8">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-rose-500" />
                  <div className="w-3 h-3 rounded-full bg-amber-500" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500" />
                </div>
                <div className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Live Threat Feed</div>
              </div>
              <div className="space-y-4">
                {[
                  { label: 'DDoS Attack Neutralized', time: '2s ago', color: 'text-rose-400' },
                  { label: 'VPN Tunnel Established', time: '12s ago', color: 'text-emerald-400' },
                  { label: 'AI Model Re-trained', time: '1m ago', color: 'text-blue-400' },
                  { label: 'Port Scan Blocked', time: '3m ago', color: 'text-amber-400' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5">
                    <div className="flex items-center gap-3">
                      <div className={cn("w-2 h-2 rounded-full", item.color.replace('text', 'bg'))} />
                      <span className="text-sm font-medium text-slate-200">{item.label}</span>
                    </div>
                    <span className="text-[10px] font-mono text-slate-500">{item.time}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8 pt-8 border-t border-white/5 flex justify-between items-center">
                <div>
                  <p className="text-[10px] text-slate-500 uppercase font-bold mb-1">Protection Status</p>
                  <p className="text-emerald-400 font-bold">100% SECURE</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-slate-500 uppercase font-bold mb-1">Active Threats</p>
                  <p className="text-white font-bold">0</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mt-40">
          {[
            { icon: BrainCircuit, title: 'Neural Detection', desc: 'Self-learning models that adapt to new attack vectors in milliseconds.' },
            { icon: Globe, title: 'Global Edge', desc: 'Distributed protection across 40+ global nodes for zero-latency security.' },
            { icon: Shield, title: 'Zero Trust', desc: 'Identity-aware access control that never assumes trust, always verifies.' },
          ].map((feature, i) => (
            <div key={i} className="glass p-8 rounded-3xl glass-hover group">
              <div className="w-12 h-12 bg-blue-600/10 rounded-2xl flex items-center justify-center mb-6 border border-blue-500/20 group-hover:bg-blue-600 transition-colors">
                <feature.icon className="w-6 h-6 text-blue-400 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
              <p className="text-slate-400 leading-relaxed text-sm">{feature.desc}</p>
            </div>
          ))}
        </div>
      </main>

      {/* Login Modal Overlay */}
      {showLogin && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
            onClick={() => setShowLogin(false)}
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="relative max-w-md w-full glass p-8 rounded-3xl border-white/10 shadow-2xl"
          >
            <div className="text-center mb-10">
              <div className="mx-auto w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mb-4 shadow-lg shadow-blue-600/20">
                <ShieldCheck className="text-white w-10 h-10" />
              </div>
              <h2 className="text-3xl font-bold text-white tracking-tight font-display">Welcome Back</h2>
              <p className="mt-2 text-slate-400">Secure Admin Access</p>
            </div>
            
            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); onLogin(); }}>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-slate-500" />
                </div>
                <input
                  type="text"
                  required
                  className="block w-full pl-12 pr-4 py-4 bg-slate-950/50 border border-white/10 rounded-2xl text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
                  placeholder="Username"
                />
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-slate-500" />
                </div>
                <input
                  type="password"
                  required
                  className="block w-full pl-12 pr-4 py-4 bg-slate-950/50 border border-white/10 rounded-2xl text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
                  placeholder="Password"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 px-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl transition-all shadow-lg shadow-blue-600/20 active:scale-95 mt-4"
              >
                Login to Sentinel
              </button>
              
              <button 
                type="button"
                onClick={() => setShowLogin(false)}
                className="w-full py-4 text-slate-500 hover:text-slate-300 text-sm font-medium transition-colors"
              >
                Cancel
              </button>
            </form>
          </motion.div>
        </div>
      )}

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/5 py-12 px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3">
            <ShieldCheck className="text-blue-600 w-6 h-6" />
            <span className="text-lg font-bold text-white tracking-tighter font-display">SENTINEL AI</span>
          </div>
          <div className="flex gap-8 text-sm text-slate-500">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Security</a>
          </div>
          <p className="text-sm text-slate-600">© 2026 Sentinel AI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

import { BrainCircuit } from 'lucide-react';
