
import React from 'react';
import { Globe, ShieldAlert, MapPin } from 'lucide-react';
import { cn } from '../lib/utils';

const attackPoints = [
  { country: 'China', city: 'Beijing', count: 124, color: 'bg-rose-500' },
  { country: 'Russia', city: 'Moscow', count: 89, color: 'bg-rose-500' },
  { country: 'Germany', city: 'Berlin', count: 45, color: 'bg-amber-500' },
  { country: 'USA', city: 'New York', count: 32, color: 'bg-blue-500' },
];

export const AttackMap: React.FC = () => {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-2">
          <Globe className="w-5 h-5 text-blue-400" />
          <h3 className="text-white font-bold">Real-Time Attack Map</h3>
        </div>
        <div className="flex items-center gap-4 text-xs">
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-rose-500" />
            <span className="text-slate-400">Critical</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-amber-500" />
            <span className="text-slate-400">Suspicious</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 relative aspect-video bg-slate-950 rounded-lg border border-slate-800 overflow-hidden flex items-center justify-center">
          {/* Simulated Map Background */}
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <svg width="100%" height="100%" viewBox="0 0 800 400" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M100 100h50v20h-50zM200 150h100v50h-100zM400 50h80v40h-80zM600 200h60v30h-60z" fill="currentColor" />
              <circle cx="150" cy="120" r="2" fill="currentColor" />
              <circle cx="250" cy="180" r="2" fill="currentColor" />
              <circle cx="440" cy="70" r="2" fill="currentColor" />
              <circle cx="630" cy="215" r="2" fill="currentColor" />
            </svg>
          </div>
          
          {/* Simulated Attack Lines */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            <path d="M150 120 Q 300 50 440 70" stroke="#ef4444" strokeWidth="1" fill="none" strokeDasharray="5,5" className="animate-[dash_2s_linear_infinite]" />
            <path d="M630 215 Q 500 150 440 70" stroke="#f59e0b" strokeWidth="1" fill="none" strokeDasharray="5,5" className="animate-[dash_3s_linear_infinite]" />
          </svg>

          <div className="text-slate-600 font-mono text-sm">WORLD MAP VISUALIZATION</div>
          
          {/* Animated Points */}
          <div className="absolute top-[30%] left-[20%]">
            <div className="relative">
              <div className="absolute -inset-2 bg-rose-500/20 rounded-full animate-ping" />
              <div className="w-3 h-3 bg-rose-500 rounded-full border-2 border-white shadow-lg" />
            </div>
          </div>
          <div className="absolute top-[55%] left-[75%]">
            <div className="relative">
              <div className="absolute -inset-2 bg-amber-500/20 rounded-full animate-ping" />
              <div className="w-3 h-3 bg-amber-500 rounded-full border-2 border-white shadow-lg" />
            </div>
          </div>
          <div className="absolute top-[15%] left-[55%]">
            <div className="relative">
              <div className="absolute -inset-2 bg-blue-500/20 rounded-full animate-ping" />
              <div className="w-3 h-3 bg-blue-500 rounded-full border-2 border-white shadow-lg" />
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h4 className="text-slate-400 text-xs font-bold uppercase tracking-wider">Top Attack Sources</h4>
          {attackPoints.map((point) => (
            <div key={point.country} className="bg-slate-950 border border-slate-800 p-3 rounded-lg flex items-center justify-between">
              <div className="flex items-center gap-3">
                <MapPin className={cn("w-4 h-4", point.color.replace('bg-', 'text-'))} />
                <div>
                  <p className="text-white font-medium text-sm">{point.country}</p>
                  <p className="text-slate-500 text-xs">{point.city}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-white font-bold text-sm">{point.count}</p>
                <p className="text-slate-500 text-[10px] uppercase">Attacks</p>
              </div>
            </div>
          ))}
          <div className="pt-4">
            <div className="bg-rose-500/10 border border-rose-500/20 p-3 rounded-lg flex items-center gap-3">
              <ShieldAlert className="w-5 h-5 text-rose-500" />
              <p className="text-rose-200 text-xs">Critical increase in traffic from Eastern Europe detected.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
