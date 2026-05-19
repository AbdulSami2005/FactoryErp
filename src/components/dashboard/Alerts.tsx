import React, { useEffect, useState } from 'react';
import { Bell, AlertTriangle, AlertCircle, Info, Filter, Check, Search } from 'lucide-react';
import { BarChart, Bar, ResponsiveContainer, CartesianGrid, XAxis, Tooltip } from 'recharts';
import { fetchAlertsData } from '../../services/api';

import PageWrapper from '../layout/PageWrapper';

export default function Alerts() {
  const [data, setData] = useState<any>(null);
  const [activeTab, setActiveTab] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [resolvedIds, setResolvedIds] = useState<number[]>([]);

  useEffect(() => {
    fetchAlertsData().then(setData);
  }, []);

  if (!data) {
    return (
      <div className="p-8 flex justify-center items-center h-full">
        <div className="animate-pulse text-slate-400 font-medium">Loading Alerts...</div>
      </div>
    );
  }

  const handleResolveAll = () => {
    const allIds = data.alerts.map((a: any) => a.id);
    setResolvedIds(allIds);
  };

  const handleAction = (id: number) => {
    setResolvedIds([...resolvedIds, id]);
  };

  // Filter out resolved alerts
  const activeAlerts = data.alerts.filter((a: any) => !resolvedIds.includes(a.id));

  const filteredAlerts = activeAlerts.filter((alert: any) => {
    const matchesTab = activeTab === 'All' || alert.type === activeTab.toLowerCase();
    const matchesSearch = alert.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          alert.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const remainingKpis = {
    total: activeAlerts.length,
    critical: activeAlerts.filter((a: any) => a.type === 'critical').length,
    warnings: activeAlerts.filter((a: any) => a.type === 'warning').length,
    info: activeAlerts.filter((a: any) => a.type === 'info').length
  };

  return (
    <PageWrapper className="p-8 max-w-7xl mx-auto space-y-6 pb-20">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="text-[32px] leading-none font-bold tracking-tight text-slate-900">Alerts & Notifications</h2>
          <p className="text-slate-500 mt-2 text-[15px]">Manage and resolve system-wide operational alerts.</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={handleResolveAll}
            disabled={activeAlerts.length === 0}
            className={`flex items-center gap-2 px-4 py-2 font-medium rounded-xl transition-all shadow-sm text-[14px] ${activeAlerts.length === 0 ? 'bg-slate-100 text-slate-400 cursor-not-allowed' : 'bg-blue-600 text-white hover:bg-blue-700 hover:scale-[1.02] active:scale-[0.98] shadow-blue-600/20 cursor-pointer'}`}
          >
            <Check size={16} />
            Mark All as Resolved
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Total Active */}
        <div className="bg-white rounded-[24px] p-6 border border-slate-200/60 flex flex-col justify-between h-[140px] shadow-sm relative overflow-hidden group hover:border-slate-300 transition-colors">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-slate-100 to-transparent -mr-16 -mt-16 rounded-full opacity-50 group-hover:from-slate-200 transition-colors duration-500 pointer-events-none"></div>
          <div className="flex justify-between items-start relative z-10">
            <h3 className="text-[12px] font-bold tracking-widest text-slate-500 uppercase">Total Active</h3>
            <div className="text-slate-500 group-hover:scale-110 transition-transform">
              <Bell size={22} className="stroke-[1.5]" />
            </div>
          </div>
          <div className="text-[44px] leading-none font-bold text-slate-900 tracking-tight font-mono relative z-10">{remainingKpis.total}</div>
        </div>

        {/* Critical Errors */}
        <div className="bg-white rounded-[24px] p-6 border border-slate-200/60 border-t-4 border-t-red-500 flex flex-col justify-between h-[140px] shadow-sm relative overflow-hidden group hover:border-red-200 transition-colors">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-red-50 to-transparent -mr-16 -mt-16 rounded-full opacity-50 group-hover:from-red-100 transition-colors duration-500 pointer-events-none"></div>
          <div className="flex justify-between items-start relative z-10">
            <h3 className="text-[12px] font-bold tracking-widest text-red-500 uppercase">Critical Errors</h3>
            <div className="text-red-500 bg-red-50 p-2 rounded-xl group-hover:scale-110 transition-transform">
              <AlertCircle size={20} className="stroke-[2]" />
            </div>
          </div>
          <div className="text-[44px] leading-none font-bold text-red-500 tracking-tight font-mono relative z-10">{remainingKpis.critical}</div>
        </div>

        {/* Warnings */}
        <div className="bg-white rounded-[24px] p-6 border border-slate-200/60 border-t-4 border-t-amber-400 flex flex-col justify-between h-[140px] shadow-sm relative overflow-hidden group hover:border-amber-200 transition-colors">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-amber-50 to-transparent -mr-16 -mt-16 rounded-full opacity-50 group-hover:from-amber-100 transition-colors duration-500 pointer-events-none"></div>
          <div className="flex justify-between items-start relative z-10">
            <h3 className="text-[12px] font-bold tracking-widest text-amber-500 uppercase">Warnings</h3>
            <div className="text-amber-500 bg-amber-50 p-2 rounded-xl group-hover:scale-110 transition-transform">
              <AlertTriangle size={20} className="stroke-[2]" />
            </div>
          </div>
          <div className="text-[44px] leading-none font-bold text-amber-500 tracking-tight font-mono relative z-10">{remainingKpis.warnings}</div>
        </div>

        {/* System Info */}
        <div className="bg-white rounded-[24px] p-6 border border-slate-200/60 border-t-4 border-t-blue-500 flex flex-col justify-between h-[140px] shadow-sm relative overflow-hidden group hover:border-blue-200 transition-colors">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-blue-50 to-transparent -mr-16 -mt-16 rounded-full opacity-50 group-hover:from-blue-100 transition-colors duration-500 pointer-events-none"></div>
          <div className="flex justify-between items-start relative z-10">
            <h3 className="text-[12px] font-bold tracking-widest text-blue-500 uppercase">System Info</h3>
            <div className="text-blue-500 bg-blue-50 p-2 rounded-xl group-hover:scale-110 transition-transform">
              <Info size={20} className="stroke-[2]" />
            </div>
          </div>
          <div className="text-[44px] leading-none font-bold text-blue-500 tracking-tight font-mono relative z-10">{remainingKpis.info}</div>
        </div>

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Alerts List */}
        <div className="lg:col-span-2 space-y-4">
          
          {/* Tabs Filter */}
          <div className="bg-white rounded-2xl border border-slate-200/60 p-3 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm relative overflow-hidden">
            <div className="flex gap-1 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0 hide-scrollbar">
              <button 
                onClick={() => setActiveTab('All')}
                className={`px-4 py-2 rounded-xl text-[14px] font-bold transition-all whitespace-nowrap ${activeTab === 'All' ? 'bg-slate-100 text-slate-900 shadow-sm' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700 cursor-pointer'}`}
              >
                All
              </button>
              <button 
                onClick={() => setActiveTab('Critical')}
                className={`px-4 py-2 rounded-xl text-[14px] font-bold transition-all flex items-center gap-2 whitespace-nowrap ${activeTab === 'Critical' ? 'bg-red-50 text-red-600 shadow-sm' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700 cursor-pointer'}`}
              >
                <div className="w-2 h-2 rounded-full bg-red-500"></div>
                Critical
              </button>
              <button 
                onClick={() => setActiveTab('Warning')}
                className={`px-4 py-2 rounded-xl text-[14px] font-bold transition-all flex items-center gap-2 whitespace-nowrap ${activeTab === 'Warning' ? 'bg-amber-50 text-amber-600 shadow-sm' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700 cursor-pointer'}`}
              >
                <div className="w-2 h-2 rounded-full bg-amber-500"></div>
                Warning
              </button>
              <button 
                onClick={() => setActiveTab('Info')}
                className={`px-4 py-2 rounded-xl text-[14px] font-bold transition-all flex items-center gap-2 whitespace-nowrap ${activeTab === 'Info' ? 'bg-blue-50 text-blue-600 shadow-sm' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700 cursor-pointer'}`}
              >
                <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                Info
              </button>
            </div>
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <div className="relative flex-1 sm:w-48">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 stroke-[1.5]" size={16} />
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search alerts..." 
                  className="w-full pl-9 pr-3 py-2 border border-slate-200 rounded-xl bg-slate-50/50 text-[13px] font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white transition-all placeholder:text-slate-400"
                />
              </div>
              <button className="flex items-center gap-2 px-3 py-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-colors text-[14px] font-bold shrink-0 cursor-pointer">
                <Filter size={16} />
              </button>
            </div>
          </div>

          {/* List Items */}
          <div className="space-y-4">
            {filteredAlerts.length === 0 ? (
               <div className="bg-white rounded-2xl border border-slate-200/60 p-12 flex flex-col items-center justify-center text-center shadow-sm">
                 <div className="w-16 h-16 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mb-4">
                   <Check size={32} />
                 </div>
                 <h3 className="text-[18px] font-bold text-slate-900 mb-1">No alerts found</h3>
                 <p className="text-[14px] text-slate-500">You're all caught up! There are no matching alerts to display.</p>
               </div>
            ) : (
                filteredAlerts.map((alert: any) => (
                  <div key={alert.id} className="bg-white rounded-[20px] border border-slate-200/60 p-6 flex flex-col sm:flex-row gap-5 shadow-sm hover:border-blue-200 transition-all hover:shadow-md group">
                    <div className="shrink-0">
                      {alert.type === 'critical' && <div className="w-12 h-12 rounded-2xl bg-red-50 flex items-center justify-center text-red-500 group-hover:scale-110 transition-transform group-hover:bg-red-100"><AlertCircle size={24} className="stroke-[2]" /></div>}
                      {alert.type === 'warning' && <div className="w-12 h-12 rounded-2xl bg-amber-50 flex items-center justify-center text-amber-500 group-hover:scale-110 transition-transform group-hover:bg-amber-100"><AlertTriangle size={24} className="stroke-[2]" /></div>}
                      {alert.type === 'info' && <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-500 group-hover:scale-110 transition-transform group-hover:bg-blue-100"><Info size={24} className="stroke-[2]" /></div>}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-3 gap-2">
                        <h3 className="font-bold text-[18px] text-slate-900 tracking-tight truncate">{alert.title}</h3>
                        <span className="text-[12px] font-bold text-slate-500 bg-slate-100 px-3 py-1 rounded-lg shrink-0 whitespace-nowrap">{alert.time}</span>
                      </div>
                      <p className="text-[15px] text-slate-600 mb-6 leading-relaxed max-w-3xl">{alert.description}</p>
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 border-t border-slate-100 pt-5">
                        <div className="flex flex-wrap gap-2">
                          {alert.tags.map((tag: string) => (
                            <span key={tag} className="px-3 py-1.5 bg-slate-50 text-slate-500 rounded-lg text-[11px] font-bold tracking-widest uppercase border border-slate-200/60 cursor-pointer hover:bg-slate-100 transition-colors">
                              {tag}
                            </span>
                          ))}
                        </div>
                        <div className="flex items-center gap-3">
                          {alert.actions.map((action: any) => (
                            <button 
                              key={action.label} 
                              onClick={() => handleAction(alert.id)}
                              className={`px-5 py-2.5 rounded-xl text-[13px] font-bold transition-all cursor-pointer ${action.primary ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-sm hover:scale-[1.02] active:scale-[0.98]' : 'border border-slate-200 text-slate-600 hover:text-blue-600 hover:border-blue-200 hover:bg-blue-50 bg-white shadow-sm active:scale-[0.98]'}`}
                            >
                              {action.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))
            )}
          </div>

        </div>

        {/* History Chart */}
        <div className="bg-white rounded-[24px] border border-slate-200/60 p-8 shadow-sm flex flex-col h-[400px] hover:border-slate-300 transition-colors group">
          <div className="mb-8">
            <h3 className="text-[18px] font-bold tracking-tight text-slate-900 border-b-2 border-slate-200 pb-1 inline-block">Alert History Trends</h3>
            <p className="text-[14px] text-slate-500 mt-2">Daily alert volume over the last 7 days.</p>
          </div>
          <div className="flex-1 w-full min-h-0 group-hover:scale-[1.02] transition-transform duration-500">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.history} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 13, fontWeight: 'bold'}} dy={10} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="normal" stackId="a" fill="#3b82f6" radius={[0, 0, 0, 0]} maxBarSize={36} />
                <Bar dataKey="spike" stackId="a" fill="#ef4444" radius={[6, 6, 0, 0]} maxBarSize={36} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-center gap-6 mt-8 pt-6 border-t border-slate-100 justify-center">
            <div className="flex items-center gap-2.5">
               <div className="w-3.5 h-3.5 rounded-md bg-blue-500 shadow-sm shadow-blue-500/50"></div>
               <span className="text-[13px] font-bold uppercase tracking-widest text-slate-500">Normal</span>
            </div>
            <div className="flex items-center gap-2.5">
               <div className="w-3.5 h-3.5 rounded-md bg-red-500 shadow-sm shadow-red-500/50"></div>
               <span className="text-[13px] font-bold uppercase tracking-widest text-slate-500">Spike</span>
            </div>
          </div>
        </div>

      </div>
    </PageWrapper>
  );
}
