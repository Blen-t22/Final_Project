
import React from 'react';
import { Search, Filter, Download } from 'lucide-react';
import { mockLogs } from '../data/mockData';
import { cn } from '../lib/utils';

export const TrafficLogs: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-white">Traffic Logs</h2>
          <p className="text-slate-400">Detailed history of all monitored network traffic</p>
        </div>
        <button className="bg-slate-800 hover:bg-slate-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors border border-slate-700">
          <Download className="w-4 h-4" />
          Export CSV
        </button>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
        <div className="p-4 border-b border-slate-800 bg-slate-900/50 flex flex-wrap gap-4">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input 
              type="text" 
              placeholder="Search by IP..." 
              className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2 pl-10 pr-4 text-slate-200 focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>
          <div className="flex gap-2">
            <select className="bg-slate-950 border border-slate-800 rounded-lg px-4 py-2 text-slate-300 focus:outline-none focus:border-blue-500">
              <option>All Protocols</option>
              <option>TCP</option>
              <option>UDP</option>
              <option>ICMP</option>
            </select>
            <select className="bg-slate-950 border border-slate-800 rounded-lg px-4 py-2 text-slate-300 focus:outline-none focus:border-blue-500">
              <option>All Status</option>
              <option>Allowed</option>
              <option>Blocked</option>
            </select>
            <button className="bg-slate-800 p-2 rounded-lg border border-slate-700 text-slate-400 hover:text-white">
              <Filter className="w-5 h-5" />
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-950 text-slate-400 text-xs uppercase tracking-wider">
                <th className="px-6 py-4 font-semibold">Time</th>
                <th className="px-6 py-4 font-semibold">Source IP</th>
                <th className="px-6 py-4 font-semibold">Destination</th>
                <th className="px-6 py-4 font-semibold">Protocol</th>
                <th className="px-6 py-4 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {mockLogs.map((log, i) => (
                <tr key={i} className="hover:bg-slate-800/30 transition-colors">
                  <td className="px-6 py-4 text-slate-400 text-sm font-mono">{log.time}</td>
                  <td className="px-6 py-4 text-blue-400 font-mono">{log.source}</td>
                  <td className="px-6 py-4 text-slate-300">{log.destination}</td>
                  <td className="px-6 py-4 text-slate-500 font-bold">{log.protocol}</td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "px-2 py-1 rounded text-xs font-bold",
                      log.status === 'Allowed' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'
                    )}>
                      {log.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-4 border-t border-slate-800 flex justify-between items-center text-slate-500 text-sm">
          <span>Showing 1-4 of 1,254 entries</span>
          <div className="flex gap-2">
            <button className="px-3 py-1 bg-slate-950 border border-slate-800 rounded hover:bg-slate-800 disabled:opacity-50">Prev</button>
            <button className="px-3 py-1 bg-slate-950 border border-slate-800 rounded hover:bg-slate-800">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
};
