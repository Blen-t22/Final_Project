
import React from 'react';
import { BrainCircuit, Target, ShieldCheck, AlertTriangle } from 'lucide-react';
import { mockAIDetections } from '../data/mockData';
import { cn } from '../lib/utils';

const MetricCard = ({ label, value, icon: Icon, color }: any) => (
  <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl flex items-center gap-4">
    <div className={cn("p-3 rounded-lg", color)}>
      <Icon className="w-6 h-6 text-white" />
    </div>
    <div>
      <p className="text-slate-400 text-sm font-medium">{label}</p>
      <p className="text-2xl font-bold text-white">{value}</p>
    </div>
  </div>
);

export const AIDetection: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white">AI Threat Detection</h2>
        <p className="text-slate-400">Machine learning analysis of network traffic patterns</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <MetricCard label="Model Accuracy" value="96.4%" icon={ShieldCheck} color="bg-emerald-600" />
        <MetricCard label="Precision" value="94.8%" icon={Target} color="bg-blue-600" />
        <MetricCard label="Recall Rate" value="92.1%" icon={BrainCircuit} color="bg-indigo-600" />
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
        <div className="p-6 border-b border-slate-800">
          <h3 className="text-white font-bold">Recent Attack Classifications</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-950 text-slate-400 text-xs uppercase tracking-wider">
                <th className="px-6 py-4 font-semibold">Traffic ID</th>
                <th className="px-6 py-4 font-semibold">Type</th>
                <th className="px-6 py-4 font-semibold">Prediction</th>
                <th className="px-6 py-4 font-semibold">Confidence</th>
                <th className="px-6 py-4 font-semibold">Risk Level</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {mockAIDetections.map((detection) => (
                <tr key={detection.id} className="hover:bg-slate-800/30 transition-colors">
                  <td className="px-6 py-4 text-slate-300">#{detection.id}</td>
                  <td className="px-6 py-4 text-slate-200 font-medium">{detection.type}</td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "px-2 py-1 rounded text-xs font-bold",
                      detection.prediction === 'Safe' ? 'bg-emerald-500/10 text-emerald-500' : 
                      detection.prediction === 'Attack' ? 'bg-rose-500/10 text-rose-500' : 'bg-amber-500/10 text-amber-500'
                    )}>
                      {detection.prediction}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="w-full bg-slate-800 rounded-full h-2 max-w-[100px]">
                      <div 
                        className={cn(
                          "h-2 rounded-full",
                          detection.confidence > 95 ? 'bg-emerald-500' : 
                          detection.confidence > 90 ? 'bg-blue-500' : 'bg-amber-500'
                        )}
                        style={{ width: `${detection.confidence}%` }}
                      />
                    </div>
                    <span className="text-xs text-slate-500 mt-1 block">{detection.confidence}%</span>
                  </td>
                  <td className="px-6 py-4">
                    {detection.prediction === 'Attack' ? (
                      <div className="flex items-center gap-1 text-rose-500">
                        <AlertTriangle className="w-4 h-4" />
                        <span className="text-xs font-bold uppercase">High Risk</span>
                      </div>
                    ) : detection.prediction === 'Suspicious' ? (
                      <div className="flex items-center gap-1 text-amber-500">
                        <AlertTriangle className="w-4 h-4" />
                        <span className="text-xs font-bold uppercase">Medium Risk</span>
                      </div>
                    ) : (
                      <span className="text-xs font-bold uppercase text-emerald-500">Low Risk</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
