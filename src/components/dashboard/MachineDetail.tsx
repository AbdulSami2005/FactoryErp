import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Activity, 
  Thermometer, 
  Zap, 
  Clock, 
  Calendar, 
  User, 
  Settings as SettingsIcon,
  ShieldCheck,
  AlertTriangle,
  History,
  FileText,
  Cpu,
  Maximize,
  Gauge,
  Box,
  Droplets,
  Layers
} from 'lucide-react';
import { fetchMachineDetail } from '../../services/api';
import PageWrapper from '../layout/PageWrapper';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar
} from 'recharts';

export default function MachineDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      setLoading(true);
      fetchMachineDetail(id).then(res => {
        setData(res);
        setLoading(false);
      });
    }
  }, [id]);

  if (loading) {
    return (
      <div className="p-8 flex justify-center items-center h-full">
        <div className="animate-pulse text-slate-400 font-medium">Loading Machine Intelligence...</div>
      </div>
    );
  }

  if (!data) return <div>Machine not found.</div>;

  return (
    <PageWrapper className="p-8 max-w-7xl mx-auto space-y-8 pb-20">
      {/* Breadcrumbs / Back */}
      <div className="flex items-center gap-4">
        <button 
          onClick={() => navigate('/machines')}
          className="p-2 hover:bg-slate-100 rounded-xl text-slate-500 transition-colors"
        >
          <ArrowLeft size={20} />
        </button>
        <div className="flex items-center gap-2 text-[14px] font-medium text-slate-400">
          <span>Machines</span>
          <span>/</span>
          <span className="text-slate-900">{data.id}</span>
        </div>
      </div>

      {/* Header Info */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="flex items-center gap-5">
           <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-blue-600/20">
              <SettingsIcon size={32} />
           </div>
           <div>
              <h1 className="text-[32px] font-bold text-slate-900 tracking-tight leading-none mb-2">{data.id}</h1>
              <div className="flex items-center gap-3">
                 <span className="px-2.5 py-1 bg-green-50 text-green-600 text-[12px] font-bold rounded-lg border border-green-100 flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
                    {data.status}
                 </span>
                 <span className="text-slate-400 text-[13px] font-medium">• {data.type} ({data.model})</span>
              </div>
           </div>
        </div>
        <div className="flex items-center gap-3">
           <button className="px-5 py-2.5 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/20 text-[13px]">
              Generate Report
           </button>
           <button className="px-5 py-2.5 bg-white border border-slate-200 text-slate-600 font-bold rounded-xl hover:bg-slate-50 transition-all shadow-sm text-[13px]">
              Maintenance Log
           </button>
        </div>
      </div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
         {[
            { label: 'Last Maintenance', value: data.lastMaintenance, icon: Calendar, color: 'text-blue-500', bg: 'bg-blue-50' },
            { label: 'Primary Operator', value: data.operator, icon: User, color: 'text-purple-500', bg: 'bg-purple-50' },
            { label: 'Spindle Speed', value: data.specs.spindleSpeed, icon: Activity, color: 'text-amber-500', bg: 'bg-amber-50' },
            { label: 'Power Consumption', value: data.specs.powerConsumption, icon: Zap, color: 'text-emerald-500', bg: 'bg-emerald-50' }
         ].map((stat, i) => (
            <div key={i} className="bg-white p-5 rounded-[20px] border border-slate-200/60 shadow-sm flex items-center gap-4">
               <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
                  <stat.icon size={20} />
               </div>
               <div>
                  <div className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">{stat.label}</div>
                  <div className="text-[15px] font-bold text-slate-900">{stat.value}</div>
               </div>
            </div>
         ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
         {/* Charts Column */}
         <div className="lg:col-span-2 space-y-8">
            {/* Sensor Data Charts */}
            <div className="bg-white rounded-[24px] border border-slate-200/60 shadow-sm overflow-hidden p-8">
               <div className="flex items-center justify-between mb-8">
                  <div>
                     <h3 className="text-[20px] font-bold text-slate-900 tracking-tight mb-1">Live Sensor Telemetry</h3>
                     <p className="text-[13px] text-slate-500">Real-time sampling of thermal and structural metrics.</p>
                  </div>
                  <div className="flex items-center bg-slate-50 p-1 rounded-xl border border-slate-100">
                     <button className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider bg-white shadow-sm rounded-lg text-slate-900">Temperature</button>
                     <button className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400 hover:text-slate-600 transition-colors">Vibration</button>
                  </div>
               </div>

               <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                     <AreaChart data={data.sensors.temperature}>
                        <defs>
                           <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                           </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis 
                           dataKey="time" 
                           axisLine={false} 
                           tickLine={false} 
                           tick={{fontSize: 11, fontWeight: 600, fill: '#94a3b8'}}
                           dy={10}
                        />
                        <YAxis 
                           axisLine={false} 
                           tickLine={false} 
                           tick={{fontSize: 11, fontWeight: 600, fill: '#94a3b8'}}
                        />
                        <Tooltip 
                           contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', padding: '12px' }}
                           itemStyle={{ fontSize: '13px', fontWeight: 'bold' }}
                        />
                        <Area 
                           type="monotone" 
                           dataKey="value" 
                           stroke="#3b82f6" 
                           strokeWidth={3}
                           fillOpacity={1} 
                           fill="url(#colorTemp)" 
                        />
                     </AreaChart>
                  </ResponsiveContainer>
               </div>
            </div>

            {/* Uptime History */}
            <div className="bg-white rounded-[24px] border border-slate-200/60 shadow-sm overflow-hidden p-8">
               <div className="flex items-center justify-between mb-8">
                  <div>
                     <h3 className="text-[20px] font-bold text-slate-900 tracking-tight mb-1">Uptime Performance</h3>
                     <p className="text-[13px] text-slate-500">Historical availability percentage over the last 7 days.</p>
                  </div>
                  <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
                     <History size={20} />
                  </div>
               </div>

               <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                     <BarChart data={data.uptimeHistory}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis 
                           dataKey="date" 
                           axisLine={false} 
                           tickLine={false} 
                           tick={{fontSize: 11, fontWeight: 600, fill: '#94a3b8'}}
                           dy={10}
                        />
                        <YAxis 
                           axisLine={false} 
                           tickLine={false} 
                           tick={{fontSize: 11, fontWeight: 600, fill: '#94a3b8'}}
                        />
                        <Tooltip 
                           cursor={{fill: '#f8fafc'}}
                           contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                        />
                        <Bar 
                           dataKey="uptime" 
                           fill="#3b82f6" 
                           radius={[6, 6, 0, 0]}
                           barSize={40}
                        />
                     </BarChart>
                  </ResponsiveContainer>
               </div>
            </div>

            {/* Technical Specifications Section */}
            <div className="bg-white rounded-[24px] border border-slate-200/60 shadow-sm overflow-hidden">
               <div className="px-8 py-6 border-b border-slate-100 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-600">
                     <Cpu size={20} className="stroke-[2]" />
                  </div>
                  <h3 className="font-bold text-[18px] text-slate-900 tracking-tight">Technical Specifications</h3>
               </div>
               <div className="p-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
                     {[
                        { label: 'Axis Configuration', value: data.specs.axisCount, icon: Layers },
                        { label: 'Max Spindle Speed', value: data.specs.spindleSpeed, icon: Gauge },
                        { label: 'Work Envelope (X/Y/Z)', value: data.specs.travelRange, icon: Maximize },
                        { label: 'Tool Storage Capacity', value: data.specs.toolCapacity, icon: Box },
                        { label: 'Coolant Reservoir', value: data.specs.coolantCapacity, icon: Droplets },
                        { label: 'Max Table Load', value: data.specs.maxTableLoad, icon: Activity },
                        { label: 'Operational Power', value: data.specs.powerConsumption, icon: Zap }
                     ].map((spec, i) => (
                        <div key={i} className="flex items-center justify-between border-b border-slate-50 pb-4 last:border-0 last:pb-0">
                           <div className="flex items-center gap-3">
                              <div className="text-slate-400">
                                 <spec.icon size={16} />
                              </div>
                              <span className="text-[13px] font-bold text-slate-500 uppercase tracking-tight">{spec.label}</span>
                           </div>
                           <span className="text-[14px] font-bold text-slate-900">{spec.value}</span>
                        </div>
                     ))}
                  </div>
               </div>
            </div>
         </div>

         {/* Sidebar Stats */}
         <div className="space-y-8">
            {/* Job Logs */}
            <div className="bg-white rounded-[24px] border border-slate-200/60 shadow-sm overflow-hidden">
               <div className="px-8 py-6 border-b border-slate-100 flex items-center gap-3">
                  <FileText className="text-slate-400" size={20} />
                  <h3 className="font-bold text-[18px] text-slate-900 tracking-tight">Active Job Logs</h3>
               </div>
               <div className="p-2">
                  <div className="space-y-1">
                     {data.jobLogs.map((log: any, i: number) => (
                        <div key={i} className="p-4 hover:bg-slate-50 rounded-2xl transition-all border border-transparent hover:border-slate-100 group">
                           <div className="flex justify-between items-start mb-3">
                              <div>
                                 <div className="text-[14px] font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{log.part}</div>
                                 <div className="text-[11px] font-bold text-slate-400 font-mono mt-1 flex items-center gap-1.5">
                                    <Zap size={10} />
                                    {log.id}
                                 </div>
                              </div>
                              <span className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5 ${
                                 log.status === 'Completed' ? 'bg-green-50 text-green-600 border border-green-100' : 'bg-blue-50 text-blue-600 border border-blue-100'
                              }`}>
                                 {log.status === 'Processing' && <div className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-ping"></div>}
                                 {log.status}
                              </span>
                           </div>
                           
                           {log.status === 'Processing' && log.progress !== undefined && (
                              <div className="mb-4 space-y-2">
                                 <div className="flex justify-between items-center text-[11px] font-bold">
                                    <span className="text-slate-400 uppercase tracking-tight">Cycle Progress</span>
                                    <span className="text-blue-600">{log.progress}%</span>
                                 </div>
                                 <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                    <div 
                                       className="h-full bg-blue-600 rounded-full transition-all duration-1000 ease-out" 
                                       style={{ width: `${log.progress}%` }}
                                    ></div>
                                 </div>
                              </div>
                           )}

                           <div className="flex items-center justify-between text-[12px] text-slate-500 font-medium">
                              <span className="flex items-center gap-1.5 text-slate-400">
                                 <Clock size={12} className="stroke-[2.5]" /> 
                                 {log.startTime}
                              </span>
                              <span className="font-bold text-slate-600">{log.duration}</span>
                           </div>
                        </div>
                     ))}
                  </div>
               </div>
               <div className="p-4 border-t border-slate-100">
                  <button className="w-full py-3 text-slate-500 hover:text-blue-600 text-[13px] font-bold transition-colors">View All Job History</button>
               </div>
            </div>

            {/* Maintenance & Safety */}
            <div className="bg-slate-900 rounded-[28px] p-8 text-white relative overflow-hidden shadow-2xl shadow-slate-900/30 group">
               <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl from-blue-600/20 to-transparent -mr-24 -mt-24 rounded-full blur-3xl group-hover:from-blue-600/40 transition-all duration-700"></div>
               <div className="relative z-10">
                  <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center mb-6 backdrop-blur-md">
                     <ShieldCheck className="text-blue-400" size={24} />
                  </div>
                  <h3 className="text-[20px] font-bold mb-2 tracking-tight">Security & Safety</h3>
                  <p className="text-slate-400 text-[13px] leading-relaxed mb-8">This unit is operating under <b>Protocol Alpha-6</b>. All sensor data is encrypted and logged on the master ERP gateway.</p>
                  <div className="space-y-4">
                     <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors cursor-pointer group">
                        <div className="flex items-center gap-3">
                           <AlertTriangle size={18} className="text-amber-400" />
                           <span className="text-[13px] font-medium text-slate-200">Force Stop Unit</span>
                        </div>
                        <ArrowLeft size={16} className="rotate-180 text-slate-500 group-hover:text-white transition-colors" />
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </div>
    </PageWrapper>
  );
}
