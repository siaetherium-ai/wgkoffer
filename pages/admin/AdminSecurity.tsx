
import React from 'react';
import { Shield, AlertTriangle, Globe, Lock, Activity, CheckCircle } from 'lucide-react';

export const AdminSecurity = () => {
  // Mock Data derived from security requirements
  const metrics = [
    { label: 'WAF Blocks (24h)', value: '1,240', trend: '+5%', status: 'good', icon: <Shield size={20} /> },
    { label: 'Failed Logins', value: '45', trend: '-12%', status: 'good', icon: <Lock size={20} /> },
    { label: 'Avg. Detect Time', value: '4m 30s', trend: '-30s', status: 'good', icon: <Activity size={20} /> },
    { label: 'Threat Score', value: 'Low', trend: 'Stable', status: 'good', icon: <CheckCircle size={20} /> },
  ];

  const recentIncidents = [
    { id: 1, type: 'Suspicious Login', source: '192.168.1.1 (RU)', time: '10 min ago', status: 'Blocked', severity: 'High' },
    { id: 2, type: 'Rate Limit Exceeded', source: '45.33.22.11', time: '1 hour ago', status: 'Throttled', severity: 'Medium' },
    { id: 3, type: 'SQL Injection Attempt', source: '23.44.11.22', time: '3 hours ago', status: 'Blocked', severity: 'Critical' },
    { id: 4, type: 'New Admin Login', source: 'Jorge (San Juan)', time: '5 hours ago', status: 'Verified', severity: 'Low' },
  ];

  return (
    <div className="animate-fade-in space-y-8">
      <div className="flex justify-between items-center">
        <div>
            <h1 className="text-3xl font-display font-bold uppercase text-gray-900">Seguridad & Cumplimiento</h1>
            <p className="text-gray-500 text-sm">Monitoreo de amenazas y estado del sistema en tiempo real.</p>
        </div>
        <button className="bg-brand-black text-white px-4 py-2 rounded font-bold text-xs uppercase hover:bg-gray-800 flex items-center gap-2 shadow-lg">
            <AlertTriangle size={16} /> Reportar Incidente
        </button>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((m, i) => (
            <div key={i} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-4">
                    <div className="p-2 bg-gray-50 rounded-lg text-gray-600">{m.icon}</div>
                    <span className={`text-xs font-bold px-2 py-1 rounded-full ${m.status === 'good' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                        {m.trend}
                    </span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-1">{m.value}</h3>
                <p className="text-xs text-gray-500 uppercase tracking-wider">{m.label}</p>
            </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Live Threat Map Mockup */}
          <div className="lg:col-span-2 bg-brand-black text-white p-6 rounded-xl relative overflow-hidden min-h-[350px] shadow-lg">
              <div className="absolute inset-0 opacity-20 bg-[url('https://upload.wikimedia.org/wikipedia/commons/e/ec/World_map_blank_without_borders.svg')] bg-cover bg-center"></div>
              <div className="relative z-10">
                  <h3 className="font-bold text-lg mb-4 flex items-center gap-2"><Globe size={18}/> Global Threat Map</h3>
                  {/* Mock pings */}
                  <div className="absolute top-1/2 left-1/2 w-3 h-3 bg-red-500 rounded-full animate-ping"></div>
                  <div className="absolute top-1/3 left-1/4 w-2 h-2 bg-orange-500 rounded-full animate-ping delay-75"></div>
                  <div className="absolute bottom-1/3 right-1/3 w-2 h-2 bg-red-500 rounded-full animate-ping delay-150"></div>
                  
                  <div className="absolute bottom-6 left-6 text-xs text-gray-400 bg-black/50 p-4 rounded backdrop-blur-sm border border-white/10">
                      <p className="font-bold mb-2 uppercase text-brand-gold">Top Attack Sources</p>
                      <ul className="space-y-2 font-mono">
                          <li className="flex items-center gap-2"><span className="w-2 h-2 bg-red-500 rounded-full"></span> CN (China) - 45%</li>
                          <li className="flex items-center gap-2"><span className="w-2 h-2 bg-orange-500 rounded-full"></span> RU (Russia) - 22%</li>
                          <li className="flex items-center gap-2"><span className="w-2 h-2 bg-yellow-500 rounded-full"></span> BR (Brazil) - 12%</li>
                      </ul>
                  </div>
              </div>
          </div>

          {/* Recent Logs */}
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col">
              <div className="flex justify-between items-center mb-6">
                  <h3 className="font-bold text-lg text-gray-900">Logs Recientes</h3>
                  <span className="text-xs font-bold text-brand-gold bg-black px-2 py-1 rounded">LIVE</span>
              </div>
              <div className="space-y-4 flex-1 overflow-y-auto max-h-[300px] pr-2">
                  {recentIncidents.map((log) => (
                      <div key={log.id} className="flex gap-3 items-start border-b border-gray-50 pb-3 last:border-0 last:pb-0">
                          <div className={`mt-1 w-2 h-2 rounded-full flex-shrink-0 ${
                              log.severity === 'Critical' ? 'bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.6)]' : 
                              log.severity === 'High' ? 'bg-orange-500' : 'bg-blue-500'
                          }`}></div>
                          <div>
                              <p className="text-xs font-bold text-gray-900">{log.type}</p>
                              <p className="text-[10px] text-gray-500 font-mono mt-0.5">{log.source} • {log.time}</p>
                              <span className={`inline-block mt-1 text-[9px] px-1.5 py-0.5 rounded font-bold uppercase tracking-wider ${
                                  log.status === 'Blocked' ? 'bg-red-100 text-red-700' : 
                                  log.status === 'Verified' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'
                              }`}>
                                  {log.status}
                              </span>
                          </div>
                      </div>
                  ))}
              </div>
              <button className="w-full mt-4 text-xs font-bold text-gray-500 hover:text-black border-t border-gray-100 pt-4">
                  Ver Historial Completo
              </button>
          </div>
      </div>
    </div>
  );
};
