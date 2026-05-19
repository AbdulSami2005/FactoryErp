import React, { useState } from 'react';
import PageWrapper from '../layout/PageWrapper';
import { Download, FileText, Calendar, Filter, CheckCircle2 } from 'lucide-react';
import { format, subDays, startOfMonth, startOfToday, subMonths } from 'date-fns';

export default function Export() {
  const [isExporting, setIsExporting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [startDate, setStartDate] = useState(format(subDays(startOfToday(), 30), 'yyyy-MM-dd'));
  const [endDate, setEndDate] = useState(format(startOfToday(), 'yyyy-MM-dd'));

  const handleExport = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    }, 2000);
  };

  const handleQuickFilter = (days: number, type: 'days' | 'month' = 'days') => {
    const end = startOfToday();
    let start;
    if (type === 'month') {
      start = startOfMonth(subMonths(end, days));
    } else {
      start = subDays(end, days);
    }
    setStartDate(format(start, 'yyyy-MM-dd'));
    setEndDate(format(end, 'yyyy-MM-dd'));
  };

  return (
    <PageWrapper className="p-8 max-w-7xl mx-auto space-y-6 pb-20">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="text-[32px] leading-none font-bold tracking-tight text-slate-900">Data Export</h2>
          <p className="text-slate-500 mt-2 text-[15px]">Generate and download detailed reports for analysis.</p>
        </div>
      </div>

      <div className="bg-white rounded-[20px] p-8 border border-slate-200/60 shadow-sm max-w-3xl">
        <h3 className="text-[18px] font-bold text-slate-900 tracking-tight mb-6">Report Configuration</h3>
        
        <div className="space-y-6">
          <div>
            <label className="block text-[11px] font-bold tracking-widest text-slate-500 uppercase mb-2">Data Source</label>
            <select className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-[14px] text-slate-700 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all cursor-pointer">
              <option>Production Metrics Overview</option>
              <option>Machine Uptime & Downtime</option>
              <option>Inventory Usage Log</option>
              <option>Network Latency Logs</option>
            </select>
          </div>

          <div className="space-y-4">
            <label className="block text-[11px] font-bold tracking-widest text-slate-500 uppercase mb-2">Time Period</label>
            <div className="flex flex-wrap gap-2 mb-4">
              <button onClick={() => handleQuickFilter(7)} className="px-3 py-1.5 text-xs font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors">Last 7 Days</button>
              <button onClick={() => handleQuickFilter(30)} className="px-3 py-1.5 text-xs font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors">Last 30 Days</button>
              <button onClick={() => handleQuickFilter(0, 'month')} className="px-3 py-1.5 text-xs font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors">This Month</button>
              <button onClick={() => handleQuickFilter(3, 'month')} className="px-3 py-1.5 text-xs font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors">Last 3 Months</button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-[11px] font-bold tracking-widest text-slate-400 uppercase mb-2">Start Date</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input 
                    type="date" 
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-[14px] text-slate-700 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all font-mono" 
                  />
                </div>
              </div>
              <div>
                <label className="block text-[11px] font-bold tracking-widest text-slate-400 uppercase mb-2">End Date</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input 
                    type="date" 
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-[14px] text-slate-700 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all font-mono" 
                  />
                </div>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold tracking-widest text-slate-500 uppercase mb-2">Format</label>
            <div className="flex gap-4">
              <label className="flex items-center gap-2 cursor-pointer bg-slate-50 px-4 py-3 rounded-xl border border-slate-200 flex-1 hover:bg-slate-100 transition-colors">
                <input type="radio" name="format" defaultChecked className="text-blue-600 focus:ring-blue-500" />
                <FileText size={18} className="text-slate-500" />
                <span className="text-[14px] font-medium text-slate-700">CSV Spreadsheet</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer bg-slate-50 px-4 py-3 rounded-xl border border-slate-200 flex-1 hover:bg-slate-100 transition-colors">
                <input type="radio" name="format" className="text-blue-600 focus:ring-blue-500" />
                <Filter size={18} className="text-slate-500" />
                <span className="text-[14px] font-medium text-slate-700">JSON Data</span>
              </label>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100">
            <button 
              onClick={handleExport}
              disabled={isExporting}
              className={`w-full py-3 rounded-xl font-bold tracking-wide transition-all shadow-md active:scale-[0.98] text-[15px] flex items-center justify-center gap-2 ${
                success 
                  ? 'bg-emerald-500 hover:bg-emerald-600 text-white' 
                  : isExporting 
                    ? 'bg-blue-400 text-white cursor-wait' 
                    : 'bg-blue-600 hover:bg-blue-700 text-white cursor-pointer'
              }`}
            >
              {success ? (
                <><CheckCircle2 size={18} /> Export Successful</>
              ) : isExporting ? (
                <>Processing...</>
              ) : (
                <><Download size={18} /> Generate Export</>
              )}
            </button>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}
