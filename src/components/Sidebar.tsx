
import React from 'react';
import { 
  LayoutDashboard, 
  ShieldCheck, 
  BrainCircuit, 
  FileText, 
  Network, 
  Bell, 
  Activity, 
  Settings, 
  LogOut 
} from 'lucide-react';
import { cn } from '../lib/utils';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onLogout: () => void;
}

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'firewall', label: 'Firewall Rules', icon: ShieldCheck },
  { id: 'ai-detection', label: 'AI Detection', icon: BrainCircuit },
  { id: 'logs', label: 'Traffic Logs', icon: FileText },
  { id: 'vpn', label: 'VPN Management', icon: Network },
  { id: 'alerts', label: 'Alerts', icon: Bell },
  { id: 'status', label: 'System Status', icon: Activity },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, onLogout }) => {
  return (
    <div className="w-72 glass border-r border-white/5 flex flex-col h-full z-20">
      <div className="p-8">
        <div className="flex items-center gap-4 mb-12">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-600/20">
            <ShieldCheck className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-bold text-white tracking-tighter font-display">SENTINEL</span>
        </div>
        
        <nav className="space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-5 py-3.5 rounded-2xl transition-all duration-300 group",
                activeTab === item.id 
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20" 
                  : "text-slate-500 hover:text-slate-200 hover:bg-white/5"
              )}
            >
              <item.icon className={cn(
                "w-5 h-5 transition-colors",
                activeTab === item.id ? "text-white" : "text-slate-500 group-hover:text-blue-400"
              )} />
              <span className="font-bold text-sm tracking-tight">{item.label}</span>
              {activeTab === item.id && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-white" />
              )}
            </button>
          ))}
        </nav>
      </div>
      
      <div className="mt-auto p-8 border-t border-white/5">
        <button 
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-5 py-3.5 text-slate-500 hover:text-rose-400 hover:bg-rose-400/10 rounded-2xl transition-all duration-300"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-bold text-sm tracking-tight">Sign Out</span>
        </button>
      </div>
    </div>
  );
};
