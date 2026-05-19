import React, { useEffect, useState } from 'react';
import { Filter, Plus, PenTool, CheckCircle2, Wrench, AlertCircle, MoreVertical, AlertTriangle, Activity } from 'lucide-react';
import { fetchMachinesData } from '../../services/api';
import { useNavigate } from 'react-router-dom';

import PageWrapper from '../layout/PageWrapper';
import { useSocket } from '../../context/SocketContext';

const parseUptime = (uptimeStr: string) => {
  if (!uptimeStr || uptimeStr === 'Offline' || uptimeStr === '--') return {d:0, h:0, m:0, s:0};
  const parts = uptimeStr.split(' ');
  let d=0, h=0, m=0, s=0;
  parts.forEach(p => {
    if (p.endsWith('d')) d = parseInt(p.replace('d','')) || 0;
    if (p.endsWith('h')) h = parseInt(p.replace('h','')) || 0;
    if (p.endsWith('m')) m = parseInt(p.replace('m','')) || 0;
    if (p.endsWith('s')) s = parseInt(p.replace('s','')) || 0;
  });
  return {d,h,m,s};
};

const formatUptime = (d:number, h:number, m:number, s:number) => {
  if (d === 0 && h === 0 && m === 0 && s === 0) return '0d 0h 0m 0s';
  const parts = [];
  if (d > 0) parts.push(`${d}d`);
  if (h > 0 || d > 0) parts.push(`${h}h`);
  if (m > 0 || h > 0 || d > 0) parts.push(`${m}m`);
  parts.push(`${s}s`);
  return parts.join(' ');
};

const incrementUptime = (uptimeStr: string, secondsToAdd: number) => {
  if (uptimeStr === 'Offline' || uptimeStr === '--') return uptimeStr;
  let {d, h, m, s} = parseUptime(uptimeStr);
  s += secondsToAdd;
  if (s >= 60) {
    m += Math.floor(s / 60);
    s = s % 60;
  }
  if (m >= 60) {
    h += Math.floor(m / 60);
    m = m % 60;
  }
  if (h >= 24) {
    d += Math.floor(h / 24);
    h = h % 24;
  }
  return formatUptime(d, h, m, s);
};

export default function Machines() {
  const [data, setData] = useState<any>(null);
  const [activeErrorId, setActiveErrorId] = useState<string | null>(null);
  const [filter, setFilter] = useState<'All' | 'Running' | 'Error' | 'Maintenance'>('All');
  const [isProvisioning, setIsProvisioning] = useState(false);
  const navigate = useNavigate();
  
  const { socket } = useSocket();

  const handleProvision = () => {
    if (isProvisioning) return;
    setIsProvisioning(true);

    setTimeout(() => {
      const newMachineId = `MCH-${Math.floor(100 + Math.random() * 900)}`;
      const newMachine = {
        id: newMachineId,
        type: 'General Assembly Bot',
        model: 'Series G-200',
        status: 'Maintenance',
        error: false,
        errorDetails: '',
        temp: '22.0',
        vibration: '0.01',
        uptime: '0d 0h 0m 0s'
      };

      setData((prev: any) => {
        if (!prev) return prev;
        const updatedMachines = [newMachine, ...prev.machines];
        return {
          ...prev,
          machines: updatedMachines,
          kpis: {
             ...prev.kpis,
             totalMachines: {
                ...prev.kpis.totalMachines,
                value: (parseInt(prev.kpis.totalMachines.value) + 1).toString()
             },
             maintenance: {
               ...prev.kpis.maintenance,
               value: (parseInt(prev.kpis.maintenance.value) + 1).toString()
             }
          }
        };
      });

      setIsProvisioning(false);
    }, 1200);
  };

  useEffect(() => {
    fetchMachinesData().then(setData);
  }, []);

  useEffect(() => {
    if (!socket) return;
    
    socket.on('telemetry', (telemetry: any) => {
      setData((prevData: any) => {
        if (!prevData || !prevData.machines) return prevData;
        
        const updatedMachines = prevData.machines.map((machine: any) => {
          // If telemetry has specific stats for this machine, use them
          const stats = telemetry.machines?.stats?.find((s: any) => s.id === machine.id);
          
          if (stats) {
            return {
              ...machine,
              temp: stats.temp,
              vibration: stats.vib,
              uptime: machine.status === 'Running' || machine.status === 'Warning' ? incrementUptime(machine.uptime, 5) : machine.uptime
            };
          }

          if (machine.id === 'PRESS-HYD-04' || machine.status === 'Maintenance') {
            return machine;
          }

          let newStatus = machine.status;
          let newTemp = parseFloat(machine.temp) || 40;
          let newVib = parseFloat(machine.vibration) || 1.0;
          let newUptime = machine.uptime;
          let newError = machine.error;

          if (Math.random() < 0.05) {
            const r = Math.random();
            if (r < 0.8) {
              newStatus = 'Running';
              newError = false;
            } else if (r < 0.95) {
              newStatus = 'Warning';
              newError = true;
            } else {
              newStatus = 'Spindle Fault';
              newError = true;
            }
          }

          if (newStatus === 'Running' || newStatus === 'Warning') {
             newTemp = newTemp + (Math.random() * 2 - 1);
             newVib = newVib + (Math.random() * 0.4 - 0.2);
             
             newTemp = Math.max(20, Math.min(newTemp, 90));
             newVib = Math.max(0.1, Math.min(newVib, 10));
             
             newUptime = incrementUptime(newUptime, 5);
          } else if (newStatus === 'Spindle Fault' || newStatus === 'Error') {
             newUptime = '0d 0h 0m 0s';
          }

          return {
            ...machine,
            status: newStatus,
            error: newError,
            errorDetails: newError && !machine.errorDetails ? 'Random anomaly detected during operation.' : machine.errorDetails,
            temp: newTemp.toFixed(1),
            vibration: newVib.toFixed(2),
            uptime: newUptime
          }
        });

        const runningCount = updatedMachines.filter((m: any) => m.status === 'Running').length;
        const maintCount = updatedMachines.filter((m: any) => m.status === 'Maintenance').length;
        const errorCount = updatedMachines.filter((m: any) => m.error).length;

        return {
          ...prevData,
          kpis: {
             ...prevData.kpis,
             healthy: { ...prevData.kpis.healthy, value: runningCount.toString() },
             maintenance: { ...prevData.kpis.maintenance, value: maintCount.toString() },
             critical: { ...prevData.kpis.critical, value: errorCount.toString() }
          },
          machines: updatedMachines
        };
      });
    });

    return () => {
      socket.off('telemetry');
    };
  }, [socket]);

  // Close tooltip when clicking elsewhere
  useEffect(() => {
    const handleClickOutside = () => setActiveErrorId(null);
    window.addEventListener('click', handleClickOutside);
    return () => window.removeEventListener('click', handleClickOutside);
  }, []);

  if (!data) {
    return (
      <div className="p-8 flex justify-center items-center h-full">
        <div className="animate-pulse text-slate-400 font-medium">Loading Machine Data...</div>
      </div>
    );
  }

  const getStatusBadge = (status: string, hasError?: boolean, machineId?: string, errorDetails?: string) => {
    const handleIconClick = (e: React.MouseEvent) => {
      e.stopPropagation();
      setActiveErrorId(activeErrorId === machineId ? null : (machineId || null));
    };

    const badge = (() => {
      switch (status) {
        case 'Running':
          return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[13px] font-medium border border-green-200 bg-green-50 text-green-700 transition-all"><span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>{status}</span>;
        case 'Spindle Fault':
          return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[13px] font-medium border border-red-200 bg-red-50 text-red-700 shadow-sm shadow-red-100"><span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></span>{status}</span>;
        case 'Maintenance':
          return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[13px] font-medium border border-amber-200 bg-amber-50 text-amber-700"><span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>{status}</span>;
        default:
          return <span>{status}</span>;
      }
    })();

    return (
      <div className="flex items-center gap-2">
        {badge}
        {hasError && (
          <div className="relative">
            <button 
              onClick={handleIconClick}
              className="p-1 rounded-full hover:bg-red-100 text-red-500 transition-colors animate-bounce-slow"
            >
              <AlertTriangle size={16} />
            </button>
            
            {activeErrorId === machineId && (
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 z-[100] w-64 p-4 bg-slate-900 text-white text-[12px] rounded-xl shadow-2xl animate-in fade-in zoom-in duration-200">
                <div className="font-bold flex items-center gap-1.5 mb-2 text-red-400">
                  <AlertCircle size={14} />
                  CRITICAL SYSTEM FAULT
                </div>
                <div className="text-slate-300 leading-relaxed">
                  {errorDetails || "Machine reporting critical hardware failure. Emergency shutdown protocol may be required."}
                </div>
                <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-1.5 border-[8px] border-transparent border-t-slate-900"></div>
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <PageWrapper className="p-8 max-w-7xl mx-auto space-y-6 pb-20">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="text-[32px] leading-none font-bold tracking-tight text-slate-900">Machine Fleet Status</h2>
          <p className="text-slate-500 mt-2 text-[15px]">Real-time monitoring and control of Unit 04 industrial assets.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 text-blue-600 font-medium rounded-lg hover:bg-slate-50 transition-colors bg-white shadow-sm text-[14px]">
            <Filter size={16} />
            Filter View
          </button>
          <button 
            onClick={handleProvision}
            disabled={isProvisioning}
            className={`flex items-center gap-2 px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors shadow-sm text-[14px] ${isProvisioning ? 'opacity-50 cursor-not-allowed' : 'hover:scale-[1.02] active:scale-[0.98] cursor-pointer'}`}
          >
            {isProvisioning ? (
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
            ) : (
              <Plus size={16} />
            )}
            {isProvisioning ? 'Provisioning...' : 'Provision Machine'}
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Card 1 */}
        <div className="bg-white rounded-[20px] p-6 border border-slate-200/60 flex flex-col justify-between h-[150px] shadow-sm relative overflow-hidden group">
          <div className="flex justify-between items-start z-10 relative">
            <h3 className="text-[12px] uppercase tracking-widest font-bold text-slate-500">Total Machines</h3>
            <div className="text-blue-600 bg-slate-50 p-2 rounded-xl group-hover:bg-blue-600 group-hover:text-white transition-colors">
              <PenTool size={20} className="stroke-[2]" />
            </div>
          </div>
          <div className="z-10 relative">
            <div className="text-[40px] leading-none font-bold text-slate-900 tracking-tighter font-mono">{data.kpis.totalMachines.value}</div>
            <div className={`mt-2 text-[13px] font-semibold tracking-wide text-green-600`}>
              {data.kpis.totalMachines.trend}
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div className="bg-white rounded-[20px] p-6 border border-slate-200/60 flex flex-col justify-between h-[150px] shadow-sm relative overflow-hidden group">
          <div className="flex justify-between items-start z-10 relative">
            <h3 className="text-[12px] uppercase tracking-widest font-bold text-slate-500">Healthy & Running</h3>
            <div className="text-green-500 bg-green-50 p-2 rounded-xl group-hover:bg-green-500 group-hover:text-white transition-colors">
              <CheckCircle2 size={20} className="stroke-[2]" />
            </div>
          </div>
          <div className="z-10 relative">
            <div className="text-[40px] leading-none font-bold text-green-500 tracking-tighter font-mono">{data.kpis.healthy.value}</div>
            <div className="mt-2 text-[13px] font-medium text-slate-500 tracking-wide">
              {data.kpis.healthy.subtext}
            </div>
          </div>
        </div>

        {/* Card 3 */}
        <div 
          onClick={() => navigate('/maintenance')}
          className="bg-white rounded-[20px] p-6 border border-slate-200/60 flex flex-col justify-between h-[150px] shadow-sm relative overflow-hidden group cursor-pointer hover:border-amber-200 transition-colors"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-amber-50 to-transparent -mr-16 -mt-16 rounded-full opacity-50 group-hover:from-amber-100 transition-colors duration-500 pointer-events-none"></div>
          <div className="flex justify-between items-start z-10 relative">
            <h3 className="text-[12px] uppercase tracking-widest font-bold text-slate-500">Maintenance Required</h3>
            <div className="text-amber-500 bg-amber-50 p-2 rounded-xl group-hover:bg-amber-500 group-hover:text-white transition-colors">
              <Wrench size={20} className="stroke-[2]" />
            </div>
          </div>
          <div className="z-10 relative">
            <div className="text-[40px] leading-none font-bold text-amber-500 tracking-tighter font-mono">{data.kpis.maintenance.value}</div>
            <div className="mt-2 text-[13px] font-medium text-slate-500 tracking-wide">
              {data.kpis.maintenance.subtext}
            </div>
          </div>
        </div>

        {/* Card 4 */}
        <div className="bg-white rounded-[20px] p-6 border border-slate-200/60 flex flex-col justify-between h-[150px] shadow-sm relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-full h-1 bg-red-400 opacity-50 group-hover:opacity-100 transition-opacity"></div>
          <div className="flex justify-between items-start z-10 relative">
            <h3 className="text-[12px] uppercase tracking-widest font-bold text-slate-500">Critical Errors</h3>
            <div className="text-red-500 bg-red-50 p-2 rounded-xl group-hover:bg-red-500 group-hover:text-white transition-colors">
              <AlertCircle size={20} className="stroke-[2]" />
            </div>
          </div>
          <div className="z-10 relative">
            <div className="text-[40px] leading-none font-bold text-red-500 tracking-tighter font-mono">{data.kpis.critical.value}</div>
            <div className="mt-2 text-[13px] font-semibold text-red-600 tracking-wide">
              {data.kpis.critical.subtext}
            </div>
          </div>
        </div>

      </div>
  
      {/* Live Sensor Feeds */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-[24px] p-6 border border-slate-200/60 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <Activity className="text-blue-500" size={20} />
              <h3 className="font-bold text-[18px] text-slate-900 tracking-tight">Live Thermal Monitoring</h3>
            </div>
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
              </span>
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Real-time Feed</span>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {data.machines.slice(0, 4).map((m: any) => (
              <div key={m.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col gap-1 hover:bg-red-50 transition-colors group">
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-tight group-hover:text-red-400">{m.id}</div>
                <div className="flex items-baseline gap-1">
                  <div className="text-[20px] font-bold text-slate-900 group-hover:text-red-600 transition-colors font-mono">{m.temp}</div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">°C</div>
                </div>
                <div className="w-full bg-slate-200 h-1 rounded-full mt-1 overflow-hidden">
                   <div 
                     className={`h-full transition-all duration-500 ${parseFloat(m.temp) > 70 ? 'bg-red-500' : 'bg-blue-500'}`} 
                     style={{ width: `${Math.min(100, (parseFloat(m.temp) / 100) * 100)}%` }}
                   ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-[24px] p-6 border border-slate-200/60 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <Activity className="text-amber-500" size={20} />
              <h3 className="font-bold text-[18px] text-slate-900 tracking-tight">Vibration Analysis</h3>
            </div>
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
              </span>
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Live Sync</span>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {data.machines.slice(0, 4).map((m: any) => (
              <div key={m.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col gap-1 hover:bg-amber-50 transition-colors group">
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-tight group-hover:text-amber-400">{m.id}</div>
                <div className="flex items-baseline gap-1">
                  <div className="text-[20px] font-bold text-slate-900 group-hover:text-amber-600 transition-colors font-mono">{m.vibration}</div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">mm/s</div>
                </div>
                <div className="w-full bg-slate-200 h-1 rounded-full mt-1 overflow-hidden">
                   <div 
                     className={`h-full transition-all duration-500 ${parseFloat(m.vibration) > 5 ? 'bg-amber-500' : 'bg-emerald-500'}`} 
                     style={{ width: `${Math.min(100, (parseFloat(m.vibration) / 10) * 100)}%` }}
                   ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Directory Table */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: 'All', label: 'All Assets', color: 'blue', icon: Activity },
              { id: 'Running', label: 'Running', color: 'green', icon: CheckCircle2 },
              { id: 'Error', label: 'Critical Errors', color: 'red', icon: AlertCircle },
              { id: 'Maintenance', label: 'Maintenance', color: 'amber', icon: Wrench }
            ].map((f) => {
              const Icon = f.icon;
              const isActive = filter === f.id;
              const count = f.id === 'All' 
                ? data.machines.length 
                : f.id === 'Running' 
                  ? data.machines.filter((m: any) => m.status === 'Running').length
                  : f.id === 'Error'
                    ? data.machines.filter((m: any) => m.error).length
                    : data.machines.filter((m: any) => m.status === 'Maintenance').length;

              return (
                <button
                  key={f.id}
                  onClick={() => setFilter(f.id as any)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-[13px] font-bold transition-all border shadow-sm ${
                    isActive 
                      ? `bg-slate-900 border-slate-900 text-white shadow-lg shadow-slate-900/10` 
                      : `bg-white border-slate-200 text-slate-500 hover:border-slate-300 hover:bg-slate-50`
                  }`}
                >
                  <Icon size={16} className={isActive ? 'text-white' : `text-slate-400`} />
                  {f.label}
                  <span className={`ml-1 px-1.5 py-0.5 rounded-lg text-[10px] ${
                    isActive ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'
                  }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="bg-white rounded-[24px] p-2 border border-slate-200/60 shadow-sm relative overflow-hidden flex flex-col">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between z-10 relative">
            <h3 className="font-bold text-[18px] text-slate-900 tracking-tight">Active Fleet Directory</h3>
            <div className="flex items-center gap-2 text-[12px] font-medium text-slate-400 bg-slate-50 px-3 py-1.5 rounded-lg">
               <Filter size={14} />
               <span>Sorting by Status</span>
            </div>
          </div>
          <div className="w-full overflow-x-auto p-1 z-10 relative">
          <table className="w-full text-left border-collapse min-w-[900px]">
            <thead>
              <tr className="bg-slate-50/50">
                <th className="px-6 py-4 text-[11px] font-bold tracking-widest text-slate-500 uppercase rounded-tl-lg">Machine ID</th>
                <th className="px-6 py-4 text-[11px] font-bold tracking-widest text-slate-500 uppercase">Type / Model</th>
                <th className="px-6 py-4 text-[11px] font-bold tracking-widest text-slate-500 uppercase">Status</th>
                <th className="px-6 py-4 text-[11px] font-bold tracking-widest text-slate-500 uppercase">Temp (°C)</th>
                <th className="px-6 py-4 text-[11px] font-bold tracking-widest text-slate-500 uppercase">Vibration (mm/s)</th>
                <th className="px-6 py-4 text-[11px] font-bold tracking-widest text-slate-500 uppercase">Uptime</th>
                <th className="px-6 py-4 text-[11px] font-bold tracking-widest text-slate-500 uppercase text-right rounded-tr-lg">Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.machines
                .filter((machine: any) => {
                  if (filter === 'All') return true;
                  if (filter === 'Running') return machine.status === 'Running';
                  if (filter === 'Error') return machine.error;
                  if (filter === 'Maintenance') return machine.status === 'Maintenance';
                  return true;
                })
                .map((machine: any, index: number, filteredArray: any[]) => (
                <tr 
                  key={machine.id} 
                  className={`group relative transition-colors ${
                    index !== filteredArray.length - 1 ? "border-b border-slate-100/60" : ""
                  } ${
                    machine.error 
                      ? "bg-red-50/30 hover:bg-red-50" 
                      : "hover:bg-blue-50/30"
                  }`}
                >
                  <td className="px-6 py-5">
                    <span 
                      onClick={() => navigate(`/machines/${machine.id}`)}
                      className="font-bold text-blue-600 text-[14px] font-mono tracking-tight cursor-pointer hover:underline"
                    >
                      {machine.id}
                    </span>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex flex-col">
                      <span className="text-slate-900 font-semibold text-[14px] leading-snug">{machine.type}</span>
                      <span className="text-slate-500 font-medium text-[13px]">{machine.model}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    {getStatusBadge(machine.status, machine.error, machine.id, machine.errorDetails)}
                  </td>
                  <td className="px-6 py-5">
                    <span className={`text-[14px] font-mono tracking-wide flex items-center gap-1.5 ${machine.error ? 'text-red-600 font-bold' : 'text-slate-700 font-medium'}`}>
                      {machine.temp}
                      {machine.error && <AlertTriangle size={14} className="stroke-[2.5]" />}
                    </span>
                  </td>
                  <td className="px-6 py-5">
                    <span className={`text-[14px] font-mono tracking-wide flex items-center gap-1.5 ${machine.error ? 'text-red-600 font-bold' : 'text-slate-700 font-medium'}`}>
                      {machine.vibration}
                      {machine.error && <AlertTriangle size={14} className="stroke-[2.5]" />}
                    </span>
                  </td>
                  <td className="px-6 py-5">
                    <span className="text-slate-600 font-mono font-medium text-[14px]">{machine.uptime}</span>
                  </td>
                  <td className="px-6 py-5 text-right">
                    <button className="p-1.5 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-100/50 transition-colors inline-flex justify-center items-center">
                      <MoreVertical size={18} className="stroke-[2.5]" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {/* Pagination */}
        <div className="px-6 py-4 flex items-center justify-between text-sm border-t border-slate-100 z-10 relative">
          <div className="text-slate-500 font-medium tracking-wide text-[13px]">
            Showing {data.machines.filter((m: any) => {
                  if (filter === 'All') return true;
                  if (filter === 'Running') return m.status === 'Running';
                  if (filter === 'Error') return m.error;
                  if (filter === 'Maintenance') return m.status === 'Maintenance';
                  return true;
                }).length} machines
          </div>
          <div className="flex items-center gap-2">
             <button className="px-3.5 py-1.5 text-slate-400 hover:text-slate-900 font-bold tracking-wide transition-colors text-[13px] bg-slate-50 hover:bg-slate-100 rounded-lg">
                &lt; Prev
             </button>
             <button className="px-3.5 py-1.5 text-slate-600 hover:text-slate-900 font-bold tracking-wide transition-colors text-[13px] bg-slate-50 hover:bg-slate-100 rounded-lg border border-slate-200/60 shadow-sm">
                Next &gt;
             </button>
          </div>
        </div>
      </div>
    </div>

    </PageWrapper>
  );
}
