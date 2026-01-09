
import React from 'react';
import { Server, Database, Activity, Code2, Terminal, Cpu, HardDrive, Wifi } from 'lucide-react';

const ServerHub: React.FC = () => {
  const stats = [
    { label: 'Server Load', value: '14%', icon: Cpu, color: 'text-emerald-500' },
    { label: 'Database Health', value: '99.9%', icon: Database, color: 'text-blue-500' },
    { label: 'Storage Used', value: '2.4 GB', icon: HardDrive, color: 'text-amber-500' },
    { label: 'API Latency', value: '24ms', icon: Wifi, color: 'text-indigo-500' },
  ];

  const stack = [
    { name: 'Node.js + Express', role: 'Rest API & Server Logic', status: 'Running' },
    { name: 'PostgreSQL', role: 'Structured User & Purchase Data', status: 'Connected' },
    { name: 'MongoDB', role: 'Flexible Resource Schema', status: 'Connected' },
    { name: 'FastAPI (Python)', role: 'AI Recommendation Engine', status: 'Scaling' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <stat.icon size={20} className={stat.color} />
              <Activity size={14} className="text-slate-300 dark:text-slate-700" />
            </div>
            <p className="text-2xl font-bold text-slate-900 dark:text-white">{stat.value}</p>
            <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 flex items-center justify-between">
              <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Server size={18} className="text-indigo-500" />
                Backend Infrastructure
              </h3>
              <span className="text-[10px] bg-emerald-500/10 text-emerald-500 px-2 py-1 rounded-full font-bold uppercase">System Operational</span>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {stack.map((item, i) => (
                  <div key={i} className="p-4 rounded-xl border border-slate-100 dark:border-slate-800 hover:border-indigo-500/30 transition-colors group">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-bold text-slate-900 dark:text-white group-hover:text-indigo-500 transition-colors">{item.name}</span>
                      <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                    </div>
                    <p className="text-xs text-slate-500 mb-2">{item.role}</p>
                    <span className="text-[10px] font-mono text-slate-400 bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">
                      Status: {item.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-slate-950 rounded-3xl border border-slate-800 p-6 overflow-hidden relative">
             <div className="flex items-center gap-2 mb-4 text-slate-300">
                <Terminal size={18} className="text-emerald-500" />
                <span className="text-sm font-mono">live_server_logs</span>
             </div>
             <div className="font-mono text-xs space-y-1 text-emerald-500/80">
                <p><span className="text-slate-600">[20:45:12]</span> POST /api/v1/resources/publish 201 Created</p>
                <p><span className="text-slate-600">[20:45:14]</span> GET /api/v1/ai/recommendations 200 OK</p>
                <p><span className="text-slate-600">[20:45:18]</span> DB_SYNC: PostgreSQL connection verified</p>
                <p className="animate-pulse"><span className="text-slate-600">[20:45:22]</span> LISTENING: User interactions stream active...</p>
             </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-indigo-600 rounded-3xl p-6 text-white relative overflow-hidden group">
            <div className="relative z-10">
              <Code2 size={40} className="mb-4 text-indigo-200 opacity-50 group-hover:scale-110 transition-transform" />
              <h4 className="text-xl font-bold mb-2">Developer API</h4>
              <p className="text-sm text-indigo-100 mb-6 leading-relaxed">
                Build your own tools using our robust REST and GraphQL endpoints.
              </p>
              <button className="w-full py-2.5 bg-white text-indigo-600 rounded-xl font-bold text-sm shadow-xl hover:bg-slate-100 transition-all">
                View Documentation
              </button>
            </div>
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6">
            <h4 className="font-bold text-slate-900 dark:text-white mb-4">Security Overview</h4>
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500">SSL/TLS Encryption</span>
                <span className="text-emerald-500 font-bold">Active</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500">DDoS Protection</span>
                <span className="text-emerald-500 font-bold">Mitigated</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500">Auto-Backup</span>
                <span className="text-indigo-500 font-bold">Daily @ 03:00</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServerHub;
