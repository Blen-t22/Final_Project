
import React from 'react';
import { Settings as SettingsIcon, Shield, Brain, Network, Bell, Lock, Save } from 'lucide-react';

export const Settings: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white">System Settings</h2>
        <p className="text-slate-400">Configure firewall parameters and security policies</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-6">
              <Brain className="w-5 h-5 text-blue-400" />
              <h3 className="text-white font-bold">AI Detection Configuration</h3>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-slate-950 rounded-lg border border-slate-800">
                <div>
                  <p className="text-white font-medium">Enable AI Threat Detection</p>
                  <p className="text-slate-500 text-xs">Use machine learning to analyze traffic patterns</p>
                </div>
                <div className="w-12 h-6 bg-blue-600 rounded-full relative cursor-pointer">
                  <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full" />
                </div>
              </div>
              <div>
                <label className="block text-slate-400 text-sm mb-2">Detection Sensitivity Threshold</label>
                <input type="range" className="w-full h-2 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-blue-600" />
                <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                  <span>Conservative</span>
                  <span>Balanced</span>
                  <span>Aggressive</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-6">
              <Network className="w-5 h-5 text-emerald-400" />
              <h3 className="text-white font-bold">VPN Configuration</h3>
            </div>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-400 text-sm mb-2">VPN Port</label>
                  <input type="text" defaultValue="51820" className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-slate-200 focus:outline-none focus:border-blue-500" />
                </div>
                <div>
                  <label className="block text-slate-400 text-sm mb-2">Virtual Subnet</label>
                  <input type="text" defaultValue="10.0.0.0/24" className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-slate-200 focus:outline-none focus:border-blue-500" />
                </div>
              </div>
              <div className="flex items-center justify-between p-4 bg-slate-950 rounded-lg border border-slate-800">
                <div>
                  <p className="text-white font-medium">Enable WireGuard Protocol</p>
                  <p className="text-slate-500 text-xs">High-performance VPN tunneling</p>
                </div>
                <div className="w-12 h-6 bg-blue-600 rounded-full relative cursor-pointer">
                  <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-6">
              <Lock className="w-5 h-5 text-amber-400" />
              <h3 className="text-white font-bold">Security</h3>
            </div>
            <div className="space-y-4">
              <button className="w-full py-2 bg-slate-950 border border-slate-800 rounded-lg text-slate-300 hover:bg-slate-800 transition-colors text-sm">
                Change Admin Password
              </button>
              <button className="w-full py-2 bg-slate-950 border border-slate-800 rounded-lg text-slate-300 hover:bg-slate-800 transition-colors text-sm">
                Manage API Keys
              </button>
              <button className="w-full py-2 bg-rose-500/10 border border-rose-500/20 rounded-lg text-rose-500 hover:bg-rose-500/20 transition-colors text-sm font-bold">
                Factory Reset System
              </button>
            </div>
          </div>

          <div className="bg-blue-600 hover:bg-blue-700 p-6 rounded-xl cursor-pointer transition-all shadow-lg shadow-blue-600/20 flex items-center justify-center gap-2">
            <Save className="w-5 h-5 text-white" />
            <span className="text-white font-bold">Save All Changes</span>
          </div>
        </div>
      </div>
    </div>
  );
};
