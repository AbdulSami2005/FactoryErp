import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { 
  Router as RouterIcon, 
  Search, 
  Signal, 
  Activity, 
  Info, 
  ChevronRight, 
  Server, 
  Wifi, 
  Cpu, 
  Network as NetworkIcon, 
  Plus, 
  X,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import PageWrapper from '../layout/PageWrapper';
import { motion, AnimatePresence } from 'motion/react';

const DEVICE_TYPES = [
  { id: 'gateway', label: 'Gateway', icon: RouterIcon, color: 'text-blue-600', bg: 'bg-blue-50' },
  { id: 'router', label: 'Router', icon: NetworkIcon, color: 'text-indigo-600', bg: 'bg-indigo-50' },
  { id: 'switch', label: 'Switch', icon: Server, color: 'text-slate-600', bg: 'bg-slate-50' },
  { id: 'access-point', label: 'Access Point', icon: Wifi, color: 'text-purple-600', bg: 'bg-purple-50' },
  { id: 'iot-sensor', label: 'IoT Sensor', icon: Cpu, color: 'text-emerald-600', bg: 'bg-emerald-50' },
];

const INITIAL_DEVICES = [
  { id: 'Core-RT-01', type: 'router', location: 'Main Floor Sector A', status: 'Online', endpoints: 42, latency: '12ms', ip: '10.0.1.1' },
  { id: 'Edge-GW-02', type: 'gateway', location: 'Assembly Line B', status: 'Online', endpoints: 18, latency: '18ms', ip: '10.0.1.2' },
  { id: 'Sensor-Hub-03', type: 'iot-sensor', location: 'Warehouse Array', status: 'Warning', endpoints: 104, latency: '45ms', ip: '10.0.1.3' },
  { id: 'AP-Floor-01', type: 'access-point', location: 'Office Corridor', status: 'Online', endpoints: 24, latency: '15ms', ip: '10.0.2.1' },
  { id: 'Switch-Rack-A', type: 'switch', location: 'IT Room 3', status: 'Online', endpoints: 48, latency: '2ms', ip: '10.0.1.10' },
  { id: 'HVAC-GW-05', type: 'gateway', location: 'Utility Room 2', status: 'Offline', endpoints: 12, latency: '-', ip: '10.0.1.5' },
];

export default function Gateways() {
  const [search, setSearch] = useState('');
  const [activeType, setActiveType] = useState('all');
  const [devices, setDevices] = useState(INITIAL_DEVICES);
  const [isAdding, setIsAdding] = useState(false);
  const [newDevice, setNewDevice] = useState({
    id: '',
    type: 'gateway',
    location: '',
    ip: ''
  });

  const handleAddDevice = (e: React.FormEvent) => {
    e.preventDefault();
    const device = {
      ...newDevice,
      status: 'Online',
      endpoints: 0,
      latency: '0ms',
    };
    setDevices([device, ...devices]);
    setIsAdding(false);
    setNewDevice({ id: '', type: 'gateway', location: '', ip: '' });
  };

  const filtered = devices.filter(g => 
    (activeType === 'all' || g.type === activeType) &&
    (g.id.toLowerCase().includes(search.toLowerCase()) || 
     g.location.toLowerCase().includes(search.toLowerCase()))
  );

  const getDeviceIcon = (type: string) => {
    const found = DEVICE_TYPES.find(t => t.id === type);
    return found ? found.icon : Server;
  };

  return (
    <PageWrapper className="p-8 max-w-7xl mx-auto space-y-6 pb-20">
      {/* Breadcrumbs */}
      <div className="flex items-center justify-between border-b border-slate-200 pb-4 mb-6">
        <div className="flex items-center gap-2 text-[13px] font-medium text-slate-500">
          <NavLink to="/network" className="hover:text-blue-600 transition-colors">Network</NavLink>
          <ChevronRight size={14} className="opacity-50" />
          <span className="text-slate-900 font-bold bg-slate-100 px-2 py-1 rounded-md">Devices & Gateways</span>
        </div>
        <button 
          onClick={() => setIsAdding(true)}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20 text-[13px]"
        >
          <Plus size={16} /> Add Device
        </button>
      </div>

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-[32px] leading-none font-bold tracking-tight text-slate-900 font-sans">Network Infrastructure</h2>
          <p className="text-slate-500 mt-3 text-[15px] font-medium">Manage and monitor all routing nodes, edge gateways, and industrial switches.</p>
        </div>
        <div className="relative w-full sm:w-80">
           <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
           <input 
             type="text" 
             placeholder="Search by ID or location..." 
             className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-2xl text-[14px] outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all font-medium text-slate-700 shadow-sm"
             value={search}
             onChange={(e) => setSearch(e.target.value)}
           />
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        <button 
          onClick={() => setActiveType('all')}
          className={`px-4 py-2 rounded-xl text-[13px] font-bold whitespace-nowrap transition-all ${
            activeType === 'all' 
              ? 'bg-slate-900 text-white shadow-md' 
              : 'bg-white border border-slate-200 text-slate-600 hover:border-slate-300'
          }`}
        >
          All Devices
        </button>
        {DEVICE_TYPES.map((type) => (
          <button 
            key={type.id}
            onClick={() => setActiveType(type.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-[13px] font-bold whitespace-nowrap transition-all ${
              activeType === type.id 
                ? 'bg-blue-600 text-white shadow-md shadow-blue-600/10' 
                : 'bg-white border border-slate-200 text-slate-600 hover:border-slate-300'
            }`}
          >
            <type.icon size={14} />
            {type.label}s
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4">
        <AnimatePresence mode="popLayout">
          {filtered.map((gw) => {
            const Icon = getDeviceIcon(gw.type);
            const typeInfo = DEVICE_TYPES.find(t => t.id === gw.type);
            
            return (
              <motion.div
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                key={gw.id}
              >
                <NavLink 
                  to={`/network/gateways/${gw.id}`}
                  className="bg-white rounded-[24px] border border-slate-200/60 p-6 flex flex-col lg:flex-row lg:items-center gap-6 hover:border-blue-300 hover:shadow-xl transition-all group relative overflow-hidden"
                >
                  {/* Status Indicator Bar */}
                  <div className={`absolute left-0 top-0 bottom-0 w-1 ${
                    gw.status === 'Online' ? 'bg-emerald-500' :
                    gw.status === 'Warning' ? 'bg-amber-500' :
                    'bg-red-500'
                  }`} />

                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform ${typeInfo?.bg || 'bg-slate-50'} ${typeInfo?.color || 'text-slate-600 shadow-inner'}`}>
                    <Icon size={32} className="stroke-[1.5]" />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1.5 flex-wrap">
                      <h3 className="font-bold text-[20px] text-slate-900 tracking-tight">{gw.id}</h3>
                      <div className="flex items-center gap-2">
                        <span className={`px-2.5 py-0.5 rounded-lg text-[10px] font-black uppercase tracking-widest border ${
                          gw.status === 'Online' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
                          gw.status === 'Warning' ? 'bg-amber-50 text-amber-700 border-amber-100' :
                          'bg-red-50 text-red-700 border-red-100 italic'
                        }`}>
                          {gw.status}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-lg text-[10px] font-bold uppercase tracking-widest bg-slate-50 text-slate-500 border border-slate-100">
                          {gw.type.replace('-', ' ')}
                        </span>
                      </div>
                    </div>
                    <p className="text-slate-500 text-[14px] font-medium flex items-center gap-1.5">
                      <Activity size={12} className="text-slate-400" />
                      {gw.location}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 lg:flex items-center gap-8 lg:gap-12 shrink-0 pr-4">
                    <div className="space-y-1">
                       <div className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">IP Address</div>
                       <div className="text-[14px] font-mono font-bold text-slate-900 bg-slate-50 px-2 py-0.5 rounded-md border border-slate-100">{gw.ip}</div>
                    </div>
                    <div className="space-y-1">
                       <div className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Connections</div>
                       <div className="text-[16px] font-bold text-slate-900">{gw.endpoints} nodes</div>
                    </div>
                    <div className="space-y-1">
                       <div className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Avg Latency</div>
                       <div className="flex items-center gap-1.5">
                         <div className={`w-1.5 h-1.5 rounded-full ${
                           parseInt(gw.latency) < 20 ? 'bg-emerald-500' :
                           parseInt(gw.latency) < 50 ? 'bg-amber-500' : 'bg-red-500 opacity-20'
                         }`} />
                         <span className="text-[16px] font-bold text-slate-900">{gw.latency}</span>
                       </div>
                    </div>
                    <ChevronRight className="hidden lg:block text-slate-300 group-hover:text-blue-500 group-hover:translate-x-1 transition-all" size={20} />
                  </div>
                </NavLink>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {filtered.length === 0 && (
          <div className="py-20 text-center bg-white rounded-[32px] border border-dashed border-slate-300">
            <div className="w-16 h-16 bg-slate-50 text-slate-300 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search size={32} />
            </div>
            <h3 className="text-slate-900 font-bold">No devices found</h3>
            <p className="text-slate-500 text-[14px] mt-1">Try adjusting your search or filters.</p>
          </div>
        )}
      </div>

      {/* Add Device Modal */}
      <AnimatePresence>
        {isAdding && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAdding(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg bg-white rounded-[32px] shadow-2xl overflow-hidden"
            >
              <div className="px-8 py-6 border-b border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                    <Plus size={20} className="stroke-[2.5]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-[18px] text-slate-900">Provision New Device</h3>
                    <p className="text-[13px] text-slate-500 mt-0.5">Register hardware to factory network.</p>
                  </div>
                </div>
                <button onClick={() => setIsAdding(false)} className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-400">
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleAddDevice} className="p-8 space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[11px] font-black text-slate-400 tracking-widest uppercase">Device ID</label>
                    <input 
                      required
                      type="text" 
                      placeholder="e.g. EDGE-RT-99"
                      value={newDevice.id}
                      onChange={(e) => setNewDevice({...newDevice, id: e.target.value})}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-[14px] focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all font-bold text-slate-900"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[11px] font-black text-slate-400 tracking-widest uppercase">IP Address</label>
                    <input 
                      required
                      type="text" 
                      placeholder="10.0.1.X"
                      value={newDevice.ip}
                      onChange={(e) => setNewDevice({...newDevice, ip: e.target.value})}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-[14px] focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all font-mono text-slate-900"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[11px] font-black text-slate-400 tracking-widest uppercase">Hardware Type</label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {DEVICE_TYPES.map((type) => (
                      <button
                        key={type.id}
                        type="button"
                        onClick={() => setNewDevice({...newDevice, type: type.id})}
                        className={`flex flex-col items-center gap-2 p-3 rounded-2xl border-2 transition-all ${
                          newDevice.type === type.id 
                            ? 'bg-blue-50 border-blue-600 text-blue-600' 
                            : 'bg-white border-slate-100 text-slate-500 hover:border-slate-200'
                        }`}
                      >
                        <type.icon size={20} />
                        <span className="text-[11px] font-bold">{type.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[11px] font-black text-slate-400 tracking-widest uppercase">Factory Location</label>
                  <input 
                    required
                    type="text" 
                    placeholder="e.g. Loading Dock 4"
                    value={newDevice.location}
                    onChange={(e) => setNewDevice({...newDevice, location: e.target.value})}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-[14px] focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all font-medium text-slate-900"
                  />
                </div>

                <div className="pt-4 flex gap-4">
                  <button 
                    type="button"
                    onClick={() => setIsAdding(false)}
                    className="flex-1 px-6 py-3 bg-slate-100 text-slate-600 font-bold rounded-2xl hover:bg-slate-200 transition-all text-[14px]"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="flex-1 px-6 py-3 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 transition-all text-[14px] shadow-lg shadow-blue-600/20"
                  >
                    Register Device
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </PageWrapper>
  );
}

