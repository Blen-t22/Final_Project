
import React from 'react';
import { Bell, Search, User, ShieldCheck } from 'lucide-react';

export const TopNav: React.FC = () => {
  return (
    <header className="h-20 glass border-b border-white/5 flex items-center justify-between px-8 sticky top-0 z-10">
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-emerald-500 text-xs font-bold uppercase tracking-wider">System Optimal</span>
        </div>
        <div className="h-6 w-px bg-white/5" />
        <div className="text-slate-500 text-[10px] font-mono uppercase tracking-widest">
          Network Node: <span className="text-slate-300">EU-WEST-3</span>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="relative group hidden md:block">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-blue-500 transition-colors" />
          <input 
            type="text" 
            placeholder="Search intelligence..." 
            className="bg-white/5 border border-white/5 rounded-full py-2 pl-11 pr-4 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600/50 w-72 transition-all placeholder:text-slate-600"
          />
        </div>
        
        <button className="relative p-2 text-slate-400 hover:text-white hover:bg-white/5 rounded-full transition-all">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-[#020617]" />
        </button>

        <div className="flex items-center gap-4 pl-6 border-l border-white/5">
          <div className="text-right hidden lg:block">
            <p className="text-sm font-bold text-white leading-none">Alex Sentinel</p>
            <p className="text-[10px] text-slate-500 uppercase tracking-widest mt-1.5 font-bold">Security Architect</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-blue-600/20">
            <User className="w-5 h-5" />
          </div>
        </div>
      </div>
    </header>
  );
};
