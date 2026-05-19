import React, { useEffect, useState } from 'react';
import { Download, Factory, Activity, AlertTriangle, Plus, Filter, MoreVertical, Play, Clock, CheckCircle } from 'lucide-react';
import { fetchProductionData } from '../../services/api';
import { useSocket } from '../../context/SocketContext';
import PageWrapper from '../layout/PageWrapper';

export default function Production() {
  const [data, setData] = useState<any>(null);
  const { socket } = useSocket();

  // Form State
  const [productType, setProductType] = useState('Select Product');
  const [quantity, setQuantity] = useState('');
  const [priority, setPriority] = useState('Normal');
  const [machine, setMachine] = useState('Auto-assign (Recommended)');
  const [isDispatching, setIsDispatching] = useState(false);

  useEffect(() => {
    fetchProductionData().then(setData);
  }, []);

  const handleDispatch = () => {
    if (productType === 'Select Product' || !quantity || parseInt(quantity) <= 0) {
      return;
    }

    setIsDispatching(true);

    // Simulate network delay
    setTimeout(() => {
      const newOrder = {
        id: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
        product: productType,
        qty: parseInt(quantity),
        machine: machine === 'Auto-assign (Recommended)' ? `Line ${['A', 'B', 'C'][Math.floor(Math.random() * 3)]}` : machine,
        status: 'Pending',
        progress: 0,
        percent: 0
      };

      setData((prev: any) => ({
        ...prev,
        workflows: [newOrder, ...prev.workflows],
        kpis: {
          ...prev.kpis,
          activeRuns: {
            ...prev.kpis.activeRuns,
            value: (parseInt(prev.kpis.activeRuns.value) + 1).toString()
          }
        }
      }));

      // Reset form
      setProductType('Select Product');
      setQuantity('');
      setPriority('Normal');
      setMachine('Auto-assign (Recommended)');
      setIsDispatching(false);
    }, 800);
  };

  useEffect(() => {
    if (!socket) return;

    socket.on('telemetry', (telemetry: any) => {
      setData((prev: any) => {
        if (!prev) return prev;
        return {
          ...prev,
          kpis: {
            ...prev.kpis,
            activeRuns: {
              ...prev.kpis.activeRuns,
              value: telemetry.production.activeRuns.toString(),
            },
            dailyTarget: {
              ...prev.kpis.dailyTarget,
              percent: telemetry.production.dailyPercent,
            }
          }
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
        <div className="animate-pulse text-slate-400 font-medium">Loading Production Data...</div>
      </div>
    );
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'In Progress':
        return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[12px] font-medium bg-green-50 text-green-700 border border-green-200"><span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>{status}</span>;
      case 'Quality Check':
        return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[12px] font-medium bg-blue-50 text-blue-700 border border-blue-200"><span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>{status}</span>;
      case 'Paused (Material)':
        return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[12px] font-medium bg-orange-50 text-orange-700 border border-orange-200"><span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>{status}</span>;
      case 'Pending':
        return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[12px] font-medium bg-slate-50 text-slate-600 border border-slate-200"><Clock size={12} className="text-slate-500" />{status}</span>;
      default:
        return <span>{status}</span>;
    }
  };

  return (
    <PageWrapper className="p-8 max-w-7xl mx-auto space-y-6 pb-20">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="text-[32px] leading-none font-bold tracking-tight text-slate-900 mb-2">Production & Workflow</h2>
          <p className="text-slate-500 text-[15px]">Manage active orders, schedule new runs, and monitor factory throughput.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 text-slate-700 font-medium rounded-lg hover:bg-slate-50 transition-colors bg-white shadow-sm text-[14px]">
            <Download size={16} />
            Export Shift Report
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Active Runs */}
        <div className="bg-white rounded-[20px] p-6 border border-slate-200/60 flex flex-col justify-between shadow-sm relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-full h-1 bg-blue-300 opacity-50 group-hover:opacity-100 transition-opacity"></div>
          <div className="flex justify-between items-start mb-6 z-10 relative">
            <h3 className="text-[14px] uppercase tracking-widest font-bold text-slate-500">Active Runs</h3>
            <div className="bg-slate-50 p-2.5 rounded-[12px] text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
              <Factory size={22} className="stroke-[2]" />
            </div>
          </div>
          <div className="z-10 relative">
            <div className="flex items-baseline gap-2 mb-2">
              <div className="text-[44px] leading-none font-bold text-slate-900 tracking-tighter font-mono">{data.kpis.activeRuns.value}</div>
              <div className="text-[18px] text-slate-400 font-medium font-mono pb-1">/ {data.kpis.activeRuns.total}</div>
            </div>
            <div className="flex items-center gap-1.5 mt-3 text-[13px] font-semibold text-emerald-600 bg-emerald-50 w-fit px-2.5 py-1 rounded-full">
              <Activity size={14} className="stroke-[2.5]" />
              {data.kpis.activeRuns.trend}
            </div>
          </div>
        </div>

        {/* Daily Target */}
        <div className="bg-white rounded-[20px] p-6 border border-slate-200/60 flex flex-col justify-between shadow-sm relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-full h-1 bg-blue-300 opacity-50 group-hover:opacity-100 transition-opacity"></div>
          <div className="flex justify-between items-start mb-4 z-10 relative">
            <h3 className="text-[14px] uppercase tracking-widest font-bold text-slate-500">Daily Target</h3>
            <div className="bg-slate-50 p-2.5 rounded-[12px] text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
              <Activity size={22} className="stroke-[2]" />
            </div>
          </div>
          <div className="z-10 relative">
             <div className="flex items-end justify-between mb-3 border-b border-slate-100 pb-3">
                <div className="flex items-baseline gap-1.5">
                   <div className="text-[36px] leading-none font-bold tracking-tighter text-slate-900 font-mono">{data.kpis.dailyTarget.value}</div>
                   <div className="text-[13px] text-slate-400 font-bold uppercase tracking-widest font-mono">{data.kpis.dailyTarget.unit}</div>
                </div>
                <div className="text-[18px] pb-1 font-bold text-blue-600 font-mono">{data.kpis.dailyTarget.percent}%</div>
             </div>
             <div className="w-full bg-slate-100 rounded-full h-[6px] mb-3 overflow-hidden">
                <div className="bg-blue-600 h-[6px] rounded-full transition-all duration-500" style={{ width: `${data.kpis.dailyTarget.percent}%` }}></div>
             </div>
             <div className="text-[13px] text-slate-500 font-medium tracking-wide">{data.kpis.dailyTarget.remaining}</div>
          </div>
        </div>

        {/* Workflow Alerts */}
        <div className="bg-white rounded-[20px] p-6 border border-slate-200/60 flex flex-col shadow-sm relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-full h-1 bg-red-400 opacity-50 group-hover:opacity-100 transition-opacity"></div>
          <div className="flex justify-between items-start mb-4 z-10 relative">
            <h3 className="text-[14px] uppercase tracking-widest font-bold text-slate-500">Workflow Alerts</h3>
            <div className="bg-slate-50 p-2.5 rounded-[12px] text-red-500 group-hover:bg-red-500 group-hover:text-white transition-colors">
              <AlertTriangle size={22} className="stroke-[2]" />
            </div>
          </div>
          <div className="mb-3 border-b border-slate-100 pb-3 z-10 relative">
             <div className="flex items-baseline gap-2">
               <div className="text-[36px] leading-none font-bold text-red-500 tracking-tighter mb-2 font-mono">{data.kpis.workflowAlerts.count}</div>
               <div className="text-[14px] text-slate-600 font-semibold mb-1">Requires attention</div>
             </div>
          </div>
          <div className="flex-1 space-y-3 z-10 relative mt-1">
             {data.kpis.workflowAlerts.alerts.map((alert: string, index: number) => (
                <div key={index} className="flex gap-2 items-start">
                  <div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-[6px] shrink-0"></div>
                  <p className="text-[12px] font-semibold tracking-wide text-slate-600 leading-snug">{alert}</p>
                </div>
             ))}
          </div>
        </div>

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
         
         {/* Schedule Order Sidebar */}
         <div className="bg-white rounded-[20px] p-7 border border-slate-200/60 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-slate-200/50"></div>
            <div className="flex items-center gap-2 mb-2 text-blue-600">
               <Plus size={20} className="stroke-[2.5]" />
               <h3 className="font-bold text-[18px] text-slate-900 tracking-tight">Schedule Order</h3>
            </div>
            <p className="text-[14px] text-slate-500 mb-6">Enter details to dispatch a new production workflow.</p>

            <div className="space-y-5">
               <div>
                  <label className="block text-[11px] font-bold tracking-widest text-slate-500 mb-2 uppercase">Product Type</label>
                  <select 
                    value={productType}
                    onChange={(e) => setProductType(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-[14px] text-slate-700 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all shadow-sm cursor-pointer appearance-none"
                  >
                     <option>Select Product</option>
                     <option>Industrial Motor X-100</option>
                     <option>Circuit Board Assembly B</option>
                  </select>
               </div>
               <div>
                  <label className="block text-[11px] font-bold tracking-widest text-slate-500 mb-2 uppercase">Quantity (Units)</label>
                  <input 
                    type="number" 
                    placeholder="0" 
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-[14px] text-slate-700 font-mono focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all shadow-sm" 
                  />
               </div>
               <div>
                  <label className="block text-[11px] font-bold tracking-widest text-slate-500 mb-2 uppercase">Priority Level</label>
                  <div className="flex bg-slate-100/50 p-1 rounded-xl border border-slate-200/60">
                     {['Low', 'Normal', 'High'].map((p) => (
                       <button 
                         key={p}
                         onClick={() => setPriority(p)}
                         className={`flex-1 py-2 text-[13px] font-semibold tracking-wide rounded-lg transition-all ${
                           priority === p 
                            ? 'text-blue-700 bg-white shadow-sm border border-blue-100' 
                            : 'text-slate-500 hover:text-slate-900'
                         }`}
                       >
                         {p}
                       </button>
                     ))}
                  </div>
               </div>
               <div>
                  <label className="block text-[11px] font-bold tracking-widest text-slate-500 mb-2 uppercase">Target Machine / Line</label>
                  <select 
                    value={machine}
                    onChange={(e) => setMachine(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-[14px] text-slate-700 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all shadow-sm cursor-pointer appearance-none"
                  >
                     <option>Auto-assign (Recommended)</option>
                     <option>Line A</option>
                     <option>Line B</option>
                     <option>Line C</option>
                  </select>
               </div>
               <button 
                 onClick={handleDispatch}
                 disabled={isDispatching}
                 className={`w-full mt-4 flex items-center justify-center gap-2 py-3 bg-blue-600 text-white rounded-xl font-bold tracking-wide hover:bg-blue-700 transition-all shadow-md active:scale-[0.98] text-[14px] ${isDispatching ? 'opacity-50 cursor-not-allowed' : ''}`}
               >
                 {isDispatching ? (
                   <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                 ) : (
                   <><Play size={16} className="fill-white" /> Dispatch to Floor</>
                 )}
               </button>
            </div>
         </div>

         {/* Active Workflows Table */}
         <div className="lg:col-span-2 bg-white rounded-[20px] p-2 border border-slate-200/60 shadow-sm relative overflow-hidden flex flex-col">
            <div className="absolute top-0 left-0 w-full h-1 bg-slate-200/50"></div>
            <div className="p-5 border-b border-slate-100 flex items-center justify-between z-10 relative">
               <div>
                 <h3 className="font-bold text-[18px] text-slate-900 tracking-tight">Active Workflows</h3>
                 <p className="text-[13px] text-slate-500 mt-1">Real-time status of current production orders.</p>
               </div>
               <div className="flex items-center gap-2 text-slate-500">
                 <button className="p-2.5 hover:bg-slate-50 hover:text-blue-600 rounded-xl transition-colors">
                    <Filter size={18} />
                 </button>
                 <button className="p-2.5 hover:bg-slate-50 hover:text-blue-600 rounded-xl transition-colors">
                    <MoreVertical size={18} />
                 </button>
               </div>
            </div>
            
            <div className="w-full overflow-x-auto p-1 z-10 relative">
               <table className="w-full text-left border-collapse min-w-[700px]">
                  <thead>
                     <tr className="bg-slate-50/50">
                        <th className="px-5 py-4 w-[100px] text-[11px] font-bold tracking-widest text-slate-500 uppercase rounded-tl-lg">Order ID</th>
                        <th className="px-5 py-4 w-[220px] text-[11px] font-bold tracking-widest text-slate-500 uppercase">Product / Spec</th>
                        <th className="px-5 py-4 text-[11px] font-bold tracking-widest text-slate-500 uppercase">Machine</th>
                        <th className="px-5 py-4 text-center text-[11px] font-bold tracking-widest text-slate-500 uppercase">Status</th>
                        <th className="px-5 py-4 w-[180px] text-[11px] font-bold tracking-widest text-slate-500 uppercase rounded-tr-lg">Progress</th>
                     </tr>
                  </thead>
                  <tbody>
                     {data.workflows.map((row: any, i: number) => (
                        <tr key={row.id} className={`group transition-colors hover:bg-blue-50/30 ${i !== data.workflows.length -1 ? "border-b border-slate-100/60" : ""}`}>
                           <td className="px-5 py-4">
                             <span className="font-bold font-mono tracking-tight text-blue-600 text-[14px] hover:underline cursor-pointer">{row.id}</span>
                           </td>
                           <td className="px-5 py-4">
                             <div className="text-[14px] font-semibold text-slate-900 leading-snug">{row.product}</div>
                             <div className="text-[13px] text-slate-500 mt-0.5 font-medium font-mono">Qty: {row.qty}</div>
                           </td>
                           <td className="px-5 py-4">
                             <span className="text-[14px] text-slate-700 italic font-medium">{row.machine}</span>
                           </td>
                           <td className="px-5 py-4 text-center">
                             {getStatusBadge(row.status)}
                           </td>
                           <td className="px-5 py-4">
                             <div className="flex justify-between items-center text-[12px] font-bold text-slate-700 mb-2">
                               <span className="font-mono">{row.progress}/{row.qty}</span>
                               <span className={`font-mono ${row.status === 'Paused (Material)' ? 'text-orange-500' : ''}`}>{row.percent}%</span>
                             </div>
                             <div className="w-full bg-slate-100 rounded-full h-[6px] overflow-hidden">
                                <div className={`h-[6px] rounded-full transition-all duration-500 ${row.status === 'Paused (Material)' ? 'bg-orange-500' : (row.status === 'Quality Check' ? 'bg-blue-500' : 'bg-blue-600')}`} style={{ width: `${row.percent}%` }}></div>
                             </div>
                           </td>
                        </tr>
                     ))}
                  </tbody>
               </table>
            </div>

            <div className="mt-auto px-6 py-4 flex items-center justify-between text-sm border-t border-slate-100 z-10 relative">
               <div className="text-slate-500 font-medium tracking-wide text-[13px]">
                  Showing 1 to 4 of 12 orders
               </div>
               <div className="flex items-center gap-2">
                  <button className="px-3.5 py-1.5 text-slate-400 hover:text-slate-900 font-bold tracking-wide transition-colors text-[13px] bg-slate-50 hover:bg-slate-100 rounded-lg">Prev</button>
                  <button className="px-3.5 py-1.5 text-slate-600 hover:text-slate-900 font-bold tracking-wide transition-colors text-[13px] bg-slate-50 hover:bg-slate-100 rounded-lg border border-slate-200/60 shadow-sm">Next</button>
               </div>
            </div>
         </div>

      </div>
    </PageWrapper>
  );
}
