import React from 'react';
import PageWrapper from '../layout/PageWrapper';
import { Bell, AlertTriangle, CheckCircle, Info, Clock } from 'lucide-react';

export default function Notifications() {
  const notifications = [
    { id: 1, type: 'critical', title: 'Machine Overheating', message: 'PRESS-HYD-04 spindle temperature critical.', time: '2 mins ago' },
    { id: 2, type: 'warning', title: 'Low Inventory', message: 'Aluminum chassis stock dropping below 150 units.', time: '1 hour ago' },
    { id: 3, type: 'info', title: 'System Update', message: 'Firmware update completed for Conveyor Belt B.', time: '3 hours ago' },
    { id: 4, type: 'success', title: 'Job Completed', message: 'Production run #1042 has been successfully finished.', time: '5 hours ago' },
  ];

  const getIcon = (type: string) => {
    switch (type) {
      case 'critical': return <AlertTriangle className="text-red-500" size={20} />;
      case 'warning': return <AlertTriangle className="text-amber-500" size={20} />;
      case 'info': return <Info className="text-blue-500" size={20} />;
      case 'success': return <CheckCircle className="text-emerald-500" size={20} />;
      default: return <Bell size={20} />;
    }
  };

  const getBgStyle = (type: string) => {
    switch (type) {
      case 'critical': return 'bg-red-50/50 border-red-100';
      case 'warning': return 'bg-amber-50/50 border-amber-100';
      case 'info': return 'bg-blue-50/50 border-blue-100';
      case 'success': return 'bg-emerald-50/50 border-emerald-100';
      default: return 'bg-slate-50/50 border-slate-100';
    }
  };

  return (
    <PageWrapper className="p-8 max-w-7xl mx-auto space-y-6 pb-20">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="text-[32px] leading-none font-bold tracking-tight text-slate-900">Notifications</h2>
          <p className="text-slate-500 mt-2 text-[15px]">Recent updates and alerts across the facility.</p>
        </div>
      </div>

      <div className="bg-white rounded-[20px] p-2 border border-slate-200/60 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-bold text-[18px] text-slate-900 tracking-tight">Recent Notifications</h3>
          <button className="text-[13px] font-semibold text-blue-600 hover:text-blue-700 transition-colors">
            Mark all as read
          </button>
        </div>
        <div className="flex flex-col divide-y divide-slate-100">
          {notifications.map((note) => (
            <div key={note.id} className={`flex gap-4 p-6 hover:bg-slate-50/50 transition-colors`}>
              <div className={`shrink-0 w-10 h-10 rounded-full flex items-center justify-center border ${getBgStyle(note.type)}`}>
                {getIcon(note.type)}
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <h4 className="text-[15px] font-bold text-slate-900">{note.title}</h4>
                  <div className="flex items-center gap-1.5 text-[12px] font-mono text-slate-400">
                    <Clock size={14} />
                    {note.time}
                  </div>
                </div>
                <p className="text-[14px] text-slate-600 mt-1">{note.message}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </PageWrapper>
  );
}
