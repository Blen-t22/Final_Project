
import React from 'react';
import { Bell, CheckCircle2, AlertTriangle, ShieldAlert } from 'lucide-react';
import { mockAlerts } from '../data/mockData';
import { cn } from '../lib/utils';

export const Alerts: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-white">Alerts & Notifications</h2>
          <p className="text-slate-400">Security events and system notifications</p>
        </div>
        <button className="text-blue-400 hover:underline text-sm font-medium">Mark all as read</button>
      </div>

      <div className="space-y-4">
        {mockAlerts.map((alert) => (
          <div key={alert.id} className="bg-slate-900 border border-slate-800 p-6 rounded-xl flex items-start justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className={cn(
                "p-3 rounded-lg",
                alert.severity === 'critical' ? 'bg-rose-500/20 text-rose-500' : 
                alert.severity === 'suspicious' ? 'bg-amber-500/20 text-amber-500' : 'bg-blue-500/20 text-blue-500'
              )}>
                {alert.severity === 'critical' ? <ShieldAlert className="w-6 h-6" /> : 
                 alert.severity === 'suspicious' ? <AlertTriangle className="w-6 h-6" /> : <Bell className="w-6 h-6" />}
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className={cn(
                    "text-[10px] font-bold uppercase px-1.5 py-0.5 rounded",
                    alert.severity === 'critical' ? 'bg-rose-500 text-white' : 
                    alert.severity === 'suspicious' ? 'bg-amber-500 text-white' : 'bg-blue-500 text-white'
                  )}>
                    {alert.severity}
                  </span>
                  <span className="text-slate-500 text-xs">{alert.time}</span>
                </div>
                <h4 className="text-white font-bold text-lg">{alert.type}</h4>
                <p className="text-slate-400 text-sm mt-1">
                  Source: <span className="font-mono text-blue-400">{alert.source}</span>. 
                  The AI model has flagged this traffic as potentially malicious.
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-bold transition-colors">
                Resolve
              </button>
              <button className="bg-slate-800 hover:bg-rose-500/20 hover:text-rose-500 text-slate-400 px-4 py-2 rounded-lg text-sm font-bold transition-colors border border-slate-700">
                Block IP
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
