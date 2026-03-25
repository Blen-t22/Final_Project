
import React from 'react';
import { Network, UserPlus, Key, PowerOff } from 'lucide-react';
import { mockVPNUsers } from '../data/mockData';
import { cn } from '../lib/utils';

export const VPNManagement: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-white">VPN Management</h2>
          <p className="text-slate-400">Monitor and manage WireGuard VPN connections</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-slate-800 hover:bg-slate-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors border border-slate-700">
            <Key className="w-4 h-4" />
            Generate Key
          </button>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors">
            <UserPlus className="w-4 h-4" />
            Add VPN User
          </button>
        </div>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
        <div className="p-6 border-b border-slate-800">
          <h3 className="text-white font-bold">Active VPN Connections</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-950 text-slate-400 text-xs uppercase tracking-wider">
                <th className="px-6 py-4 font-semibold">User</th>
                <th className="px-6 py-4 font-semibold">Virtual IP</th>
                <th className="px-6 py-4 font-semibold">Connected Time</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {mockVPNUsers.map((user) => (
                <tr key={user.id} className="hover:bg-slate-800/30 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-blue-600/20 flex items-center justify-center text-blue-400 font-bold text-xs">
                        {user.user.substring(0, 2).toUpperCase()}
                      </div>
                      <span className="text-slate-200 font-medium">{user.user}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 font-mono text-slate-400">{user.ip}</td>
                  <td className="px-6 py-4 text-slate-400">{user.connectedTime}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className={cn("w-2 h-2 rounded-full", user.status === 'Active' ? 'bg-emerald-500 animate-pulse' : 'bg-slate-600')} />
                      <span className="text-slate-300 text-sm">{user.status}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-rose-500 hover:bg-rose-500/10 px-3 py-1 rounded flex items-center gap-1 ml-auto transition-colors text-sm font-medium">
                      <PowerOff className="w-3 h-3" />
                      Disconnect
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-blue-600/10 border border-blue-600/20 p-6 rounded-xl">
        <div className="flex items-start gap-4">
          <div className="p-2 bg-blue-600 rounded-lg">
            <Network className="w-6 h-6 text-white" />
          </div>
          <div>
            <h4 className="text-white font-bold mb-1">WireGuard VPN Status</h4>
            <p className="text-slate-400 text-sm mb-4">The VPN server is currently running on port 51820 with 2 active peers.</p>
            <div className="flex gap-4">
              <div className="bg-slate-900/50 border border-slate-800 px-4 py-2 rounded-lg">
                <p className="text-xs text-slate-500 uppercase font-bold">Public IP</p>
                <p className="text-slate-200 font-mono">152.67.12.44</p>
              </div>
              <div className="bg-slate-900/50 border border-slate-800 px-4 py-2 rounded-lg">
                <p className="text-xs text-slate-500 uppercase font-bold">Data Transferred</p>
                <p className="text-slate-200 font-mono">1.2 GB / 450 MB</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
