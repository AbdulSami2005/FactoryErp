import React, { useState, useEffect } from 'react';
import { Settings, Hammer, CalendarClock, PenTool, CheckCircle2, History, AlertCircle, Clock, Wrench, Plus, MoreVertical, X, Save } from 'lucide-react';
import PageWrapper from '../layout/PageWrapper';

// Mock data
const mockMaintenanceTasks = [
  { id: 'MT-4921', machine: 'General Assembly Bot', model: 'Series G-200', type: 'Preventative', status: 'Scheduled', date: '2023-11-20', priority: 'Medium' },
  { id: 'MT-4922', machine: 'Laser Welder', model: 'LW-Alpha-1', type: 'Repair', status: 'In Progress', date: '2023-11-18', priority: 'High' },
  { id: 'MT-4923', machine: 'CNC Router', model: 'CR-V3', type: 'Calibration', status: 'Completed', date: '2023-11-15', priority: 'Low' },
  { id: 'MT-4924', machine: 'Painting Arm', model: 'PA-MkII', type: 'Inspection', status: 'Overdue', date: '2023-11-10', priority: 'High' },
  { id: 'MT-4925', machine: 'Conveyor Belt System', model: 'CB-100', type: 'Lubrication', status: 'Scheduled', date: '2023-11-22', priority: 'Low' },
];

const NewTaskModal = ({ isOpen, onClose, onSave }: { isOpen: boolean, onClose: () => void, onSave: (task: any) => void }) => {
  const [machine, setMachine] = useState('Select Machine');
  const [type, setType] = useState('Preventative');
  const [date, setDate] = useState('');

  if (!isOpen) return null;

  const handleSave = () => {
    if (machine === 'Select Machine' || !date) return;
    onSave({
      id: `MT-${Math.floor(5000 + Math.random() * 4999)}`,
      machine,
      model: 'Unknown Model', // Ideally select model based on machine
      type,
      status: 'Scheduled',
      date,
      priority: 'Medium'
    });
    setMachine('Select Machine');
    setType('Preventative');
    setDate('');
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={onClose} />
      <div className="bg-white rounded-[24px] shadow-2xl w-full max-w-md relative z-10 overflow-hidden border border-slate-200/60">
        <div className="px-8 py-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-blue-100/60 text-blue-600">
              <Plus size={20} className="stroke-[2.5]" />
            </div>
            <div>
              <h3 className="text-[18px] font-bold text-slate-900 tracking-tight">New Maintenance Task</h3>
              <p className="text-[13px] text-slate-500 font-medium">Schedule a new service</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-200/50 rounded-full text-slate-400 hover:text-slate-600 transition-colors cursor-pointer">
            <X size={20} />
          </button>
        </div>

        <div className="p-8 space-y-6">
          <div className="space-y-2">
            <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest ml-1">Machine</label>
            <select 
              value={machine}
              onChange={(e) => setMachine(e.target.value)}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-[14px] font-medium outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 shadow-sm appearance-none cursor-pointer"
            >
              <option>Select Machine</option>
              <option>General Assembly Bot</option>
              <option>Laser Welder</option>
              <option>CNC Router</option>
            </select>
          </div>
          
          <div className="space-y-2">
            <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest ml-1">Task Type</label>
            <select 
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-[14px] font-medium outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 shadow-sm appearance-none cursor-pointer"
            >
              <option>Preventative</option>
              <option>Repair</option>
              <option>Calibration</option>
              <option>Inspection</option>
              <option>Lubrication</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest ml-1">Scheduled Date</label>
            <input 
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-[14px] font-medium outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 shadow-sm text-slate-700"
            />
          </div>
        </div>

        <div className="p-6 bg-slate-50/50 border-t border-slate-100 flex items-center justify-end gap-3 rounded-b-[24px]">
          <button 
            onClick={onClose}
            className="px-5 py-2.5 text-slate-600 font-bold text-[13px] hover:bg-slate-200/50 rounded-xl transition-colors tracking-wide cursor-pointer"
          >
            Cancel
          </button>
          <button 
            onClick={handleSave}
            className="flex items-center gap-2 px-6 py-2.5 text-white bg-blue-600 hover:bg-blue-700 font-bold text-[13px] rounded-xl transition-all shadow-md active:scale-[0.98] tracking-wide cursor-pointer"
          >
            <Save size={16} /> Schedule Task
          </button>
        </div>
      </div>
    </div>
  );
};

export default function Maintenance() {
  const [tasks, setTasks] = useState(mockMaintenanceTasks);
  const [filter, setFilter] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const getStatusStyle = (status: string) => {
    switch(status) {
      case 'Scheduled': return 'text-blue-600 bg-blue-50 border-blue-100';
      case 'In Progress': return 'text-amber-600 bg-amber-50 border-amber-100';
      case 'Completed': return 'text-emerald-600 bg-emerald-50 border-emerald-100';
      case 'Overdue': return 'text-red-600 bg-red-50 border-red-100';
      default: return 'text-slate-600 bg-slate-50 border-slate-100';
    }
  };

  const getTypeIcon = (type: string) => {
    switch(type) {
      case 'Preventative': return <CalendarClock size={14} />;
      case 'Repair': return <Wrench size={14} />;
      case 'Calibration': return <PenTool size={14} />;
      case 'Inspection': return <AlertCircle size={14} />;
      default: return <Hammer size={14} />;
    }
  };

  const filteredTasks = tasks.filter(t => filter === 'All' || t.status === filter || t.priority === filter);

  const stats = {
    scheduled: tasks.filter(t => t.status === 'Scheduled').length,
    inProgress: tasks.filter(t => t.status === 'In Progress').length,
    overdue: tasks.filter(t => t.status === 'Overdue').length,
    completed: tasks.filter(t => t.status === 'Completed').length,
  };

  const handleSaveTask = (newTask: any) => {
    setTasks(prev => [newTask, ...prev]);
    setIsModalOpen(false);
  };

  return (
    <PageWrapper className="p-8 max-w-7xl mx-auto space-y-8 pb-20">
      <NewTaskModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveTask}
      />

      <div>
        <h2 className="text-[32px] leading-none font-bold tracking-tight text-slate-900">Maintenance & Servicing</h2>
        <p className="text-slate-500 mt-2 text-[15px]">Manage repair schedules, coordinate tasks, and track machine health.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-[20px] p-6 border border-slate-200/60 shadow-sm relative overflow-hidden group">
          <div className="flex justify-between items-start z-10 relative">
            <h3 className="text-[12px] uppercase tracking-widest font-bold text-slate-500">Scheduled</h3>
            <div className="text-blue-500 bg-blue-50 p-2 rounded-xl">
              <CalendarClock size={20} className="stroke-[2]" />
            </div>
          </div>
          <div className="z-10 relative mt-2">
            <div className="text-[40px] leading-none font-bold text-blue-600 tracking-tighter font-mono">{stats.scheduled}</div>
          </div>
        </div>

        <div className="bg-white rounded-[20px] p-6 border border-slate-200/60 shadow-sm relative overflow-hidden group">
          <div className="flex justify-between items-start z-10 relative">
            <h3 className="text-[12px] uppercase tracking-widest font-bold text-slate-500">In Progress</h3>
            <div className="text-amber-500 bg-amber-50 p-2 rounded-xl">
              <Wrench size={20} className="stroke-[2]" />
            </div>
          </div>
          <div className="z-10 relative mt-2">
            <div className="text-[40px] leading-none font-bold text-amber-500 tracking-tighter font-mono">{stats.inProgress}</div>
          </div>
        </div>

        <div className="bg-white rounded-[20px] p-6 border border-slate-200/60 shadow-sm relative overflow-hidden group border-t-4 border-t-red-500">
          <div className="flex justify-between items-start z-10 relative">
            <h3 className="text-[12px] uppercase tracking-widest font-bold text-slate-500">Overdue</h3>
            <div className="text-red-500 bg-red-50 p-2 rounded-xl">
              <AlertCircle size={20} className="stroke-[2]" />
            </div>
          </div>
          <div className="z-10 relative mt-2">
            <div className="text-[40px] leading-none font-bold text-red-500 tracking-tighter font-mono">{stats.overdue}</div>
          </div>
        </div>

        <div className="bg-white rounded-[20px] p-6 border border-slate-200/60 shadow-sm relative overflow-hidden group">
          <div className="flex justify-between items-start z-10 relative">
            <h3 className="text-[12px] uppercase tracking-widest font-bold text-slate-500">Completed (30d)</h3>
            <div className="text-emerald-500 bg-emerald-50 p-2 rounded-xl">
              <CheckCircle2 size={20} className="stroke-[2]" />
            </div>
          </div>
          <div className="z-10 relative mt-2">
            <div className="text-[40px] leading-none font-bold text-emerald-500 tracking-tighter font-mono">{stats.completed}</div>
          </div>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <div className="flex items-center gap-2">
            {['All', 'Scheduled', 'In Progress', 'Overdue', 'Completed'].map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 text-[13px] font-bold rounded-xl transition-all ${filter === f ? 'bg-blue-600 text-white shadow-sm' : 'bg-white text-slate-500 hover:bg-slate-100 border border-slate-200'}`}
              >
                {f}
              </button>
            ))}
          </div>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white font-medium rounded-xl hover:bg-slate-800 transition-all shadow-sm text-[14px] hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
          >
            <Plus size={16} /> New Task
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 text-slate-500 font-bold uppercase text-[11px] tracking-widest bg-slate-50/30">
                <th className="px-6 py-4">Task ID</th>
                <th className="px-6 py-4">Machine</th>
                <th className="px-6 py-4">Type</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Scheduled Date</th>
                <th className="px-6 py-4 w-20"></th>
              </tr>
            </thead>
            <tbody>
              {filteredTasks.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-slate-500 text-[14px]">
                    No maintenance tasks found.
                  </td>
                </tr>
              ) : (
                filteredTasks.map((task) => (
                  <tr key={task.id} className="border-b border-slate-100 last:border-0 hover:bg-slate-50/50 transition-colors group">
                    <td className="px-6 py-4">
                      <span className="font-mono text-[13px] font-bold text-slate-700">{task.id}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-bold text-slate-900 text-[14px]">{task.machine}</div>
                      <div className="text-[13px] text-slate-500">{task.model}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-[13px] font-medium text-slate-700">
                        {getTypeIcon(task.type)} {task.type}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex px-3 py-1 text-[12px] font-bold rounded-full border ${getStatusStyle(task.status)}`}>
                        {task.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-slate-600 text-[13px] font-medium">
                        <Clock size={14} className="opacity-50" />
                        {task.date}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                          <History size={16} />
                        </button>
                        <button className="p-2 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors">
                          <MoreVertical size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </PageWrapper>
  );
}
