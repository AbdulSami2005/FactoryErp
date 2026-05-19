import React, { useEffect, useState } from 'react';
import { Download, RefreshCcw, Info, Activity, Clock, AlertTriangle, GitPullRequest, Router as RouterIcon, ChevronRight } from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer, CartesianGrid, XAxis, Tooltip, YAxis } from 'recharts';
import { NavLink, useParams } from 'react-router-dom';
import { fetchNetworkData } from '../../services/api';
import { useSocket } from '../../context/SocketContext';

import PageWrapper from '../layout/PageWrapper';

export default function GatewayDetail() {
  const [data, setData] = useState<any>(null);
  const { id } = useParams();
  const { socket } = useSocket();

  useEffect(() => {
    fetchNetworkData().then(setData);
  }, []);

  useEffect(() => {
    if (!socket) return;

    socket.on('telemetry', (telemetry: any) => {
      setData((prev: any) => {
        if (!prev) return prev;

        // Add new data point to traffic chart
        const newTrafficPoint = {
          time: new Date(telemetry.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
          downstream: telemetry.network.downstream,
          upstream: telemetry.network.upstream
        };

        const updatedTraffic = [...prev.traffic.slice(1), newTrafficPoint];

        return {
          ...prev,
          metrics: {
            ...prev.metrics,
            throughput: {
              ...prev.metrics.throughput,
              value: telemetry.network.throughput.toString(),
            },
            latency: {
              ...prev.metrics.latency,
              value: telemetry.network.latency.toString(),
            },
            packetLoss: {
              ...prev.metrics.packetLoss,
              value: telemetry.network.packetLoss,
            }
          },
          traffic: updatedTraffic
        };
      });
    });

    return () => {
      socket.off('telemetry');
    };
  }, [socket]);

  if (!data) {
    return (
      <div className="p-8 flex justify-center items-center h-full">
        <div className="animate-pulse text-slate-400 font-medium">Loading Network Data...</div>
      </div>
    );
  }

  const getSignalBadge = (signal: string) => {
    let color = 'bg-slate-200';
    if (signal === 'Excellent') color = 'bg-green-500';
    if (signal === 'Good') color = 'bg-green-400';
    if (signal === 'Fair') color = 'bg-amber-400';
    if (signal === 'Poor') color = 'bg-red-500';

    return (
      <div className="flex items-center gap-1.5">
        <div className="flex items-end gap-[1px] h-3">
           <div className={`w-0.5 h-1/3 ${signal !== 'Poor' ? color : color}`}></div>
           <div className={`w-0.5 h-2/3 ${['Good', 'Excellent'].includes(signal) ? color : 'bg-slate-200'}`}></div>
           <div className={`w-0.5 h-full ${signal === 'Excellent' ? color : 'bg-slate-200'}`}></div>
        </div>
        <span className={`${signal === 'Fair' ? 'text-amber-500' : 'text-green-600'} font-medium text-[13px]`}>{signal}</span>
      </div>
    );
  };

  return (
    <PageWrapper className="p-8 max-w-7xl mx-auto space-y-6 pb-20">
      
      {/* Breadcrumbs */}
      <div className="flex items-center gap-2 text-[13px] font-medium text-slate-500 mb-6 border-b border-slate-200 pb-4">
        <NavLink to="/network" className="hover:text-blue-600 transition-colors">Network</NavLink>
        <ChevronRight size={14} className="opacity-50" />
        <NavLink to="/network/gateways" className="hover:text-blue-600 transition-colors">Gateways</NavLink>
        <ChevronRight size={14} className="opacity-50" />
        <span className="text-slate-900 font-bold bg-slate-100 px-2 py-1 rounded-md">{id || 'Core-RT-01'}</span>
      </div>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <div className="flex items-center gap-4 mb-2">
            <h2 className="text-[32px] leading-none font-bold tracking-tight text-slate-900">{id || 'Core-RT-01'}</h2>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[12px] font-medium border border-green-200 bg-green-50 text-green-700">
               <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>Online
            </span>
          </div>
          <p className="text-slate-500 text-[15px]">Main Floor Core Router</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 border border-blue-200 text-blue-600 font-medium rounded-lg hover:bg-blue-50 transition-colors bg-white shadow-sm text-[14px]">
            <RefreshCcw size={16} />
            Restart Device
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors shadow-sm text-[14px]">
            <Download size={16} />
            Download Logs
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Device Details */}
        <div className="bg-white rounded-xl p-6 border border-slate-200 flex flex-col justify-between shadow-sm">
          <div className="flex items-center gap-2 mb-4">
             <Info size={18} className="text-slate-500" />
             <h3 className="text-[15px] font-bold text-slate-900">Device Details</h3>
          </div>
          <div className="space-y-3 flex-1 text-[13px]">
             <div className="flex justify-between items-center border-b border-slate-100 pb-2 text-slate-500">
               <span>IP Address</span>
               <span className="font-mono text-slate-900">{data.details.ip}</span>
             </div>
             <div className="flex justify-between items-center border-b border-slate-100 pb-2 text-slate-500">
               <span>MAC Address</span>
               <span className="font-mono text-slate-900 uppercase">{data.details.mac}</span>
             </div>
             <div className="flex justify-between items-center border-b border-slate-100 pb-2 text-slate-500">
               <span>Model</span>
               <span className="font-medium text-slate-900">{data.details.model}</span>
             </div>
             <div className="flex justify-between items-center text-slate-500 pt-1">
               <span>Location</span>
               <span className="font-medium text-slate-900">{data.details.location}</span>
             </div>
          </div>
        </div>

        {/* Throughput */}
        <div className="bg-white rounded-xl p-6 border border-slate-200 flex flex-col justify-between shadow-sm">
          <div className="flex items-center gap-2 mb-2 text-slate-500">
             <GitPullRequest size={16} className="rotate-90" />
             <h3 className="text-[13px] font-medium">Throughput</h3>
          </div>
          <div className="my-auto">
             <div className="flex items-baseline gap-1.5">
               <span className="text-[44px] font-bold text-slate-900 tracking-tight leading-none">{data.metrics.throughput.value}</span>
               <span className="text-[15px] text-slate-500 font-medium">{data.metrics.throughput.unit}</span>
             </div>
             <div className="mt-3 text-[13px] font-medium text-green-600">
               {data.metrics.throughput.trend}
             </div>
          </div>
        </div>

        {/* Latency */}
        <div className="bg-white rounded-xl p-6 border border-slate-200 flex flex-col justify-between shadow-sm">
          <div className="flex items-center gap-2 mb-2 text-slate-500">
             <Clock size={16} />
             <h3 className="text-[13px] font-medium">Latency</h3>
          </div>
          <div className="my-auto">
             <div className="flex items-baseline gap-1.5">
               <span className="text-[44px] font-bold text-slate-900 tracking-tight leading-none">{data.metrics.latency.value}</span>
               <span className="text-[15px] text-slate-500 font-medium">{data.metrics.latency.unit}</span>
             </div>
             <div className="mt-3 text-[13px] font-medium text-slate-500">
               {data.metrics.latency.trend}
             </div>
          </div>
        </div>

        {/* Packet Loss */}
        <div className="bg-white rounded-xl p-6 border border-slate-200 flex flex-col justify-between shadow-sm">
          <div className="flex items-center gap-2 mb-2 text-slate-500">
             <AlertTriangle size={16} />
             <h3 className="text-[13px] font-medium">Packet Loss</h3>
          </div>
          <div className="my-auto">
             <div className="flex items-baseline gap-1.5">
               <span className="text-[44px] font-bold text-slate-900 tracking-tight leading-none">{data.metrics.packetLoss.value}</span>
               <span className="text-[15px] text-slate-500 font-medium">{data.metrics.packetLoss.unit}</span>
             </div>
             <div className="mt-3 text-[13px] font-medium text-green-600">
               {data.metrics.packetLoss.trend}
             </div>
          </div>
        </div>

      </div>

      {/* Network Traffic Chart */}
      <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm flex flex-col">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-2">
            <Activity size={20} className="text-slate-500" />
            <h3 className="font-bold text-xl text-slate-900">Network Traffic (Last Hour)</h3>
          </div>
          <div className="flex items-center gap-5">
             <div className="flex items-center gap-2 text-[12px] font-medium text-slate-600">
                <div className="w-2.5 h-2.5 bg-blue-600 rounded-sm"></div> Downstream
             </div>
             <div className="flex items-center gap-2 text-[12px] font-medium text-slate-600">
                <div className="w-2.5 h-2.5 bg-indigo-500 rounded-sm"></div> Upstream
             </div>
          </div>
        </div>
        <div className="h-[260px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data.traffic} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorDown" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2563eb" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorUp" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
              <Tooltip cursor={{stroke: '#cbd5e1', strokeWidth: 1, strokeDasharray: '4 4'}} />
              <Area type="monotone" dataKey="upstream" stroke="#6366f1" strokeWidth={2} fillOpacity={1} fill="url(#colorUp)" activeDot={{r: 4}} />
              <Area type="monotone" dataKey="downstream" stroke="#2563eb" strokeWidth={2} fillOpacity={1} fill="url(#colorDown)" activeDot={{r: 4}} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Connected Endpoints */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <RouterIcon size={20} className="text-slate-500" />
              <h3 className="font-bold text-xl text-slate-900">Connected Endpoints</h3>
            </div>
            <button className="text-[13px] font-bold text-blue-600 hover:text-blue-700 uppercase tracking-wider">
              View All
            </button>
          </div>
          <div className="w-full overflow-x-auto p-2">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="text-slate-500 font-bold uppercase text-[11px] tracking-wider">
                  <th className="px-5 py-4">Device ID</th>
                  <th className="px-5 py-4">Type</th>
                  <th className="px-5 py-4">IP Address</th>
                  <th className="px-5 py-4">Signal</th>
                  <th className="px-5 py-4">Last Heartbeat</th>
                </tr>
              </thead>
              <tbody>
                {data.endpoints.map((row: any, i: number) => (
                  <tr key={row.id} className={i !== data.endpoints.length -1 ? "border-b border-slate-50" : ""}>
                    <td className="px-5 py-4 font-medium text-[13px] text-slate-900">{row.id}</td>
                    <td className="px-5 py-4 text-[13px] text-slate-500 max-w-[120px] truncate">{row.type}</td>
                    <td className="px-5 py-4 font-mono text-[13px] text-slate-500">{row.ip}</td>
                    <td className="px-5 py-4">{getSignalBadge(row.signal)}</td>
                    <td className="px-5 py-4 text-[13px] text-slate-500">{row.heartbeat}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Configuration */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 flex flex-col">
          <div className="p-6 border-b border-slate-100 flex items-center gap-2">
            <Info size={20} className="text-slate-500" />
            <h3 className="font-bold text-xl text-slate-900">Configuration</h3>
          </div>
          <div className="p-6 space-y-4">
             {/* Firmware */}
             <div className="p-4 rounded-xl border border-slate-100 bg-slate-50/50 flex justify-between items-center">
                <div>
                   <div className="text-[11px] font-bold tracking-wider text-slate-500 uppercase mb-1">Firmware Version</div>
                   <div className="text-[15px] font-medium text-slate-900">{data.config.firmware}</div>
                </div>
                <div className="px-2 py-1 bg-slate-200 text-slate-700 text-[11px] font-semibold rounded shrink-0">
                  Up to date
                </div>
             </div>
             
             {/* Uptime */}
             <div className="p-4 rounded-xl border border-slate-100 bg-slate-50/50">
                <div className="text-[11px] font-bold tracking-wider text-slate-500 uppercase mb-1">System Uptime</div>
                <div className="flex items-center gap-2 text-[15px] font-medium text-slate-900">
                  <Activity size={16} className="text-green-500" />
                  {data.config.uptime}
                </div>
             </div>

             {/* DNS Configuration */}
             <div className="p-4 rounded-xl border border-slate-100 bg-slate-50/50">
                <div className="text-[11px] font-bold tracking-wider text-slate-500 uppercase mb-3">DNS Configuration</div>
                <div className="space-y-3">
                   <div className="flex justify-between items-center text-[13px]">
                     <span className="text-slate-500">Primary</span>
                     <span className="font-mono text-slate-900">{data.config.dns.primary}</span>
                   </div>
                   <div className="flex justify-between items-center text-[13px]">
                     <span className="text-slate-500">Secondary</span>
                     <span className="font-mono text-slate-900">{data.config.dns.secondary}</span>
                   </div>
                </div>
             </div>
          </div>
        </div>

      </div>
    </PageWrapper>
  );
}
