
import React from 'react';
import { 
  Activity, 
  ShieldAlert, 
  Users, 
  Zap,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, BarChart, Bar, Legend
} from 'recharts';
import { mockTrafficData, mockAlerts } from '../data/mockData';
import { cn } from '../lib/utils';

const StatCard = ({ title, value, icon: Icon, trend, trendValue, color }: any) => (
  <div className="glass p-6 rounded-2xl glass-hover">
    <div className="flex justify-between items-start mb-4">
      <div className={cn("p-2.5 rounded-xl shadow-lg", color)}>
        <Icon className="w-6 h-6 text-white" />
      </div>
      {trend && (
        <div className={cn("flex items-center text-xs font-bold px-2 py-1 rounded-full bg-white/5", trend === 'up' ? 'text-emerald-400' : 'text-rose-400')}>
          {trend === 'up' ? <ArrowUpRight className="w-3 h-3 mr-1" /> : <ArrowDownRight className="w-3 h-3 mr-1" />}
          {trendValue}
        </div>
      )}
    </div>
    <h3 className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">{title}</h3>
    <p className="text-3xl font-bold text-white tracking-tight">{value}</p>
  </div>
);

const pieData = [
  { name: 'Normal', value: 85 },
  { name: 'Malicious', value: 15 },
];
const COLORS = ['#3b82f6', '#ef4444'];

const barData = [
  { name: '192.168.1.1', count: 450 },
  { name: '10.0.0.5', count: 320 },
  { name: '172.16.0.1', count: 280 },
  { name: '45.12.3.1', count: 150 },
];

export const Dashboard: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Traffic" 
          value="12,540" 
          icon={Activity} 
          trend="up" 
          trendValue="+12%" 
          color="bg-blue-600 shadow-blue-600/20" 
        />
        <StatCard 
          title="Blocked Attacks" 
          value="45" 
          icon={ShieldAlert} 
          trend="down" 
          trendValue="-5%" 
          color="bg-rose-600 shadow-rose-600/20" 
        />
        <StatCard 
          title="Active VPN Users" 
          value="6" 
          icon={Users} 
          color="bg-emerald-600 shadow-emerald-600/20" 
        />
        <StatCard 
          title="AI Detection Accuracy" 
          value="96%" 
          icon={Zap} 
          color="bg-amber-600 shadow-amber-600/20" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass p-8 rounded-3xl">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-white font-bold text-lg">Network Traffic Analysis</h3>
            <div className="flex gap-2">
              <button className="px-3 py-1 rounded-full bg-blue-600 text-white text-xs font-bold">Live</button>
              <button className="px-3 py-1 rounded-full bg-white/5 text-slate-400 text-xs font-bold hover:text-white transition-colors">24h</button>
              <button className="px-3 py-1 rounded-full bg-white/5 text-slate-400 text-xs font-bold hover:text-white transition-colors">7d</button>
            </div>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={mockTrafficData}>
                <defs>
                  <linearGradient id="colorNormal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis 
                  dataKey="time" 
                  stroke="#475569" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false}
                  dy={10}
                />
                <YAxis 
                  stroke="#475569" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false}
                  dx={-10}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                  itemStyle={{ color: '#f8fafc' }}
                />
                <Legend iconType="circle" />
                <Line 
                  type="monotone" 
                  dataKey="normal" 
                  stroke="#3b82f6" 
                  strokeWidth={3} 
                  dot={false}
                  activeDot={{ r: 6, strokeWidth: 0 }}
                />
                <Line 
                  type="monotone" 
                  dataKey="malicious" 
                  stroke="#ef4444" 
                  strokeWidth={3} 
                  dot={false}
                  activeDot={{ r: 6, strokeWidth: 0 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass p-8 rounded-3xl">
            <h3 className="text-white font-bold mb-8 text-center">Threat Distribution</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={70}
                    outerRadius={90}
                    paddingAngle={8}
                    dataKey="value"
                    stroke="none"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none">
                <p className="text-2xl font-bold text-white">15%</p>
                <p className="text-[10px] text-slate-500 uppercase font-bold">Threats</p>
              </div>
            </div>
            <div className="mt-4 flex justify-center gap-6">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-blue-500" />
                <span className="text-xs text-slate-400">Safe</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-rose-500" />
                <span className="text-xs text-slate-400">Malicious</span>
              </div>
            </div>
          </div>
          
          <div className="glass p-8 rounded-3xl">
            <h3 className="text-white font-bold mb-6">System Load</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-slate-400 font-medium">CPU Usage</span>
                  <span className="text-white font-bold">24%</span>
                </div>
                <div className="w-full bg-white/5 rounded-full h-1.5 overflow-hidden">
                  <div className="bg-blue-500 h-full rounded-full" style={{ width: '24%' }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-slate-400 font-medium">Memory</span>
                  <span className="text-white font-bold">42%</span>
                </div>
                <div className="w-full bg-white/5 rounded-full h-1.5 overflow-hidden">
                  <div className="bg-indigo-500 h-full rounded-full" style={{ width: '42%' }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="glass rounded-3xl overflow-hidden">
        <div className="p-6 border-b border-white/5 flex justify-between items-center bg-white/5">
          <h3 className="text-white font-bold">Critical Security Alerts</h3>
          <button className="text-blue-400 text-xs font-bold hover:text-blue-300 transition-colors uppercase tracking-widest">View History</button>
        </div>
        <div className="divide-y divide-white/5">
          {mockAlerts.map((alert) => (
            <div key={alert.id} className="p-5 flex items-center justify-between hover:bg-white/5 transition-colors group">
              <div className="flex items-center gap-5">
                <div className={cn(
                  "w-10 h-10 rounded-xl flex items-center justify-center shadow-lg",
                  alert.severity === 'critical' ? 'bg-rose-500/20 text-rose-500' : 
                  alert.severity === 'suspicious' ? 'bg-amber-500/20 text-amber-500' : 'bg-blue-500/20 text-blue-500'
                )}>
                  <ShieldAlert className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-slate-200 font-bold">{alert.type}</p>
                  <p className="text-slate-500 text-xs font-medium mt-0.5">Source: <span className="text-blue-400 font-mono">{alert.source}</span> • {alert.time}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className={cn(
                  "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest",
                  alert.severity === 'critical' ? 'bg-rose-500/10 text-rose-500' : 
                  alert.severity === 'suspicious' ? 'bg-amber-500/10 text-amber-500' : 'bg-blue-500/10 text-blue-500'
                )}>
                  {alert.severity}
                </span>
                <button className="opacity-0 group-hover:opacity-100 transition-opacity p-2 hover:bg-white/10 rounded-lg">
                  <ArrowUpRight className="w-4 h-4 text-slate-400" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
