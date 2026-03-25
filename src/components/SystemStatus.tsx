
import React from 'react';
import { CheckCircle2, XCircle, AlertCircle, RefreshCw } from 'lucide-react';
import { cn } from '../lib/utils';

const components = [
  { name: 'Firewall Engine', status: 'Running', health: 100, icon: CheckCircle2, color: 'text-emerald-500' },
  { name: 'AI Detection Module', status: 'Running', health: 98, icon: CheckCircle2, color: 'text-emerald-500' },
  { name: 'VPN Server (WireGuard)', status: 'Active', health: 100, icon: CheckCircle2, color: 'text-emerald-500' },
  { name: 'Database Cluster', status: 'Connected', health: 95, icon: CheckCircle2, color: 'text-emerald-500' },
  { name: 'Logging Service', status: 'Warning', health: 72, icon: AlertCircle, color: 'text-amber-500' },
  { name: 'External API Gateway', status: 'Offline', health: 0, icon: XCircle, color: 'text-rose-500' },
];

export const SystemStatus: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-white">System Status</h2>
          <p className="text-slate-400">Real-time health monitoring of system components</p>
        </div>
        <button className="bg-slate-800 hover:bg-slate-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors border border-slate-700">
          <RefreshCw className="w-4 h-4" />
          Refresh
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {components.map((comp) => (
          <div key={comp.name} className="bg-slate-900 border border-slate-800 p-6 rounded-xl space-y-4">
            <div className="flex justify-between items-start">
              <div className="p-2 bg-slate-950 rounded-lg border border-slate-800">
                <comp.icon className={cn("w-6 h-6", comp.color)} />
              </div>
              <span className={cn(
                "px-2 py-1 rounded text-[10px] font-bold uppercase",
                comp.status === 'Running' || comp.status === 'Active' || comp.status === 'Connected' ? 'bg-emerald-500/10 text-emerald-500' :
                comp.status === 'Warning' ? 'bg-amber-500/10 text-amber-500' : 'bg-rose-500/10 text-rose-500'
              )}>
                {comp.status}
              </span>
            </div>
            <div>
              <h3 className="text-white font-bold">{comp.name}</h3>
              <div className="mt-4 flex items-center gap-4">
                <div className="flex-1 bg-slate-950 rounded-full h-2">
                  <div 
                    className={cn(
                      "h-2 rounded-full",
                      comp.health > 90 ? 'bg-emerald-500' : 
                      comp.health > 50 ? 'bg-amber-500' : 'bg-rose-500'
                    )}
                    style={{ width: `${comp.health}%` }}
                  />
                </div>
                <span className="text-slate-400 text-xs font-mono">{comp.health}%</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
        <h3 className="text-white font-bold mb-6">Resource Usage</h3>
        <div className="space-y-6">
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-slate-400">CPU Usage</span>
              <span className="text-white font-mono">24%</span>
            </div>
            <div className="w-full bg-slate-950 rounded-full h-3">
              <div className="bg-blue-600 h-3 rounded-full" style={{ width: '24%' }} />
            </div>
          </div>
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-slate-400">Memory Allocation</span>
              <span className="text-white font-mono">4.2 GB / 16 GB</span>
            </div>
            <div className="w-full bg-slate-950 rounded-full h-3">
              <div className="bg-indigo-600 h-3 rounded-full" style={{ width: '35%' }} />
            </div>
          </div>
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-slate-400">Disk Storage</span>
              <span className="text-white font-mono">128 GB / 512 GB</span>
            </div>
            <div className="w-full bg-slate-950 rounded-full h-3">
              <div className="bg-emerald-600 h-3 rounded-full" style={{ width: '25%' }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
