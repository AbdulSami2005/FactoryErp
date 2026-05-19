import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Network as NetworkIcon, Server, Cpu, Router as RouterIcon, Signal, Activity, Info, Link as LinkIcon } from 'lucide-react';
import PageWrapper from '../layout/PageWrapper';

const MOCK_TOPOLOGY = {
  core: { id: 'Core-RT-01', type: 'core', status: 'optimal', ip: '10.0.1.1' },
  gateways: [
    { id: 'Edge-GW-02', status: 'optimal', endpoints: 18 },
    { id: 'Sensor-Hub-03', status: 'warning', endpoints: 104 },
    { id: 'Office-RT-04', status: 'optimal', endpoints: 67 }
  ]
};

const MOCK_DEVICE_STATUS = [
  { type: 'Core Routers', online: 2, offline: 0, total: 2 },
  { type: 'Edge Gateways', online: 6, offline: 1, total: 7 },
  { type: 'Industrial Switches', online: 12, offline: 0, total: 12 },
  { type: 'Access Points', online: 24, offline: 2, total: 26 },
  { type: 'IoT Sensors', online: 412, offline: 21, total: 433 },
];

export default function Network() {
  return (
    <PageWrapper className="p-8 max-w-7xl mx-auto space-y-8 pb-20">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="text-[32px] leading-none font-bold tracking-tight text-slate-900">Network Topology</h2>
          <p className="text-slate-500 mt-2 text-[15px]">Visual representation of factory network structure and device status.</p>
        </div>
        <div className="flex gap-3">
          <NavLink 
            to="/network/gateways"
            className="flex items-center gap-2 px-5 py-2.5 bg-white border border-slate-200 text-slate-700 font-bold rounded-xl hover:bg-slate-50 hover:border-blue-200 hover:text-blue-600 transition-all shadow-sm text-[13px]"
          >
            <Server size={16} /> Look up Gateways
          </NavLink>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Topology Map */}
        <div className="lg:col-span-2 bg-slate-900 rounded-[24px] p-8 border border-slate-800 shadow-xl relative overflow-hidden flex flex-col items-center justify-center min-h-[500px]">
          {/* Abstract background grid */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_40%,#000_70%,transparent_100%)] opacity-30 pointer-events-none"></div>
          
          <div className="relative z-10 w-full flex flex-col items-center gap-16 mt-4">
             {/* Core */}
             <div className="flex flex-col items-center group cursor-pointer">
               <NavLink to="/network/gateways/Core-RT-01">
                 <div className="w-24 h-24 bg-blue-500/10 border-2 border-blue-500 rounded-2xl flex flex-col justify-center items-center backdrop-blur-sm shadow-[0_0_30px_rgba(59,130,246,0.3)] group-hover:scale-110 transition-transform text-white group-hover:bg-blue-500/20">
                   <Server size={32} />
                 </div>
               </NavLink>
               <div className="mt-4 text-center">
                 <div className="font-bold text-white text-[15px]">{MOCK_TOPOLOGY.core.id}</div>
                 <div className="text-[12px] text-blue-400 font-mono tracking-wider">{MOCK_TOPOLOGY.core.ip}</div>
               </div>
             </div>

             {/* Connection lines handled conceptually via layout and SVG */}
             <div className="absolute top-24 left-1/2 w-px h-16 bg-gradient-to-b from-blue-500 to-slate-700 -translate-x-1/2"></div>
             <div className="absolute top-32 left-[20%] right-[20%] h-px bg-slate-700"></div>

             {/* Gateways Row */}
             <div className="flex w-full justify-between px-10 relative">
                {MOCK_TOPOLOGY.gateways.map((gw, idx) => {
                  let leftPos = "50%";
                  if (idx === 0) leftPos = "10%";
                  if (idx === 1) leftPos = "50%";
                  if (idx === 2) leftPos = "90%";

                   return (
                     <div key={gw.id} className="relative flex flex-col items-center group">
                        {/* Vertical line to horizontal bus */}
                        <div className="absolute -top-10 left-1/2 w-px h-10 bg-slate-700 -translate-x-1/2"></div>
                        <NavLink to={`/network/gateways/${gw.id}`}>
                          <div className={`w-16 h-16 rounded-xl flex items-center justify-center border-2 transition-transform group-hover:scale-110 shadow-lg ${
                            gw.status === 'optimal' 
                              ? 'bg-slate-800 border-emerald-500/50 text-emerald-400 shadow-emerald-500/10 group-hover:bg-emerald-500/10 hover:border-emerald-500' 
                              : 'bg-slate-800 border-amber-500/50 text-amber-400 shadow-amber-500/10 group-hover:bg-amber-500/10 hover:border-amber-500'
                          }`}>
                            <RouterIcon size={24} />
                          </div>
                        </NavLink>
                        <div className="mt-3 text-center">
                          <div className="font-bold text-slate-200 text-[13px]">{gw.id}</div>
                          <div className="text-[11px] text-slate-500 font-medium flex items-center justify-center gap-1 mt-0.5">
                            <LinkIcon size={10} /> {gw.endpoints} devices
                          </div>
                        </div>
                     </div>
                   );
                })}
             </div>
          </div>
        </div>

        {/* Global Network Status */}
        <div className="flex flex-col gap-6">
          <div className="bg-white rounded-[24px] border border-slate-200/60 p-6 flex flex-col shadow-sm relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-green-50 to-transparent -mr-16 -mt-16 rounded-full opacity-50 group-hover:from-green-100 transition-colors duration-500 pointer-events-none"></div>
            <div className="flex justify-between items-start z-10 relative">
              <h3 className="text-[12px] font-bold tracking-widest text-slate-500 uppercase">Network Health</h3>
              <div className="text-green-600 bg-green-50 p-2 rounded-xl">
                 <Signal size={20} className="stroke-[2]" />
               </div>
            </div>
            <div className="mt-2 text-[44px] leading-none font-bold text-slate-900 tracking-tight font-mono z-10">99.8%</div>
            <p className="text-[13px] text-slate-500 font-medium mt-2 z-10">Overall uptime across all subnets</p>
          </div>

          <div className="bg-white rounded-[24px] border border-slate-200/60 shadow-sm overflow-hidden flex-1 flex flex-col">
            <div className="p-6 border-b border-slate-100 bg-slate-50/50">
              <h3 className="text-[16px] font-bold text-slate-900 tracking-tight">Device Status Summary</h3>
            </div>
            <div className="flex-1 p-6 flex flex-col gap-5">
               {MOCK_DEVICE_STATUS.map((stat) => (
                 <div key={stat.type} className="flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[14px] font-bold text-slate-700">{stat.type}</span>
                      <span className="text-[13px] text-slate-500 font-medium">
                        <span className="text-slate-900 font-bold">{stat.online}</span> / {stat.total}
                      </span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden flex">
                      <div className="h-full bg-emerald-500" style={{ width: `${(stat.online / stat.total) * 100}%` }}></div>
                      {stat.offline > 0 && <div className="h-full bg-red-500" style={{ width: `${(stat.offline / stat.total) * 100}%` }}></div>}
                    </div>
                 </div>
               ))}
            </div>
          </div>
        </div>

      </div>

    </PageWrapper>
  );
}
