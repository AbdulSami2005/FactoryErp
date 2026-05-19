import React from 'react';
import PageWrapper from '../layout/PageWrapper';
import { Plus, Play, Package, Settings, Clock, Factory } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function NewJob() {
  const navigate = useNavigate();

  return (
    <PageWrapper className="p-8 max-w-7xl mx-auto space-y-6 pb-20">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="text-[32px] leading-none font-bold tracking-tight text-slate-900">New Production Job</h2>
          <p className="text-slate-500 mt-2 text-[15px]">Configure and dispatch a new manufacturing run.</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => navigate('/dashboard')}
            className="px-5 py-2 border border-slate-200 text-slate-600 font-bold rounded-lg hover:bg-slate-50 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-sm text-[14px] cursor-pointer"
          >
            Cancel
          </button>
          <button 
            onClick={() => navigate('/production')}
            className="flex items-center gap-2 px-5 py-2 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-sm text-[14px] cursor-pointer"
          >
            <Play size={16} /> Dispatch Job
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-[20px] p-8 border border-slate-200/60 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                <Package size={20} />
              </div>
              <h3 className="text-[18px] font-bold text-slate-900 tracking-tight">Product Details</h3>
            </div>
            
            <div className="space-y-5">
              <div>
                <label className="block text-[11px] font-bold tracking-widest text-slate-500 uppercase mb-2">Product Line</label>
                <select className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-[14px] text-slate-700 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all font-medium cursor-pointer">
                  <option>Select Product...</option>
                  <option>Industrial Motor Series X (IM-100X)</option>
                  <option>Control Board Rev C (CB-003)</option>
                  <option>Heavy-Duty Gearbox Assembly (GB-HD5)</option>
                </select>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-[11px] font-bold tracking-widest text-slate-500 uppercase mb-2">Target Quantity</label>
                  <input type="number" defaultValue={100} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-[14px] text-slate-700 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all font-mono" />
                </div>
                <div>
                  <label className="block text-[11px] font-bold tracking-widest text-slate-500 uppercase mb-2">Priority</label>
                  <select className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-[14px] text-slate-700 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all font-medium cursor-pointer">
                    <option>Normal (Standard SLA)</option>
                    <option>High (Expedited)</option>
                    <option>Urgent (Next Available)</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-[20px] p-8 border border-slate-200/60 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-amber-50 text-amber-600 rounded-lg">
                <Settings size={20} />
              </div>
              <h3 className="text-[18px] font-bold text-slate-900 tracking-tight">Machine Assignment</h3>
            </div>
            
            <div className="space-y-5">
              <div>
                <label className="block text-[11px] font-bold tracking-widest text-slate-500 uppercase mb-2">Target Machine / Line</label>
                <select className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-[14px] text-slate-700 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all font-medium cursor-pointer">
                  <option>Auto-assign based on load</option>
                  <option>Assembly Line A</option>
                  <option>Assembly Line B</option>
                  <option>CNC Hub 1</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-bold tracking-widest text-slate-500 uppercase mb-2">Special Instructions</label>
                <textarea rows={3} placeholder="Add any specific calibration or handling notes..." className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-[14px] text-slate-700 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all resize-none"></textarea>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-[20px] p-6 border border-slate-200/60 shadow-sm">
            <h3 className="text-[14px] font-bold text-slate-900 uppercase tracking-widest mb-4">Estimated Requirements</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center">
                  <Clock size={16} className="text-slate-500" />
                </div>
                <div>
                  <p className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">Time to Complete</p>
                  <p className="text-[14px] font-mono font-bold text-slate-900">4h 30m</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center">
                  <Factory size={16} className="text-slate-500" />
                </div>
                <div>
                  <p className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">Energy Usage</p>
                  <p className="text-[14px] font-mono font-bold text-slate-900">~120 kWh</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-slate-50 rounded-[20px] p-6 border border-slate-200/60 border-dashed">
            <h3 className="text-[14px] font-bold text-slate-900 uppercase tracking-widest mb-2">Bill of Materials</h3>
            <p className="text-[13px] text-slate-500 mb-4 leading-relaxed">Inventory will be automatically allocated upon job dispatch.</p>
            <ul className="space-y-2 text-[13px] font-mono text-slate-700">
              <li className="flex justify-between"><span>Aluminum Housing</span> <span className="font-bold">x100</span></li>
              <li className="flex justify-between"><span>Copper Coil 50m</span> <span className="font-bold">x20</span></li>
              <li className="flex justify-between"><span>Bearings Set</span> <span className="font-bold">x100</span></li>
            </ul>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}
