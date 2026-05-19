import React, { useEffect, useState } from 'react';
import { Download, Plus, Factory, AlertTriangle, PenTool, TrendingUp, Cpu, WifiOff, MoreVertical, Wrench } from 'lucide-react';
import { BarChart, Bar, ResponsiveContainer, CartesianGrid, XAxis, Tooltip, AreaChart, Area, YAxis } from 'recharts';
import { useNavigate } from 'react-router-dom';
import { fetchDashboardData } from '../../services/api';
import { useSocket } from '../../context/SocketContext';

import PageWrapper from '../layout/PageWrapper';

const CircularProgress = ({ value }: { value: number }) => {
  const size = 120;
  const strokeWidth = 10;
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const strokeDashoffset = circumference - (value / 100) * circumference;

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#f1f5f9"
          strokeWidth={strokeWidth}
          fill="transparent"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#2563eb"
          strokeWidth={strokeWidth}
          fill="transparent"
          strokeLinecap="round"
          style={{
            strokeDasharray: circumference,
            strokeDashoffset: strokeDashoffset,
            transition: 'stroke-dashoffset 0.5s ease-in-out',
          }}
        />
      </svg>
      <div className="absolute flex flex-col items-center justify-center">
        <span className="text-[32px] font-bold text-slate-800 tracking-tighter font-mono">{value}%</span>
      </div>
    </div>
  );
};

export default function Overview() {
  const [data, setData] = useState<any>(null);
  const [realtimeData, setRealtimeData] = useState<any[]>([]);
  const { socket, isConnected } = useSocket();
  const navigate = useNavigate();

  useEffect(() => {
    fetchDashboardData().then(setData);

    // Initial seed for realtime graph
    const initialData = Array.from({ length: 15 }).map((_, i) => ({
      time: new Date(Date.now() - (15 - i) * 5000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      value: Math.floor(12400 + Math.random() * 100)
    }));
    setRealtimeData(initialData);
  }, []);

  useEffect(() => {
    if (!socket) return;

    socket.on('telemetry', (telemetry: any) => {
      setData((prev: any) => {
        if (!prev) return prev;
        return {
          ...prev,
          kpis: {
            ...prev.kpis,
            totalProduction: {
              ...prev.kpis.totalProduction,
              value: telemetry.production.current.toLocaleString(),
              trend: telemetry.production.trend,
            },
            activeMachines: {
              ...prev.kpis.activeMachines,
              current: telemetry.machines.active,
            },
            oeeEfficiency: telemetry.efficiency,
          }
        };
      });

      setRealtimeData((prev) => {
        const newData = [...prev, { 
          time: new Date(telemetry.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }), 
          value: telemetry.production.current 
        }];
        if (newData.length > 20) newData.shift();
        return newData;
      });
    });

    return () => {
      socket.off('telemetry');
    };
  }, [socket]);

  if (!data) {
    return (
      <div className="p-8 flex justify-center items-center h-full">
        <div className="animate-pulse text-slate-400 font-medium">Loading Dashboard Data...</div>
      </div>
    );
  }

  const getAlertIcon = (id: number) => {
    switch(id) {
      case 1: return <AlertTriangle size={18} className="text-red-600 mt-0.5" />;
      case 2: return <Wrench size={18} className="text-amber-500 mt-0.5" />;
      case 3: return <WifiOff size={18} className="text-amber-500 mt-0.5" />;
      default: return <AlertTriangle size={18} />;
    }
  };

  const getAlertBorder = (type: string, id: number) => {
    if (type === 'critical') return 'border-red-500';
    if (id === 3) return 'border-amber-500';
    return 'border-amber-400';
  };

  const getAlertBg = (type: string, id: number) => {
    if (type === 'critical') return 'bg-red-50/50';
    if (id === 3) return 'bg-amber-50/50';
    return 'bg-amber-50/50';
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Running':
        return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[13px] font-medium bg-green-100 text-green-700"><span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>{status}</span>;
      case 'Error':
        return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[13px] font-medium bg-red-100 text-red-700"><span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>{status}</span>;
      case 'Maintenance':
        return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[13px] font-medium bg-orange-100 text-orange-700"><span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>{status}</span>;
      default:
        return <span>{status}</span>;
    }
  };

  return (
    <PageWrapper className="p-8 max-w-7xl mx-auto space-y-6 pb-20">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="text-[32px] leading-none font-bold tracking-tight text-slate-900">Plant Overview</h2>
          <p className="text-slate-500 mt-2 text-[15px]">Real-time status for Unit 04 production floor.</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => navigate('/export')}
            className="flex items-center gap-2 px-4 py-2 border border-slate-200 text-blue-600 font-medium rounded-lg hover:bg-slate-50 hover:scale-[1.02] active:scale-[0.98] transition-all bg-white shadow-sm text-[14px] cursor-pointer"
          >
            <Download size={16} />
            Export
          </button>
          <button 
            onClick={() => navigate('/new-job')}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-sm text-[14px] cursor-pointer"
          >
            <Plus size={16} />
            New Job
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Card 1 */}
        <div 
          onClick={() => navigate('/production')}
          className="bg-white rounded-[20px] p-6 border border-slate-200/60 shadow-sm flex flex-col justify-between h-[190px] cursor-pointer hover:border-blue-400 hover:shadow-lg transition-all duration-300 group relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 to-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <div className="flex justify-between items-start relative z-10">
            <h3 className="text-[12px] uppercase tracking-widest font-bold text-slate-500 group-hover:text-blue-600 transition-colors">Total Production</h3>
            <div className="bg-slate-50 p-2.5 rounded-[12px] text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300 transform group-hover:scale-110">
              <PenTool size={18} className="stroke-[2.5]" />
            </div>
          </div>
          <div className="pb-1 relative z-10">
            <div className="text-[48px] leading-none font-bold text-slate-900 tracking-tighter font-mono">{data.kpis.totalProduction.value}</div>
            <div className="flex items-center gap-1.5 mt-3 text-[13px] font-medium text-emerald-600 bg-emerald-50 w-fit px-2.5 py-1 rounded-full">
              <TrendingUp size={14} className="stroke-[2.5]" />
              {data.kpis.totalProduction.trend}
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div 
          onClick={() => navigate('/machines')}
          className="bg-white rounded-[20px] p-6 border border-slate-200/60 shadow-sm flex flex-col justify-between h-[190px] cursor-pointer hover:border-blue-400 hover:shadow-lg transition-all duration-300 group relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 to-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <div className="flex justify-between items-start relative z-10">
            <h3 className="text-[12px] uppercase tracking-widest font-bold text-slate-500 group-hover:text-blue-600 transition-colors">Active Machines</h3>
            <div className="bg-slate-50 p-2.5 rounded-[12px] text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300 transform group-hover:scale-110">
              <Factory size={18} className="stroke-[2.5]" />
            </div>
          </div>
          <div className="pb-1 relative z-10">
            <div className="flex items-baseline gap-1.5">
              <div className="text-[48px] leading-none font-bold text-slate-900 tracking-tighter font-mono">{data.kpis.activeMachines.current}</div>
              <div className="text-[20px] text-slate-400 font-medium pb-1.5 font-mono">/ {data.kpis.activeMachines.total}</div>
            </div>
            <div className="mt-4 w-full h-[6px] bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-blue-500 rounded-full transition-all duration-500" style={{ width: `${(data.kpis.activeMachines.current / data.kpis.activeMachines.total) * 100}%` }}></div>
            </div>
          </div>
        </div>

        {/* Card 3 (Concurrency Monitoring) */}
        <div className="bg-slate-900 rounded-[20px] p-6 border border-slate-800 shadow-xl flex flex-col justify-between h-[190px] relative overflow-hidden group">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(37,99,235,0.2),transparent)] transition-opacity duration-500 opacity-50 group-hover:opacity-100"></div>
          <div className="flex justify-between items-start relative z-10">
            <h3 className="text-[11px] uppercase tracking-widest font-black text-blue-400">Concurrency Monitor</h3>
            <div className="bg-blue-500/10 p-2.5 rounded-[12px] text-blue-400 animate-pulse border border-blue-500/20">
              <Cpu size={18} className="stroke-[2.5]" />
            </div>
          </div>
          <div className="pb-1 relative z-10">
            <div className="flex items-baseline gap-2">
              <div className="text-[48px] leading-none font-bold text-white tracking-tighter font-mono">03</div>
              <div className="text-[14px] text-blue-400 font-bold uppercase tracking-widest pb-1.5">Nodes Linked</div>
            </div>
            <div className="mt-4 flex gap-1 items-end h-8">
               {[40, 70, 45, 90, 60, 80, 50].map((h, i) => (
                 <div key={i} className="flex-1 bg-blue-500/20 rounded-t-sm relative overflow-hidden h-full">
                    <div className="absolute bottom-0 left-0 w-full bg-blue-500 animate-bounce" style={{ height: `${h}%`, animationDelay: `${i * 0.1}s`, animationDuration: '2s' }}></div>
                 </div>
               ))}
            </div>
          </div>
        </div>

        {/* Card 4 */}
        <div className="bg-white rounded-[20px] p-6 border border-slate-200/60 shadow-sm flex flex-col items-center justify-center h-[190px] relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-slate-200"></div>
          <div className="w-full text-left -mt-1 mb-2 relative z-10">
            <h3 className="text-[12px] uppercase tracking-widest font-bold text-slate-500">OEE Efficiency</h3>
          </div>
          <div className="flex-1 flex items-center justify-center pb-2 relative z-10">
            <CircularProgress value={data.kpis.oeeEfficiency} />
          </div>
        </div>

      </div>

      {/* Middle Section: Chart and Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Production Output Chart */}
        <div className="lg:col-span-2 bg-white rounded-[20px] p-7 border border-slate-200/60 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-slate-200/50"></div>
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-bold text-[18px] text-slate-900 tracking-tight">Real-Time Production Output</h3>
            <div className="flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span className="text-[12px] font-bold text-emerald-600 uppercase tracking-widest">Live Updates</span>
            </div>
          </div>
          <div className="h-[250px] w-full relative">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={realtimeData} margin={{ top: 20, right: 0, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorProduction" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <YAxis domain={['auto', 'auto']} axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} hide />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="value" 
                  stroke="#3b82f6" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorProduction)" 
                  isAnimationActive={false}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Live Alerts */}
        <div className="bg-white rounded-[20px] p-7 border border-slate-200/60 shadow-sm flex flex-col h-full relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-400 to-amber-400"></div>
          <div className="flex items-center justify-between mb-6 border-b border-slate-100 pb-4">
            <h3 className="font-bold text-[18px] text-slate-900 tracking-tight">Live Alerts</h3>
            <button 
              onClick={() => navigate('/alerts')}
              className="text-[11px] font-bold text-blue-600 hover:text-blue-700 tracking-widest uppercase bg-blue-50 px-2.5 py-1 rounded-md"
            >
              View All
            </button>
          </div>
          <div className="flex flex-col gap-3 flex-1 overflow-y-auto">
            {data.liveAlerts.map((alert: any) => (
              <div 
                key={alert.id} 
                className={`flex gap-3.5 px-4 py-3 rounded-xl border border-slate-100/50 hover:bg-slate-50 transition-colors cursor-pointer group`}
              >
                <div className={`shrink-0 mt-0.5 w-8 h-8 rounded-full flex items-center justify-center ${getAlertBg(alert.type, alert.id)}`}>
                  {getAlertIcon(alert.id)}
                </div>
                <div>
                  <h4 className="text-[13px] font-semibold text-slate-900 leading-tight group-hover:text-blue-600 transition-colors">{alert.title}</h4>
                  <p className="text-[12px] text-slate-500 mt-1 leading-snug">{alert.message}</p>
                  <div className="text-[11px] text-slate-400 mt-2 font-mono uppercase tracking-wider">{alert.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Machine Status Table */}
      <div className="bg-white rounded-[20px] p-2 border border-slate-200/60 shadow-sm relative overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-bold text-[18px] text-slate-900 tracking-tight">Machine Status</h3>
          <button 
            onClick={() => navigate('/machines')}
            className="flex items-center gap-1.5 px-4 py-2 border border-slate-200 rounded-xl text-[13px] font-semibold text-blue-600 hover:bg-slate-50 transition-colors shadow-sm"
          >
            Manage Machines
          </button>
        </div>
        <div className="w-full overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50">
                <th className="px-6 py-4 text-[11px] font-bold tracking-widest text-slate-500 uppercase rounded-tl-lg">Machine ID</th>
                <th className="px-6 py-4 text-[11px] font-bold tracking-widest text-slate-500 uppercase">Status</th>
                <th className="px-6 py-4 text-[11px] font-bold tracking-widest text-slate-500 uppercase">Current Job</th>
                <th className="px-6 py-4 text-[11px] font-bold tracking-widest text-slate-500 uppercase">Yield</th>
                <th className="px-6 py-4 text-[11px] font-bold tracking-widest text-slate-500 uppercase text-right rounded-tr-lg">Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.machineStatus.map((machine: any, index: number) => (
                <tr key={machine.id} className={`group transition-colors hover:bg-blue-50/30 ${index !== data.machineStatus.length - 1 ? "border-b border-slate-100" : ""}`}>
                  <td className="px-6 py-4">
                    <span className="font-bold text-slate-900 text-[14px] font-mono tracking-tight">{machine.id}</span>
                  </td>
                  <td className="px-6 py-4">
                    {getStatusBadge(machine.status)}
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-slate-600 text-[14px] font-medium">{machine.job}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-slate-600 text-[14px] font-mono">{machine.yield}</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-1.5 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-100/50 transition-colors inline-flex justify-center items-center">
                      <MoreVertical size={18} className="stroke-[2.5]" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </PageWrapper>
  );
}
