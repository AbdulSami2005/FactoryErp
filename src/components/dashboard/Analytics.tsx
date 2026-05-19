import React, { useEffect, useState } from 'react';
import { Download, Calendar, Info, ArrowRight, Zap, Search } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, ResponsiveContainer, CartesianGrid, XAxis, YAxis, Tooltip, AreaChart, Area } from 'recharts';
import { fetchAnalyticsData } from '../../services/api';

const CircularProgress = ({ value, color, label, trend, isPositive, secondaryColor }: any) => {
  const size = 160;
  const strokeWidth = 12;
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const strokeDashoffset = circumference - (value / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-center p-6 bg-white rounded-[24px] border border-slate-200/60 shadow-sm relative overflow-hidden group hover:border-blue-200 transition-colors">
      <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-slate-50 to-transparent -mr-20 -mt-20 rounded-full opacity-50 group-hover:from-blue-50 transition-colors duration-700 pointer-events-none"></div>
      <div className="w-full flex justify-between items-start mb-6 relative z-10">
        <h3 className="text-[12px] uppercase tracking-widest font-bold text-slate-500">{label}</h3>
        <Info size={16} className="text-slate-400 group-hover:text-blue-500 transition-colors cursor-help" />
      </div>
      <div className="relative flex items-center justify-center z-10 hover:scale-105 transition-transform duration-500" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="transform -rotate-90 drop-shadow-sm">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={secondaryColor || "#f1f5f9"}
            strokeWidth={strokeWidth}
            fill="transparent"
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={color}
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
          <span className="text-[36px] font-bold text-slate-900 leading-none tracking-tight">{value}%</span>
        </div>
      </div>
      <div className={`mt-6 text-[13px] font-medium ${isPositive ? 'text-green-600' : 'text-red-500'}`}>
        {trend}
      </div>
    </div>
  );
};

import PageWrapper from '../layout/PageWrapper';

export default function Analytics() {
  const [data, setData] = useState<any>(null);

  const [isExporting, setIsExporting] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    fetchAnalyticsData().then(setData);
  }, []);

  const [leaderboardSearch, setLeaderboardSearch] = useState('');

  if (!data) {
    return (
      <div className="p-8 flex justify-center items-center h-full">
        <div className="animate-pulse text-slate-400 font-medium tracking-wide">Loading Analytics Data...</div>
      </div>
    );
  }

  const filteredLeaderboard = data.leaderboard.filter((row: any) => 
    row.id.toLowerCase().includes(leaderboardSearch.toLowerCase()) ||
    row.status.toLowerCase().includes(leaderboardSearch.toLowerCase())
  );

  const handleExport = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    }, 1500);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Running':
        return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[12px] font-medium bg-green-50 text-green-700 border border-green-200"><span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>{status}</span>;
      case 'Warning':
        return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[12px] font-medium bg-orange-50 text-orange-700 border border-orange-200"><span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>{status}</span>;
      case 'Down':
        return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[12px] font-medium bg-red-50 text-red-700 border border-red-200"><span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>{status}</span>;
      default:
        return <span>{status}</span>;
    }
  };

  return (
    <PageWrapper className="p-8 max-w-7xl mx-auto space-y-6 pb-20">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="text-[32px] leading-none font-bold tracking-tight text-slate-900">Production Analytics & OEE</h2>
          <p className="text-slate-500 mt-2 text-[15px]">Real-time performance metrics and historical trends across all active units.</p>
        </div>
        <div className="flex items-center gap-3">
          <select className="px-4 py-2 border border-slate-200 text-slate-700 font-medium rounded-xl hover:bg-slate-50 transition-colors bg-white shadow-sm text-[14px] outline-none focus:ring-2 focus:ring-blue-500/20 active:scale-[0.98] cursor-pointer appearance-none min-w-[140px]">
             <option>Last 7 Days</option>
             <option>Last 30 Days</option>
             <option>This Month</option>
             <option>This Quarter</option>
          </select>
          <button 
            onClick={handleExport}
            disabled={isExporting}
            className={`flex items-center gap-2 px-4 py-2 text-white font-medium rounded-xl transition-all shadow-sm shadow-blue-600/20 text-[14px] active:scale-[0.98] cursor-pointer ${
              success 
              ? 'bg-emerald-500 hover:bg-emerald-600' 
              : isExporting 
                ? 'bg-blue-400 opacity-80 cursor-wait' 
                : 'bg-blue-600 hover:bg-blue-700 hover:scale-[1.02]'
            }`}
          >
            {success ? (
              <span className="flex items-center gap-2"><div className="w-4 h-4 rounded-full bg-white/20 flex items-center justify-center"><div className="w-2 h-2 bg-white rounded-full"></div></div> Exported</span>
            ) : isExporting ? (
               <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> Exporting...</>
            ) : (
               <><Download size={16} /> Export Report</>
            )}
          </button>
        </div>
      </div>

      {/* KPI Circles */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <CircularProgress 
          label="Availability" 
          value={data.kpis.availability.value} 
          color="#2563eb" 
          trend={data.kpis.availability.trend} 
          isPositive={data.kpis.availability.isPositive} 
          secondaryColor="#dbeafe"
        />
        <CircularProgress 
          label="Performance" 
          value={data.kpis.performance.value} 
          color="#f59e0b" 
          trend={data.kpis.performance.trend} 
          isPositive={data.kpis.performance.isPositive} 
          secondaryColor="#fef3c7"
        />
        <CircularProgress 
          label="Quality" 
          value={data.kpis.quality.value} 
          color="#10b981" 
          trend={data.kpis.quality.trend} 
          isPositive={data.kpis.quality.isPositive} 
          secondaryColor="#d1fae5"
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Production Output Trend */}
        <div className="lg:col-span-2 bg-white rounded-[24px] p-8 border border-slate-200/60 shadow-sm flex flex-col group">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-[18px] font-bold tracking-tight text-slate-900 border-b-2 border-blue-600 pb-1 inline-block">Production Output Trend</h3>
            <div className="flex gap-4">
              <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100">
                <div className="w-2.5 h-2.5 rounded-full bg-blue-600 shadow-sm shadow-blue-500/50"></div>
                <span className="text-[12px] font-bold text-slate-600 uppercase tracking-widest">Actual</span>
              </div>
              <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100">
                <div className="w-2.5 h-2.5 rounded-full bg-slate-300"></div>
                <span className="text-[12px] font-bold text-slate-600 uppercase tracking-widest">Target</span>
              </div>
            </div>
          </div>
          <div className="h-[280px] w-full group-hover:scale-[1.01] transition-transform duration-500">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data.productionTrend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} tickFormatter={(val) => val === 0 ? '0' : `${val/1000}k`} />
                <Tooltip />
                <Line type="monotone" dataKey="target" stroke="#cbd5e1" strokeWidth={3} strokeDasharray="10 10" dot={false} />
                <Line type="monotone" dataKey="actual" stroke="#2563eb" strokeWidth={6} dot={false} activeDot={{r: 6}} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Downtime by Reason */}
        <div className="bg-white rounded-[24px] p-8 border border-slate-200/60 shadow-sm flex flex-col group">
          <div className="mb-8">
            <h3 className="text-[18px] font-bold tracking-tight text-slate-900 border-b-2 border-amber-500 pb-1 inline-block">Downtime by Reason</h3>
          </div>
          <div className="h-[280px] w-full mt-auto group-hover:scale-[1.02] transition-transform duration-500">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.downtimeReason} margin={{ top: 10, right: 0, left: -20, bottom: 0 }} barSize={32}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={false} />
                <Tooltip cursor={{fill: '#f8fafc'}} />
                <Bar dataKey="value" fill="#94a3b8" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Leaderboard Table */}
        <div className="lg:col-span-2 bg-white rounded-[24px] border border-slate-200/60 shadow-sm overflow-hidden flex flex-col">
          <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-50/50">
            <h3 className="text-[18px] font-bold tracking-tight text-slate-900 border-b-2 border-emerald-500 pb-1 inline-block">Machine Efficiency Leaderboard</h3>
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <div className="relative flex-1 sm:w-64">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 stroke-[1.5]" size={16} />
                <input 
                  type="text" 
                  value={leaderboardSearch}
                  onChange={(e) => setLeaderboardSearch(e.target.value)}
                  placeholder="Search by ID or Status..." 
                  className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-xl bg-white text-[13px] focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all placeholder:text-slate-400 shadow-sm"
                />
              </div>
              <button className="text-[13px] font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1 group bg-blue-50 px-3 py-2 rounded-xl border border-blue-100 transition-colors shrink-0">
                View All <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
          <div className="w-full overflow-x-auto p-2">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="text-slate-500 bg-slate-50/50 uppercase tracking-widest text-[11px] font-bold">
                  <th className="px-6 py-4">Machine ID</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-center">OEE %</th>
                  <th className="px-6 py-4 text-center">Uptime</th>
                  <th className="px-6 py-4 text-right">Output (Units)</th>
                </tr>
              </thead>
              <tbody>
                {filteredLeaderboard.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-12 text-center text-slate-500 text-[14px]">
                      No machines match your search.
                    </td>
                  </tr>
                ) : (
                  filteredLeaderboard.map((row: any, i: number) => (
                    <tr key={row.id} className={`group transition-colors ${i !== filteredLeaderboard.length -1 ? "border-b border-slate-100/60" : ""} hover:bg-slate-50`}>
                      <td className="px-6 py-4 font-bold font-mono text-[14px] text-slate-900">{row.id}</td>
                      <td className="px-6 py-4">{getStatusBadge(row.status)}</td>
                      <td className="px-6 py-4 text-center text-[15px] font-bold font-mono text-slate-900">{row.oee}</td>
                      <td className="px-6 py-4 text-center text-[13px] font-medium text-slate-600">{row.uptime}</td>
                      <td className="px-6 py-4 text-right text-[15px] font-bold font-mono text-slate-600">{row.output}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Energy Consumption */}
        <div className="bg-white rounded-[24px] p-8 border border-slate-200/60 shadow-sm flex flex-col justify-between relative overflow-hidden group hover:border-amber-200 transition-colors">
          <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-amber-50 to-transparent -mr-20 -mt-20 rounded-full opacity-50 group-hover:from-amber-100 transition-colors duration-700 pointer-events-none"></div>
          <div className="flex justify-between items-start relative z-10">
            <h3 className="text-[18px] font-bold tracking-tight text-slate-900 border-b-2 border-amber-500 pb-1 inline-block">Energy Consumption</h3>
            <div className="text-amber-500 bg-amber-50 p-2 rounded-xl group-hover:scale-110 transition-transform">
               <Zap size={20} className="fill-amber-500 text-amber-500" />
            </div>
          </div>
          <div className="mt-4 mb-2 relative z-10">
            <div className="flex items-baseline gap-1.5">
              <div className="text-[44px] leading-none font-bold text-slate-900 tracking-tight font-mono">{data.energy.value}</div>
              <div className="text-[14px] uppercase tracking-widest text-slate-500 font-bold">{data.energy.unit}</div>
            </div>
            <div className="mt-2 text-[13px] font-bold text-red-500 bg-red-50 px-2.5 py-1 rounded-lg inline-block border border-red-100">
              {data.energy.trend}
            </div>
          </div>
          <div className="h-[120px] w-full mt-6 -mx-2 group-hover:scale-[1.02] transition-transform duration-500 relative z-10">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data.energy.data}>
                <defs>
                  <linearGradient id="colorEnergy" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <Area type="monotone" dataKey="value" stroke="#f59e0b" strokeWidth={3} fillOpacity={1} fill="url(#colorEnergy)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

    </PageWrapper>
  );
}
