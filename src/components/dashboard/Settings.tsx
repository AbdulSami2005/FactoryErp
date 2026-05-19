import React, { useEffect, useState } from 'react';
import { 
  Save, 
  AlertTriangle, 
  Sliders, 
  Server, 
  Clock, 
  CheckCircle2, 
  Activity, 
  Factory, 
  Box, 
  TrendingUp, 
  AlertCircle,
  User,
  Shield,
  Palette,
  Moon,
  Sun,
  Laptop,
  Smartphone,
  Trash2,
  Lock,
  Cpu,
  Bell,
  Wifi,
  Database,
  FileText,
  Search,
  ChevronDown,
  Mail,
  Megaphone,
  Wrench,
  Users,
  Plus,
  Clock3,
  LineChart,
  Home,
  RefreshCw,
  BookUser,
  Star,
  Zap,
  Truck,
  Target,
  History,
  Monitor,
  ShieldCheck,
  Quote,
  Thermometer,
  Info,
  ChevronRight,
  Settings2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { fetchSettingsData } from '../../services/api';

import PageWrapper from '../layout/PageWrapper';

export default function Settings() {
  const [data, setData] = useState<any>(null);
  const [activeTab, setActiveTab] = useState('General Settings');
  const [theme, setTheme] = useState('light');
  const [primaryColor, setPrimaryColor] = useState('blue');
  const [isSaving, setIsSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [isRebooting, setIsRebooting] = useState(false);
  const [isScanning, setIsScanning] = useState(false);

  // Notification Modern States
  const [channels, setChannels] = useState({
    email: true,
    sms: false,
    inApp: true
  });

  const [systemAlerts, setSystemAlerts] = useState({
    critical: 'All Channels',
    delays: 'Email & In-App',
    inventory: 'Email Only'
  });

  const [quietHours, setQuietHours] = useState({
    start: '10:00 pm',
    end: '06:00 am',
    bypassCritical: true
  });

  const [reminderFrequency, setReminderFrequency] = useState('Weekly');

  const [escalationRules, setEscalationRules] = useState([
    { id: 1, condition: 'Critical Error Unackn', delay: 15, target: 'Shift Manager' }
  ]);

  const [inventorySettings, setInventorySettings] = useState({
    lowStockAlertPct: 15,
    criticalStockUnits: 500,
    defaultLeadTimeDays: 14,
    multiWarehouseTracking: true,
    defaultUoM: 'Metric (kg, L, m)',
    autoGeneratePOs: false,
    supplierPrioritization: 'Lowest Cost First'
  });

  const [productionSettings, setProductionSettings] = useState({
    autoAssign: true,
    priorityEscalation: true,
    realTimeTracking: false,
    inspectionFrequency: 50,
    bufferTime: 15,
    batchSizing: 120
  });

  // Network & IoT States
  const [networkSettings, setNetworkSettings] = useState({
    gatewayIp: '192.168.1.254',
    dnsServer: '8.8.8.8, 8.8.4.4',
    staticIp: true,
    mqttEncryption: true,
    sslVerification: true,
    rotateKeys: false,
    pollingFrequency: 'Every 5s',
    bufferSize: 1024,
    pushStatus: true,
    logErrors: true
  });

  // Form states for General Settings
  const [generalSettings, setGeneralSettings] = useState({
    systemName: '',
    unitIdentifier: '',
    language: 'English (US)',
    timezone: 'UTC+01:00 (Central European Time)'
  });

  const [activeSessions, setActiveSessions] = useState([
    { id: 1, device: 'Workstation DX-402', location: 'Frankfurt, DE', status: 'Current Session', lastActive: 'Now', icon: Laptop },
    { id: 2, device: 'Mobile ERP App - iPhone 15', location: 'Frankfurt, DE', status: 'Active', lastActive: '5m ago', icon: Smartphone },
    { id: 3, device: 'Chrome on macOS', location: 'Berlin, DE', status: 'Active', lastActive: '2h ago', icon: Laptop },
  ]);

  const [notificationSettings, setNotificationSettings] = useState([
    { id: 1, title: 'System Errors & Critical Alerts', desc: 'Notify immediately via SMS and Email.', active: true },
    { id: 2, title: 'Machine Maintenance Reminders', desc: 'Daily summary of machines needing attention.', active: true },
    { id: 3, title: 'Job Completion Updates', desc: 'In-app notification only.', active: false },
    { id: 4, title: 'Team Announcements', desc: 'Weekly newsletter of factory updates.', active: false }
  ]);

  const [machineSubTab, setMachineSubTab] = useState('Maintenance Thresholds');
  const [machineSettings, setMachineSettings] = useState({
    tempLimit: 85,
    vibrationThreshold: 4.2,
    notifyManager: true,
    pollingFrequency: 'Every 5 Seconds',
    autoStatusReporting: true,
    calibrationInterval: 'Every 90 Days (Quarterly)'
  });

  useEffect(() => {
    fetchSettingsData().then(fetchedData => {
      setData(fetchedData);
      setGeneralSettings({
        systemName: fetchedData.general.systemName,
        unitIdentifier: fetchedData.general.unitIdentifier,
        language: 'English (US)',
        timezone: 'UTC+01:00 (Central European Time)'
      });
    });
    
    // Load theme/color from localStorage if exists
    const storedTheme = localStorage.getItem('erp-theme');
    const storedColor = localStorage.getItem('erp-color');
    if (storedTheme) setTheme(storedTheme);
    if (storedColor) setPrimaryColor(storedColor);
  }, []);

  const handleSave = () => {
    setIsSaving(true);
    // Simulate API call
    setTimeout(() => {
      setIsSaving(false);
      setShowSuccess(true);
      
      // Persist appearance settings
      localStorage.setItem('erp-theme', theme);
      localStorage.setItem('erp-color', primaryColor);
      
      setTimeout(() => setShowSuccess(false), 3000);
    }, 1500);
  };

  const removeSession = (id: number) => {
    setActiveSessions(prev => prev.filter(s => s.id !== id));
  };

  const addEscalationRule = () => {
    setEscalationRules(prev => [
      ...prev,
      { id: Date.now(), condition: 'Critical Error Unackn', delay: 30, target: 'Technical Director' }
    ]);
  };

  const toggleNotification = (id: number) => {
    setNotificationSettings(prev => prev.map(n => n.id === id ? { ...n, active: !n.active } : n));
  };

  const handleDiscard = () => {
    if (data) {
      setGeneralSettings({
        systemName: data.general.systemName,
        unitIdentifier: data.general.unitIdentifier,
        language: 'English (US)',
        timezone: 'UTC+01:00 (Central European Time)'
      });
    }
  };

  const handleReboot = () => {
    setIsRebooting(true);
    setTimeout(() => {
      setIsRebooting(false);
    }, 3000);
  };

  const handleScanDevices = () => {
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
    }, 4000);
  };

  if (!data) {
    return (
      <div className="p-8 flex justify-center items-center h-full">
        <div className="animate-pulse text-slate-400 font-medium text-[16px]">Loading Settings...</div>
      </div>
    );
  }

  const rootTabs = [
    { name: 'General Settings', icon: Sliders },
    { name: 'User Profile & Security', icon: User },
    { name: 'Appearance', icon: Palette },
    { name: 'Production & Workflow', icon: Factory },
    { name: 'Machine Management', icon: Cpu },
    { name: 'Inventory Control', icon: Box },
    { name: 'Network & IoT', icon: Server },
    { name: 'Notifications', icon: Bell }
  ];

  return (
    <PageWrapper className="p-8 max-w-7xl mx-auto pb-20">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
        <div>
          <h2 className="text-[32px] leading-none font-bold tracking-tight text-slate-900 mb-2">
            System Settings
          </h2>
          <p className="text-slate-500 text-[15px]">
            Manage your personal preferences and global ERP configurations.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={handleDiscard}
            className="px-5 py-2.5 border border-slate-200 text-slate-600 font-bold rounded-xl hover:bg-slate-50 transition-all bg-white shadow-sm text-[13px] active:scale-95 disabled:opacity-50"
            disabled={isSaving}
          >
            Discard
          </button>
          <button 
            onClick={handleSave}
            disabled={isSaving}
            className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20 text-[13px] active:scale-95 disabled:bg-slate-400 disabled:shadow-none min-w-[140px] justify-center"
          >
            {isSaving ? (
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
            ) : showSuccess ? (
              <CheckCircle2 size={16} />
            ) : (
              <Save size={16} />
            )}
            {isSaving ? 'Saving...' : showSuccess ? 'Saved!' : 'Save Changes'}
          </button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-10">
        {/* Left Navigation */}
        <div className="w-full lg:w-[280px] shrink-0">
          <div className="bg-white rounded-2xl border border-slate-200/60 shadow-sm overflow-hidden sticky top-8">
            <div className="flex flex-col p-2 space-y-1">
              {rootTabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.name;
                return (
                  <button
                    key={tab.name}
                    onClick={() => setActiveTab(tab.name)}
                    className={`text-left px-4 py-3 rounded-xl text-[14px] font-bold transition-all flex items-center gap-3 ${
                      isActive 
                        ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20' 
                        : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    <Icon size={18} className={isActive ? 'text-white' : 'text-slate-400'} />
                    {tab.name}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Content */}
        <div className="flex-1 space-y-8">
          
          {activeTab === 'General Settings' && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="bg-white rounded-[24px] border border-slate-200/60 shadow-sm overflow-hidden">
                 <div className="px-8 py-6 border-b border-slate-100 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
                        <Sliders size={20} className="stroke-[2]" />
                      </div>
                      <h3 className="font-bold text-[18px] text-slate-900 tracking-tight">System Basics</h3>
                    </div>
                 </div>
                 <div className="p-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                       <div className="space-y-2">
                          <label className="block text-[11px] font-bold tracking-widest text-slate-400 uppercase">System Instance Name</label>
                          <input 
                            type="text" 
                            value={generalSettings.systemName} 
                            onChange={(e) => setGeneralSettings(prev => ({ ...prev, systemName: e.target.value }))}
                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-[14px] text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 focus:bg-white transition-all font-medium" 
                          />
                       </div>
                       <div className="space-y-2">
                          <label className="block text-[11px] font-bold tracking-widest text-slate-400 uppercase">Facility Unit ID</label>
                          <input 
                            type="text" 
                            value={generalSettings.unitIdentifier} 
                            onChange={(e) => setGeneralSettings(prev => ({ ...prev, unitIdentifier: e.target.value }))}
                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-[14px] text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 focus:bg-white transition-all font-medium" 
                          />
                       </div>
                       <div className="space-y-2">
                          <label className="block text-[11px] font-bold tracking-widest text-slate-400 uppercase">Interface Language</label>
                          <select 
                            value={generalSettings.language}
                            onChange={(e) => setGeneralSettings(prev => ({ ...prev, language: e.target.value }))}
                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-[14px] text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 focus:bg-white transition-all font-medium cursor-pointer appearance-none"
                          >
                             <option>English (US)</option>
                             <option>German (DE)</option>
                             <option>French (FR)</option>
                          </select>
                       </div>
                       <div className="space-y-2">
                          <label className="block text-[11px] font-bold tracking-widest text-slate-400 uppercase">Global Timezone</label>
                          <select 
                            value={generalSettings.timezone}
                            onChange={(e) => setGeneralSettings(prev => ({ ...prev, timezone: e.target.value }))}
                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-[14px] text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 focus:bg-white transition-all font-medium cursor-pointer appearance-none"
                          >
                             <option>UTC+01:00 (Central European Time)</option>
                             <option>UTC+00:00 (GMT)</option>
                             <option>UTC-05:00 (EST)</option>
                          </select>
                       </div>
                    </div>
                 </div>
              </div>

              <div className="bg-red-50/50 rounded-[24px] border border-red-100 overflow-hidden">
                 <div className="px-8 py-6 border-b border-red-100 flex items-center gap-3">
                    <AlertTriangle size={20} className="text-red-500 stroke-[2]" />
                    <h3 className="font-bold text-[18px] text-red-600 tracking-tight">System Emergency</h3>
                 </div>
                 <div className="p-8">
                    <div className="flex items-center justify-between gap-6">
                       <div>
                          <h4 className="font-bold text-[15px] text-slate-900 mb-1">Force Restart IoT Services</h4>
                          <p className="text-[13px] text-slate-500 max-w-md">Immediate reboot of telemetry polling nodes. Use only if live feeds are unresponsive.</p>
                       </div>
                       <button 
                         onClick={handleReboot}
                         disabled={isRebooting}
                         className={`px-5 py-2.5 text-white font-bold rounded-xl transition-all shadow-lg text-[13px] min-w-[140px] flex items-center justify-center gap-2 ${isRebooting ? 'bg-slate-400 shadow-none' : 'bg-red-600 hover:bg-red-700 shadow-red-600/20'}`}
                       >
                          {isRebooting && <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>}
                          {isRebooting ? 'Rebooting...' : 'Reboot Service'}
                       </button>
                    </div>
                 </div>
              </div>
            </div>
          )}

          {activeTab === 'User Profile & Security' && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
               {/* User Info */}
               <div className="bg-white rounded-[24px] border border-slate-200/60 shadow-sm overflow-hidden">
                  <div className="p-8 flex flex-col md:flex-row items-center gap-8">
                     <div className="relative group">
                        <div className="w-32 h-32 rounded-3xl bg-blue-600 text-white flex items-center justify-center text-[48px] font-bold shadow-2xl shadow-blue-600/30 overflow-hidden ring-4 ring-white">
                           OP
                        </div>
                        <button className="absolute -bottom-2 -right-2 p-3 bg-white rounded-2xl shadow-xl border border-slate-100 text-slate-500 hover:text-blue-600 hover:scale-110 transition-all">
                           <Activity size={18} />
                        </button>
                     </div>
                     <div className="flex-1 text-center md:text-left">
                        <h3 className="text-[24px] font-bold text-slate-900 tracking-tight mb-1">Operator Profile</h3>
                        <p className="text-slate-500 font-medium">Administrator Profile • Unit 04 Supervisor</p>
                        <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-6">
                           <div className="px-4 py-2 bg-slate-50 rounded-xl border border-slate-100">
                              <span className="text-[10px] font-bold text-slate-400 uppercase block tracking-widest mb-0.5">Last Login</span>
                              <span className="text-[13px] font-bold text-slate-700">Today, 08:42 AM</span>
                           </div>
                           <div className="px-4 py-2 bg-slate-50 rounded-xl border border-slate-100">
                              <span className="text-[10px] font-bold text-slate-400 uppercase block tracking-widest mb-0.5">Role</span>
                              <span className="text-[13px] font-bold text-slate-700">Root Access</span>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>

               {/* Security Sessions */}
               <div className="bg-white rounded-[24px] border border-slate-200/60 shadow-sm overflow-hidden">
                  <div className="px-8 py-6 border-b border-slate-100 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center text-orange-600">
                        <Shield size={20} className="stroke-[2]" />
                      </div>
                      <h3 className="font-bold text-[18px] text-slate-900 tracking-tight">Active Sessions</h3>
                    </div>
                    <button className="text-[12px] font-bold text-blue-600 hover:underline tracking-tight">Sign out all other devices</button>
                  </div>
                  <div className="p-2">
                     <div className="space-y-1">
                        {activeSessions.map((session) => (
                           <div key={session.id} className="flex items-center justify-between p-4 hover:bg-slate-50 rounded-2xl transition-colors group">
                              <div className="flex items-center gap-4">
                                 <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-500 group-hover:bg-white group-hover:shadow-sm transition-all">
                                    <session.icon size={18} />
                                 </div>
                                 <div>
                                    <h4 className="text-[14px] font-bold text-slate-900 leading-tight">{session.device}</h4>
                                    <p className="text-[12px] text-slate-500 mt-1">{session.location} • {session.lastActive}</p>
                                 </div>
                              </div>
                              <div className="flex items-center gap-3">
                                 {session.status === 'Current Session' ? (
                                    <span className="px-3 py-1 bg-green-50 text-green-600 text-[11px] font-bold rounded-lg border border-green-100">Current</span>
                                 ) : (
                                    <button 
                                      onClick={() => removeSession(session.id)}
                                      className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                                    >
                                       <Trash2 size={16} />
                                    </button>
                                 )}
                              </div>
                           </div>
                        ))}
                     </div>
                  </div>
               </div>
            </div>
          )}

          {activeTab === 'Appearance' && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
               <div className="bg-white rounded-[24px] border border-slate-200/60 shadow-sm overflow-hidden">
                  <div className="px-8 py-6 border-b border-slate-100 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center text-purple-600">
                      <Palette size={20} className="stroke-[2]" />
                    </div>
                    <h3 className="font-bold text-[18px] text-slate-900 tracking-tight">Visual Interface</h3>
                  </div>
                  <div className="p-8 space-y-10">
                     {/* Theme Toggle */}
                     <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                        <div>
                           <h4 className="font-bold text-[15px] text-slate-900 mb-1">Color Theme</h4>
                           <p className="text-[13px] text-slate-500">Switch between light, dark, and system default modes.</p>
                        </div>
                        <div className="bg-slate-100 p-1 rounded-2xl flex gap-1">
                           {[
                             { id: 'light', icon: Sun, label: 'Light' },
                             { id: 'dark', icon: Moon, label: 'Dark' },
                             { id: 'system', icon: Laptop, label: 'System' }
                           ].map((t) => (
                             <button
                               key={t.id}
                               onClick={() => setTheme(t.id)}
                               className={`flex items-center gap-2 px-4 py-2 rounded-xl text-[13px] font-bold transition-all ${
                                 theme === t.id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                               }`}
                             >
                               <t.icon size={16} />
                               {t.label}
                             </button>
                           ))}
                        </div>
                     </div>

                     <div className="h-px bg-slate-100 w-full" />

                     {/* Accent Color */}
                     <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                        <div>
                           <h4 className="font-bold text-[15px] text-slate-900 mb-1">Primary Accent</h4>
                           <p className="text-[13px] text-slate-500">Customize the main highlights across the interface.</p>
                        </div>
                        <div className="flex gap-3">
                           {['blue', 'indigo', 'emerald', 'rose', 'amber'].map((color) => (
                              <button
                                 key={color}
                                 onClick={() => setPrimaryColor(color)}
                                 className={`w-10 h-10 rounded-full transition-all border-4 flex items-center justify-center ${
                                    primaryColor === color ? 'border-slate-200' : 'border-transparent hover:scale-110'
                                 }`}
                                 style={{ backgroundColor: color === 'blue' ? '#3b82f6' : 
                                               color === 'indigo' ? '#6366f1' : 
                                               color === 'emerald' ? '#10b981' : 
                                               color === 'rose' ? '#f43f5e' : '#f59e0b' }}
                              >
                                 {primaryColor === color && <CheckCircle2 size={16} className="text-white" />}
                              </button>
                           ))}
                        </div>
                     </div>
                  </div>
               </div>
            </div>
          )}

          {activeTab === 'Production & Workflow' && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-6xl">
              {/* Header inside tab */}
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4">
                <div>
                  <h2 className="text-[24px] font-bold text-slate-900 tracking-tight">Production & Workflow</h2>
                  <p className="text-[14px] text-slate-500">Configure automation logic, quality thresholds, and shop floor dispatch rules.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column: Workflow Automation */}
                <div className="lg:col-span-2 bg-white rounded-[24px] border border-slate-200/60 shadow-sm p-8">
                  <div className="flex items-center gap-3 mb-8 pb-4 border-b border-slate-100">
                    <RefreshCw className="text-blue-600" size={20} />
                    <h3 className="font-bold text-[18px] text-slate-900 tracking-tight">Workflow Automation</h3>
                  </div>

                  <div className="space-y-4">
                    {[
                      { id: 'autoAssign', title: 'Auto-assign machines', desc: 'AI-driven allocation based on machine availability and skill set.' },
                      { id: 'priorityEscalation', title: 'Priority Escalation', desc: 'Automatically bump orders approaching deadline to high priority.' },
                      { id: 'realTimeTracking', title: 'Real-time Tracking', desc: 'Enable live telemetry for every active production workflow.' }
                    ].map((item) => (
                      <div key={item.id} className="group p-5 bg-slate-50/50 hover:bg-white border border-slate-200/50 rounded-2xl flex items-center justify-between transition-all duration-300 hover:shadow-md">
                        <div className="space-y-1">
                          <h4 className="font-bold text-[15px] text-slate-900">{item.title}</h4>
                          <p className="text-[13px] text-slate-500 max-w-md">{item.desc}</p>
                        </div>
                        <button 
                          onClick={() => setProductionSettings(prev => ({ ...prev, [item.id]: !prev[item.id as keyof typeof productionSettings] }))}
                          className={`w-12 h-6 rounded-full relative transition-all duration-300 ${productionSettings[item.id as keyof typeof productionSettings] ? 'bg-blue-600 shadow-inner' : 'bg-slate-200'}`}
                        >
                          <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm transition-all duration-300 ${productionSettings[item.id as keyof typeof productionSettings] ? 'right-1' : 'left-1'}`}></div>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right Column: Quality Gates */}
                <div className="bg-white rounded-[24px] border border-slate-200/60 shadow-sm p-8">
                  <div className="flex items-center gap-3 mb-8 pb-4 border-b border-slate-100">
                    <Target className="text-amber-500" size={20} />
                    <h3 className="font-bold text-[18px] text-slate-900 tracking-tight">Quality Gates</h3>
                  </div>

                  <div className="space-y-8">
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-[14px] font-bold text-slate-700">Inspection Frequency</span>
                        <span className="text-blue-600 font-bold text-[18px]">{productionSettings.inspectionFrequency} units</span>
                      </div>
                      <input 
                        type="range" 
                        min="10" 
                        max="200"
                        step="10"
                        value={productionSettings.inspectionFrequency}
                        onChange={(e) => setProductionSettings(prev => ({ ...prev, inspectionFrequency: parseInt(e.target.value) }))}
                        className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
                      />
                      <div className="flex justify-between text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                        <span>High Density</span>
                        <span>Low Density</span>
                      </div>
                    </div>

                    <div className="p-5 bg-blue-50/50 rounded-2xl border border-blue-100 relative overflow-hidden group">
                      <Quote size={40} className="absolute -right-2 -top-2 text-blue-100 opacity-50 rotate-12 group-hover:rotate-0 transition-transform duration-500" />
                      <p className="text-[13px] text-blue-900 font-medium italic relative z-10">
                        "Current threshold reduces defect probability by 12.4% relative to industry benchmarks."
                      </p>
                    </div>

                    <button className="w-full py-4 px-6 border-2 border-blue-100 text-blue-600 font-bold rounded-2xl hover:bg-blue-50 transition-all flex items-center justify-center gap-3 active:scale-[0.98]">
                      <History size={18} />
                      View Quality Logs
                    </button>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pb-12">
                {/* Order Dispatch Rules */}
                <div className="bg-white rounded-[24px] border border-slate-200/60 shadow-sm p-8">
                  <div className="flex items-center gap-3 mb-8 pb-4 border-b border-slate-100">
                    <Truck className="text-blue-600" size={20} />
                    <h3 className="font-bold text-[18px] text-slate-900 tracking-tight">Order Dispatch Rules</h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                    <div className="space-y-2">
                       <label className="block text-[12px] font-bold text-slate-900">Default Buffer Time (Min)</label>
                       <div className="relative group">
                          <input 
                            type="number" 
                            value={productionSettings.bufferTime}
                            onChange={(e) => setProductionSettings(prev => ({ ...prev, bufferTime: parseInt(e.target.value) }))}
                            className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-[14px] font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 transition-all" 
                          />
                          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium text-[13px]">min</span>
                       </div>
                       <p className="text-[11px] text-slate-400 font-medium">Cooldown between batch processing.</p>
                    </div>
                    <div className="space-y-2">
                       <label className="block text-[12px] font-bold text-slate-900">Batch Sizing</label>
                       <div className="relative group">
                          <input 
                            type="number" 
                            value={productionSettings.batchSizing}
                            onChange={(e) => setProductionSettings(prev => ({ ...prev, batchSizing: parseInt(e.target.value) }))}
                            className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-[14px] font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 transition-all" 
                          />
                          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium text-[13px]">units</span>
                       </div>
                       <p className="text-[11px] text-slate-400 font-medium">Optimal size for logistics throughput.</p>
                    </div>
                  </div>

                  <div className="p-5 bg-indigo-50/50 rounded-2xl border border-indigo-100 flex gap-4">
                     <Zap size={20} className="text-indigo-600 shrink-0" />
                     <div>
                        <div className="text-[10px] font-black uppercase tracking-widest text-indigo-400 mb-1">Optimization Hint</div>
                        <p className="text-[13px] text-indigo-900/80 font-medium leading-relaxed">
                           Increasing batch size above 150 units may cause congestion at Station 4-C based on current machine integration data.
                        </p>
                     </div>
                  </div>
                </div>

                {/* Live Flow Preview (The Simulation Card) */}
                <div className="rounded-[24px] overflow-hidden relative min-h-[340px] flex items-end p-8 group shadow-xl">
                  {/* Background Mock Simulation */}
                  <div className="absolute inset-0 bg-slate-900">
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070')] bg-cover bg-center opacity-30 group-hover:scale-110 transition-transform duration-700"></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/60 to-transparent"></div>
                    
                    {/* Animated Circuit lines (Simulated with CSS) */}
                    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
                      <div className="absolute top-1/4 left-0 w-full h-px bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.8)] animate-pulse"></div>
                      <div className="absolute top-1/2 left-0 w-full h-px bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.8)] animate-pulse" style={{ animationDelay: '1s' }}></div>
                      <div className="absolute top-3/4 left-0 w-full h-px bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.8)] animate-pulse" style={{ animationDelay: '2s' }}></div>
                    </div>
                  </div>

                  <div className="absolute top-6 right-6">
                     <div className="flex items-center gap-2 px-3 py-1 bg-green-500/20 backdrop-blur-md rounded-full border border-green-500/30">
                        <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-ping"></div>
                        <span className="text-[10px] font-black tracking-widest text-green-400 uppercase">Active Simulation</span>
                     </div>
                  </div>

                  <div className="relative z-10 w-full">
                     <div className="flex items-center gap-2 mb-2">
                        <Monitor size={14} className="text-blue-400" />
                        <span className="text-[11px] font-bold text-blue-400 uppercase tracking-[0.2em] leading-none">Live Flow Preview</span>
                     </div>
                     <h3 className="text-[24px] font-bold text-white tracking-tight mb-3">Dispatch Rule Impact</h3>
                     <p className="text-[14px] text-slate-300 font-medium leading-relaxed max-w-sm">
                        Visual simulation of throughput with current <span className="text-white font-bold">{productionSettings.bufferTime}min</span> buffer and <span className="text-white font-bold">{productionSettings.batchSizing} unit</span> batching. 
                        Predicted efficiency: <span className="text-green-400 font-bold">94.2%</span>.
                     </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'Machine Management' && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex flex-col md:flex-row gap-8"
            >
              {/* Internal Sidebar */}
              <div className="w-full md:w-64 shrink-0 space-y-6">
                <div className="bg-white rounded-2xl border border-slate-200/60 shadow-sm overflow-hidden p-2 space-y-1">
                  {[
                    { id: 'Maintenance Thresholds', icon: Thermometer },
                    { id: 'Machine Integration', icon: Wifi },
                    { id: 'Calibration Schedule', icon: History },
                    { id: 'Fleet Defaults', icon: Settings2 }
                  ].map((sub) => (
                    <button
                      key={sub.id}
                      onClick={() => setMachineSubTab(sub.id)}
                      className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-[13.5px] font-bold transition-all ${
                        machineSubTab === sub.id 
                          ? 'bg-blue-50 text-blue-700' 
                          : 'text-slate-500 hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <sub.icon size={16} className={machineSubTab === sub.id ? 'text-blue-600' : 'text-slate-400'} />
                        {sub.id}
                      </div>
                      {machineSubTab === sub.id && <ChevronRight size={14} />}
                    </button>
                  ))}
                </div>

                <div className="bg-white rounded-2xl border border-slate-200/60 shadow-sm p-4 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 border border-emerald-100">
                    <CheckCircle2 size={20} />
                  </div>
                  <div>
                    <h4 className="text-[13px] font-bold text-slate-900 leading-none mb-1">System Online</h4>
                    <p className="text-[11px] text-slate-500 font-medium">Last sync: 2 min ago</p>
                  </div>
                </div>
              </div>

              {/* Internal Content */}
              <div className="flex-1 space-y-6">
                <AnimatePresence mode="wait">
                  {machineSubTab === 'Maintenance Thresholds' && (
                    <motion.div
                      key="thresholds"
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      className="bg-white rounded-[24px] border border-slate-200/60 shadow-sm p-8"
                    >
                      <div className="flex items-center gap-3 mb-1">
                        <Thermometer className="text-amber-500" size={20} />
                        <h3 className="font-bold text-[18px] text-slate-900 tracking-tight">Maintenance Thresholds</h3>
                      </div>
                      <p className="text-[13px] text-slate-500 mb-8">Define environmental limits that will trigger automated critical alerts across the fleet.</p>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                        <div className="space-y-3">
                          <div className="flex items-center gap-1.5">
                            <label className="text-[13px] font-bold text-slate-700">Global Temperature Limit</label>
                            <Info size={14} className="text-slate-400 cursor-help" />
                          </div>
                          <div className="relative group">
                            <input 
                              type="number" 
                              value={machineSettings.tempLimit}
                              onChange={(e) => setMachineSettings(prev => ({ ...prev, tempLimit: parseInt(e.target.value) }))}
                              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-[15px] font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 focus:bg-white transition-all text-center" 
                            />
                            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-[13px]">°C</span>
                          </div>
                        </div>
                        <div className="space-y-3">
                          <label className="text-[13px] font-bold text-slate-700">Vibration Threshold</label>
                          <div className="relative group">
                            <input 
                              type="number" 
                              step="0.1"
                              value={machineSettings.vibrationThreshold}
                              onChange={(e) => setMachineSettings(prev => ({ ...prev, vibrationThreshold: parseFloat(e.target.value) }))}
                              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-[15px] font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 focus:bg-white transition-all text-center" 
                            />
                            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-[13px]">mm/s</span>
                          </div>
                        </div>
                      </div>

                      <div className="pt-8 border-t border-slate-100">
                        <h4 className="text-[13px] font-bold text-slate-900 uppercase tracking-widest mb-4">Alert Escalation Protocol</h4>
                        <div className="flex items-start gap-4">
                          <button 
                            onClick={() => setMachineSettings(prev => ({ ...prev, notifyManager: !prev.notifyManager }))}
                            className={`flex-shrink-0 mt-1 w-5 h-5 rounded border flex items-center justify-center transition-all ${machineSettings.notifyManager ? 'bg-blue-600 border-blue-600 text-white' : 'bg-white border-slate-300'}`}
                          >
                            {machineSettings.notifyManager && <CheckCircle2 size={12} className="stroke-[3]" />}
                          </button>
                          <div>
                            <div 
                              onClick={() => setMachineSettings(prev => ({ ...prev, notifyManager: !prev.notifyManager }))}
                              className="text-[14px] font-bold text-slate-900 mb-1 cursor-pointer"
                            >
                              Notify Shift Manager Automatically
                            </div>
                            <p className="text-[13px] text-slate-500 leading-relaxed font-medium">
                              Immediately page the active shift manager when limits exceed 90% capacity.
                            </p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {machineSubTab === 'Machine Integration' && (
                    <motion.div
                      key="integration"
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      className="bg-white rounded-[24px] border border-slate-200/60 shadow-sm p-8"
                    >
                      <div className="flex items-center gap-3 mb-1">
                        <Wifi className="text-blue-600" size={20} />
                        <h3 className="font-bold text-[18px] text-slate-900 tracking-tight">Machine Integration</h3>
                      </div>
                      <p className="text-[13px] text-slate-500 mb-8">Manage data streaming rates and automated status reporting for connected IoT devices.</p>

                      <div className="space-y-10">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-slate-50">
                          <div>
                            <h4 className="text-[14px] font-bold text-slate-900 mb-1">IoT Data Polling Frequency</h4>
                            <p className="text-[13px] text-slate-500 font-medium max-w-sm">Determine how often telemetry data is fetched. Higher frequency increases network load.</p>
                          </div>
                          <div className="relative min-w-[200px]">
                            <select 
                              value={machineSettings.pollingFrequency}
                              onChange={(e) => setMachineSettings(prev => ({ ...prev, pollingFrequency: e.target.value }))}
                              className="w-full pl-4 pr-10 py-3 bg-slate-50 border border-slate-200 rounded-xl text-[13px] font-bold text-slate-900 appearance-none cursor-pointer hover:bg-white transition-all"
                            >
                              <option>Every 1 Second</option>
                              <option>Every 5 Seconds</option>
                              <option>Every 10 Seconds</option>
                              <option>Every 30 Seconds</option>
                            </select>
                            <ChevronDown size={14} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" />
                          </div>
                        </div>

                        <div className="flex items-start justify-between gap-6">
                          <div>
                            <h4 className="text-[14px] font-bold text-slate-900 mb-1">Automated Status Reporting</h4>
                            <p className="text-[13px] text-slate-500 font-medium max-w-md leading-relaxed">
                              Allow machines to automatically shift their ERP state (Running/Error/Maintenance) based on sensor logic.
                            </p>
                          </div>
                          <div className="flex items-center gap-3 shrink-0">
                            <span className={`text-[12px] font-bold ${machineSettings.autoStatusReporting ? 'text-emerald-600' : 'text-slate-400'}`}>
                              {machineSettings.autoStatusReporting ? 'Active' : 'Inactive'}
                            </span>
                            <button 
                              onClick={() => setMachineSettings(prev => ({ ...prev, autoStatusReporting: !prev.autoStatusReporting }))}
                              className={`w-12 h-6 rounded-full relative transition-all duration-300 ${machineSettings.autoStatusReporting ? 'bg-emerald-500' : 'bg-slate-200'}`}
                            >
                              <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-all duration-300 ${machineSettings.autoStatusReporting ? 'right-0.5' : 'left-0.5'}`}></div>
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {machineSubTab === 'Calibration Schedule' && (
                    <motion.div
                      key="calibration"
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      className="bg-white rounded-[24px] border border-slate-200/60 shadow-sm p-8"
                    >
                      <div className="flex items-center gap-3 mb-1">
                        <History className="text-purple-600" size={20} />
                        <h3 className="font-bold text-[18px] text-slate-900 tracking-tight">Calibration Schedule</h3>
                      </div>
                      <p className="text-[13px] text-slate-500 mb-8">Maintain precision through scheduled diagnostic and mechanical calibrations.</p>

                      <div className="space-y-4">
                        <label className="text-[13px] font-bold text-slate-700">Standard Routine Interval</label>
                        <div className="relative">
                          <select 
                            value={machineSettings.calibrationInterval}
                            onChange={(e) => setMachineSettings(prev => ({ ...prev, calibrationInterval: e.target.value }))}
                            className="w-full pl-4 pr-10 py-3 bg-slate-50 border border-slate-200 rounded-xl text-[14px] font-bold text-slate-900 appearance-none cursor-pointer hover:bg-white transition-all"
                          >
                            <option>Every 30 Days (Monthly)</option>
                            <option>Every 90 Days (Quarterly)</option>
                            <option>Every 180 Days (Bi-Annually)</option>
                            <option>Every 365 Days (Annually)</option>
                          </select>
                          <ChevronDown size={14} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" />
                        </div>
                        <p className="text-[13px] text-slate-500 font-medium">Applies to all Class A and B machinery unless overridden.</p>
                      </div>
                    </motion.div>
                  )}

                  {machineSubTab === 'Fleet Defaults' && (
                    <motion.div
                      key="defaults"
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      className="bg-white rounded-[24px] border border-slate-200/60 shadow-sm p-16 flex flex-col items-center text-center"
                    >
                      <div className="p-4 bg-slate-50 rounded-[28px] border border-slate-100 mb-6">
                        <Settings2 size={40} className="text-slate-300" />
                      </div>
                      <h4 className="text-[18px] font-bold text-slate-900 mb-2">Fleet Defaults</h4>
                      <p className="text-[14px] text-slate-500 max-w-sm">Configure baseline settings for new machines added to the network.</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          )}

          {activeTab === 'Inventory Control' && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-6xl">
              {/* Header inside tab */}
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4">
                <div>
                  <h2 className="text-[24px] font-bold text-slate-900 tracking-tight">Inventory & Supplier Configuration</h2>
                  <p className="text-[14px] text-slate-500">Manage stock thresholds, automated procurement rules, and supplier directory details.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                 {/* Top Left: Stock Management Thresholds (Col span 2) */}
                 <div className="lg:col-span-2 bg-white rounded-[24px] border border-slate-200/60 shadow-sm p-8">
                    <div className="flex items-center gap-3 mb-8 pb-4 border-b border-slate-100">
                       <LineChart className="text-blue-600" size={20} />
                       <h3 className="font-bold text-[18px] text-slate-900 tracking-tight">Stock Management Thresholds</h3>
                    </div>
                    
                    <div className="space-y-8">
                       <div className="space-y-4">
                          <div className="flex justify-between items-center text-[10px] font-bold tracking-widest text-slate-400 uppercase">
                             <span>Low Stock Alert Percentage</span>
                          </div>
                          <div className="flex items-center gap-4">
                            <input 
                              type="range" 
                              min="0" 
                              max="100"
                              value={inventorySettings.lowStockAlertPct}
                              onChange={(e) => setInventorySettings({...inventorySettings, lowStockAlertPct: parseInt(e.target.value)})}
                              className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
                            />
                            <span className="font-bold text-slate-900 text-[14px]">{inventorySettings.lowStockAlertPct}%</span>
                          </div>
                          <p className="text-[12px] text-slate-500 mt-2">Alert triggered when stock falls below this capacity percentage.</p>
                       </div>

                       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                         <div className="space-y-2">
                            <label className="block text-[10px] font-bold tracking-widest text-slate-400 uppercase">Critical Stock Level (Units)</label>
                            <input 
                              type="number" 
                              value={inventorySettings.criticalStockUnits}
                              onChange={(e) => setInventorySettings({...inventorySettings, criticalStockUnits: parseInt(e.target.value)})}
                              className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-[14px] font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 transition-all border-l-4 border-l-transparent" 
                            />
                         </div>
                         <div className="space-y-2">
                            <label className="block text-[10px] font-bold tracking-widest text-slate-400 uppercase">Default Lead Time (Days)</label>
                            <input 
                              type="number" 
                              value={inventorySettings.defaultLeadTimeDays}
                              onChange={(e) => setInventorySettings({...inventorySettings, defaultLeadTimeDays: parseInt(e.target.value)})}
                              className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-[14px] font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 transition-all border-l-4 border-l-transparent" 
                            />
                         </div>
                       </div>
                    </div>
                 </div>

                 {/* Top Right: Storage Config */}
                 <div className="bg-white rounded-[24px] border border-slate-200/60 shadow-sm p-8">
                    <div className="flex items-center gap-3 mb-8 pb-4 border-b border-slate-100">
                       <Home className="text-blue-600" size={20} />
                       <h3 className="font-bold text-[18px] text-slate-900 tracking-tight">Storage Config</h3>
                    </div>

                    <div className="space-y-8">
                       <div className="flex items-start justify-between gap-4">
                          <div>
                            <div className="text-[14px] font-bold text-slate-900 mb-0.5">Multi-Warehouse Tracking</div>
                            <div className="text-[12px] text-slate-500 font-medium leading-tight">Enable distribution across sites</div>
                          </div>
                          <button 
                            onClick={() => setInventorySettings({...inventorySettings, multiWarehouseTracking: !inventorySettings.multiWarehouseTracking})}
                            className={`w-12 h-6 flex-shrink-0 rounded-full relative transition-all duration-300 ${inventorySettings.multiWarehouseTracking ? 'bg-emerald-500 shadow-inner' : 'bg-slate-200'}`}
                          >
                            <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm transition-all duration-300 ${inventorySettings.multiWarehouseTracking ? 'right-1' : 'left-1'}`}></div>
                          </button>
                       </div>

                       <div className="space-y-2">
                          <label className="block text-[10px] font-bold tracking-widest text-slate-400 uppercase">Default Unit of Measurement</label>
                          <div className="relative">
                             <select 
                               value={inventorySettings.defaultUoM}
                               onChange={(e) => setInventorySettings({...inventorySettings, defaultUoM: e.target.value})}
                               className="w-full pl-4 pr-10 py-3 bg-white border border-slate-200 rounded-xl text-[13px] font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 transition-all appearance-none cursor-pointer"
                             >
                               <option>Metric (kg, L, m)</option>
                               <option>Imperial (lbs, gal, ft)</option>
                               <option>Units (pcs, boxes)</option>
                             </select>
                             <ChevronDown size={14} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                          </div>
                       </div>
                    </div>
                 </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                 {/* Bottom Left: Procurement */}
                 <div className="bg-white rounded-[24px] border border-slate-200/60 shadow-sm p-8">
                    <div className="flex items-center gap-3 mb-8 pb-4 border-b border-slate-100">
                       <RefreshCw className="text-blue-600" size={20} />
                       <h3 className="font-bold text-[18px] text-slate-900 tracking-tight">Procurement</h3>
                    </div>

                    <div className="space-y-8">
                       <div className="flex items-start justify-between gap-4">
                          <div>
                            <div className="text-[14px] font-bold text-slate-900 mb-0.5">Auto-Generate POs</div>
                            <div className="text-[12px] text-slate-500 font-medium leading-tight">Draft POs at low stock</div>
                          </div>
                          <button 
                            onClick={() => setInventorySettings({...inventorySettings, autoGeneratePOs: !inventorySettings.autoGeneratePOs})}
                            className={`w-12 h-6 flex-shrink-0 rounded-full relative transition-all duration-300 ${inventorySettings.autoGeneratePOs ? 'bg-blue-600 shadow-inner' : 'bg-slate-200'}`}
                          >
                            <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm transition-all duration-300 ${inventorySettings.autoGeneratePOs ? 'right-1' : 'left-1'}`}></div>
                          </button>
                       </div>

                       <div className="space-y-2">
                          <label className="block text-[10px] font-bold tracking-widest text-slate-400 uppercase">Supplier Prioritization</label>
                          <div className="relative">
                             <select 
                               value={inventorySettings.supplierPrioritization}
                               onChange={(e) => setInventorySettings({...inventorySettings, supplierPrioritization: e.target.value})}
                               className="w-full pl-4 pr-10 py-3 bg-white border border-slate-200 rounded-xl text-[13px] font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 transition-all appearance-none cursor-pointer"
                             >
                               <option>Lowest Cost First</option>
                               <option>Fastest Delivery</option>
                               <option>Highest Rating</option>
                             </select>
                             <ChevronDown size={14} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                          </div>
                       </div>
                    </div>
                 </div>

                 {/* Bottom Right: Supplier Directory Management (Col span 2) */}
                 <div className="lg:col-span-2 bg-white rounded-[24px] border border-slate-200/60 shadow-sm p-8 flex flex-col">
                    <div className="flex items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-100">
                       <div className="flex items-center gap-3">
                         <BookUser className="text-blue-600" size={20} />
                         <h3 className="font-bold text-[18px] text-slate-900 tracking-tight">Supplier Directory Management</h3>
                       </div>
                       <button className="flex items-center gap-1.5 text-blue-600 hover:text-blue-700 font-bold text-[13px] transition-colors">
                          <Plus size={16} />
                          Add Supplier
                       </button>
                    </div>

                    <div className="overflow-x-auto flex-1">
                       <table className="w-full text-left border-collapse">
                          <thead>
                             <tr>
                                <th className="py-3 px-4 text-[10px] font-bold tracking-widest text-slate-400 uppercase whitespace-nowrap">Supplier Name</th>
                                <th className="py-3 px-4 text-[10px] font-bold tracking-widest text-slate-400 uppercase whitespace-nowrap">Primary Category</th>
                                <th className="py-3 px-4 text-[10px] font-bold tracking-widest text-slate-400 uppercase whitespace-nowrap">Rating</th>
                                <th className="py-3 px-4 text-[10px] font-bold tracking-widest text-slate-400 uppercase whitespace-nowrap">Contract Status</th>
                                <th className="py-3 px-4 text-[10px] font-bold tracking-widest text-slate-400 uppercase whitespace-nowrap text-right">Action</th>
                             </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                             <tr className="hover:bg-slate-50/50 transition-colors">
                                <td className="py-4 px-4 font-bold text-slate-900 text-[13px]">Global Steel Co.</td>
                                <td className="py-4 px-4 text-slate-500 text-[13px]">Raw Materials</td>
                                <td className="py-4 px-4">
                                   <div className="flex items-center gap-0.5 text-amber-500">
                                      <Star size={12} className="fill-current" /><Star size={12} className="fill-current" /><Star size={12} className="fill-current" /><Star size={12} className="fill-current" /><Star size={12} className="fill-current text-slate-200" />
                                   </div>
                                </td>
                                <td className="py-4 px-4">
                                   <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-bold bg-emerald-50 text-emerald-600 border border-emerald-100">Active</span>
                                </td>
                                <td className="py-4 px-4 text-right">
                                   <button className="text-slate-400 hover:text-slate-900 transition-colors"><ChevronDown size={16} className="-rotate-90" /></button>
                                </td>
                             </tr>
                             <tr className="hover:bg-slate-50/50 transition-colors">
                                <td className="py-4 px-4 font-bold text-slate-900 text-[13px]">Precision Parts Ltd.</td>
                                <td className="py-4 px-4 text-slate-500 text-[13px]">Machined Components</td>
                                <td className="py-4 px-4">
                                   <div className="flex items-center gap-0.5 text-amber-500">
                                      <Star size={12} className="fill-current" /><Star size={12} className="fill-current" /><Star size={12} className="fill-current" /><Star size={12} className="fill-current" /><Star size={12} className="fill-current text-slate-200" />
                                   </div>
                                </td>
                                <td className="py-4 px-4">
                                   <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-bold bg-orange-50 text-orange-600 border border-orange-100">Under Review</span>
                                </td>
                                <td className="py-4 px-4 text-right">
                                   <button className="text-slate-400 hover:text-slate-900 transition-colors"><ChevronDown size={16} className="-rotate-90" /></button>
                                </td>
                             </tr>
                          </tbody>
                       </table>
                    </div>
                 </div>
              </div>
            </div>
          )}

          {activeTab === 'Network & IoT' && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              {/* Header inside tab */}
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4">
                <div>
                  <h2 className="text-[24px] font-bold text-slate-900 tracking-tight">Network Configuration</h2>
                  <p className="text-[14px] text-slate-500">Manage your primary factory gateway and DNS settings.</p>
                </div>
                <button 
                  onClick={handleScanDevices}
                  disabled={isScanning}
                  className={`flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20 text-[14px] ${isScanning ? 'opacity-70 cursor-not-allowed' : ''}`}
                >
                  <Wifi size={18} className={isScanning ? 'animate-pulse' : ''} />
                  {isScanning ? 'Scanning Network...' : 'Scan for new IoT Devices'}
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Left Column */}
                <div className="space-y-8">
                  {/* IPv4 Settings */}
                  <div className="bg-white rounded-[24px] border border-slate-200/60 shadow-sm overflow-hidden p-8">
                    <h3 className="font-bold text-[18px] text-slate-900 mb-8 pb-4 border-b border-slate-50">IPv4 Settings</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                      <div className="space-y-2">
                        <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Primary Gateway IP</label>
                        <input 
                          type="text" 
                          value={networkSettings.gatewayIp}
                          onChange={(e) => setNetworkSettings({...networkSettings, gatewayIp: e.target.value})}
                          className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-[14px] font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 transition-all font-mono" 
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">DNS Server</label>
                        <input 
                          type="text" 
                          value={networkSettings.dnsServer}
                          onChange={(e) => setNetworkSettings({...networkSettings, dnsServer: e.target.value})}
                          className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-[14px] font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 transition-all font-mono" 
                        />
                      </div>
                    </div>
                    <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-between">
                       <div>
                          <div className="text-[14px] font-bold text-slate-900">Static IP Assignment</div>
                          <div className="text-[12px] text-slate-500 font-medium">Require static IP mapping for all new IoT devices</div>
                       </div>
                       <button 
                        onClick={() => setNetworkSettings({...networkSettings, staticIp: !networkSettings.staticIp})}
                        className={`w-12 h-6 rounded-full relative transition-all duration-300 ${networkSettings.staticIp ? 'bg-blue-600 shadow-inner' : 'bg-slate-200'}`}
                       >
                         <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm transition-all duration-300 ${networkSettings.staticIp ? 'right-1' : 'left-1'}`}></div>
                       </button>
                    </div>
                  </div>

                  {/* Connection Security */}
                  <div className="bg-white rounded-[24px] border border-slate-200/60 shadow-sm overflow-hidden p-8">
                    <div className="flex items-center gap-2 mb-8 pb-4 border-b border-slate-50">
                       <Lock size={18} className="text-slate-400" />
                       <h3 className="font-bold text-[18px] text-slate-900">Connection Security</h3>
                    </div>
                    <div className="space-y-6">
                      {[
                        { id: 'mqttEncryption', label: 'Enable MQTT Encryption', desc: 'Use TLS v1.3 for all MQTT broker communications' },
                        { id: 'sslVerification', label: 'SSL Certificate Verification', desc: 'Require valid CA signed certificates from edge devices' },
                        { id: 'rotateKeys', label: 'Rotate API Keys', desc: 'Automatically generate new integration keys every 30 days' }
                      ].map((item) => (
                        <div key={item.id} className="flex items-center justify-between">
                          <div>
                            <div className="text-[14px] font-bold text-slate-900">{item.label}</div>
                            <div className="text-[13px] text-slate-500 font-medium">{item.desc}</div>
                          </div>
                          <button 
                            onClick={() => setNetworkSettings({...networkSettings, [item.id]: !networkSettings[item.id as keyof typeof networkSettings]})}
                            className={`w-12 h-6 rounded-full relative transition-all duration-300 ${networkSettings[item.id as keyof typeof networkSettings] ? 'bg-blue-600 shadow-inner' : 'bg-slate-200'}`}
                          >
                            <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm transition-all duration-300 ${networkSettings[item.id as keyof typeof networkSettings] ? 'right-1' : 'left-1'}`}></div>
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Column */}
                <div className="space-y-8">
                   {/* IoT Data Polling */}
                   <div className="bg-white rounded-[24px] border border-slate-200/60 shadow-sm overflow-hidden p-8">
                      <h3 className="font-bold text-[18px] text-slate-900 mb-8">IoT Data Polling</h3>
                      <div className="space-y-8">
                         <div className="space-y-2">
                            <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Polling Frequency</label>
                            <div className="relative">
                               <select 
                                 value={networkSettings.pollingFrequency}
                                 onChange={(e) => setNetworkSettings({...networkSettings, pollingFrequency: e.target.value})}
                                 className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-[14px] font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 transition-all appearance-none cursor-pointer"
                               >
                                  <option>Every 1s</option>
                                  <option>Every 5s</option>
                                  <option>Every 10s</option>
                                  <option>Every 30s</option>
                               </select>
                               <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                            </div>
                         </div>
                         <div className="space-y-4">
                            <div className="flex justify-between items-center text-[11px] font-bold tracking-widest text-slate-400 uppercase">
                               <span>Buffer Size</span>
                               <span className="text-blue-600">{networkSettings.bufferSize} MB</span>
                            </div>
                            <input 
                              type="range" 
                              min="128" 
                              max="4096" 
                              step="128"
                              value={networkSettings.bufferSize}
                              onChange={(e) => setNetworkSettings({...networkSettings, bufferSize: parseInt(e.target.value)})}
                              className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
                            />
                            <div className="flex justify-between text-[11px] font-bold text-slate-400">
                               <span>128MB</span>
                               <span>4GB</span>
                            </div>
                         </div>
                      </div>
                   </div>

                   {/* Automated Reporting */}
                   <div className="bg-white rounded-[24px] border border-slate-200/60 shadow-sm overflow-hidden p-8">
                      <div className="flex items-center gap-2 mb-8">
                         <FileText size={18} className="text-slate-400" />
                         <h3 className="font-bold text-[18px] text-slate-900">Automated Reporting</h3>
                      </div>
                      <div className="space-y-6 mb-8">
                         <div className="flex items-start gap-3">
                            <button 
                              onClick={() => setNetworkSettings({...networkSettings, pushStatus: !networkSettings.pushStatus})}
                              className={`mt-1 flex-shrink-0 w-5 h-5 rounded border flex items-center justify-center transition-all ${networkSettings.pushStatus ? 'bg-blue-600 border-blue-600 text-white' : 'bg-white border-slate-300'}`}
                            >
                               {networkSettings.pushStatus && <CheckCircle2 size={12} className="stroke-[3]" />}
                            </button>
                            <div onClick={() => setNetworkSettings({...networkSettings, pushStatus: !networkSettings.pushStatus})} className="cursor-pointer">
                               <div className="text-[14px] font-bold text-slate-900 mb-0.5">Push status changes to ERP</div>
                               <div className="text-[12px] text-slate-500 font-medium">Sync machine states immediately</div>
                            </div>
                         </div>
                         <div className="flex items-start gap-3">
                            <button 
                              onClick={() => setNetworkSettings({...networkSettings, logErrors: !networkSettings.logErrors})}
                              className={`mt-1 flex-shrink-0 w-5 h-5 rounded border flex items-center justify-center transition-all ${networkSettings.logErrors ? 'bg-blue-600 border-blue-600 text-white' : 'bg-white border-slate-300'}`}
                            >
                               {networkSettings.logErrors && <CheckCircle2 size={12} className="stroke-[3]" />}
                            </button>
                            <div onClick={() => setNetworkSettings({...networkSettings, logErrors: !networkSettings.logErrors})} className="cursor-pointer">
                               <div className="text-[14px] font-bold text-slate-900 mb-0.5">Log local connection errors</div>
                               <div className="text-[12px] text-slate-500 font-medium">Keep detailed offline logs for support</div>
                            </div>
                         </div>
                      </div>
                      <button className="w-full py-3 bg-white border border-slate-200 text-slate-600 font-bold rounded-xl hover:bg-slate-50 transition-all text-[13px]">
                         View Diagnostic Logs
                      </button>
                   </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'Notifications' && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-5xl">
              {/* Notification Channels */}
              <div className="bg-white rounded-[24px] border border-slate-200/60 shadow-sm overflow-hidden p-8">
                <div className="flex items-center gap-3 mb-8 pb-4 border-b border-slate-50">
                  <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                    <Megaphone size={18} />
                  </div>
                  <h3 className="font-bold text-[18px] text-slate-900 tracking-tight">Notification Channels</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {[
                    { id: 'email', label: 'Email', desc: 'Detailed reports', icon: Mail, active: channels.email },
                    { id: 'sms', label: 'SMS', desc: 'Urgent alerts', icon: Smartphone, active: channels.sms },
                    { id: 'inApp', label: 'In-App', desc: 'Real-time updates', icon: Bell, active: channels.inApp }
                  ].map((item) => (
                    <div key={item.id} className="p-6 bg-slate-50/50 rounded-2xl border border-slate-100 flex items-center justify-between group hover:bg-white hover:shadow-md transition-all duration-300">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-white border border-slate-100 flex items-center justify-center text-slate-400 group-hover:text-blue-600 transition-colors">
                          <item.icon size={20} />
                        </div>
                        <div>
                          <div className="text-[14px] font-bold text-slate-900 leading-tight">{item.label}</div>
                          <div className="text-[12px] text-slate-400 font-medium">{item.desc}</div>
                        </div>
                      </div>
                      <button 
                        onClick={() => setChannels({...channels, [item.id]: !item.active})}
                        className={`w-10 h-5 rounded-full relative transition-all duration-300 ${item.active ? 'bg-blue-600 shadow-inner' : 'bg-slate-300'}`}
                      >
                        <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow-sm transition-all duration-300 flex items-center justify-center ${item.active ? 'right-0.5' : 'left-0.5'}`}>
                           {item.active && <div className="w-1.5 h-1.5 bg-blue-600 rounded-full" />}
                        </div>
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* System Alerts */}
                <div className="bg-white rounded-[24px] border border-slate-200/60 shadow-sm overflow-hidden p-8">
                   <div className="flex items-center gap-3 mb-8 pb-4 border-b border-slate-50">
                      <AlertTriangle className="text-red-500" size={18} />
                      <h3 className="font-bold text-[18px] text-slate-900 tracking-tight">System Alerts</h3>
                   </div>
                   <div className="space-y-6">
                      {[
                        { id: 'critical', title: 'Critical Machine Failure', desc: 'Immediate notification on unrecoverable faults.', value: systemAlerts.critical },
                        { id: 'delays', title: 'Production Delays', desc: 'Alerts when throughput drops below 80%.', value: systemAlerts.delays },
                        { id: 'inventory', title: 'Inventory Thresholds', desc: 'Warnings for raw material shortages.', value: systemAlerts.inventory }
                      ].map((alert) => (
                        <div key={alert.id} className="flex items-center justify-between gap-4">
                           <div className="flex-1">
                              <h4 className="font-bold text-[14px] text-slate-900">{alert.title}</h4>
                              <p className="text-[12px] text-slate-500 max-w-[200px]">{alert.desc}</p>
                           </div>
                           <div className="relative">
                              <select 
                                value={alert.value}
                                onChange={(e) => setSystemAlerts({...systemAlerts, [alert.id]: e.target.value})}
                                className="pl-4 pr-10 py-2 bg-slate-50 border border-slate-200 rounded-xl text-[12px] font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 transition-all appearance-none cursor-pointer"
                              >
                                 <option>All Channels</option>
                                 <option>Email & In-App</option>
                                 <option>Email Only</option>
                                 <option>In-App Only</option>
                              </select>
                              <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                           </div>
                        </div>
                      ))}
                   </div>
                </div>

                <div className="space-y-8">
                   {/* Quiet Hours */}
                   <div className="bg-white rounded-[24px] border border-slate-200/60 shadow-sm overflow-hidden p-8">
                      <div className="flex items-center gap-3 mb-4">
                         <Moon className="text-indigo-500" size={18} />
                         <h3 className="font-bold text-[18px] text-slate-900 tracking-tight">Quiet Hours</h3>
                      </div>
                      <p className="text-[13px] text-slate-500 mb-6">Suppress non-critical notifications during these times.</p>
                      <div className="flex items-center gap-4 mb-6">
                         <div className="flex-1 space-y-2">
                           <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Start Time</label>
                           <div className="relative">
                              <input 
                                type="text" 
                                value={quietHours.start}
                                onChange={(e) => setQuietHours({...quietHours, start: e.target.value})}
                                className="w-full pl-4 pr-10 py-3 bg-slate-50 border border-slate-200 rounded-xl text-[14px] font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/10"
                              />
                              <Clock3 size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" />
                           </div>
                         </div>
                         <div className="pt-6 font-bold text-slate-300 text-[14px]">to</div>
                         <div className="flex-1 space-y-2">
                           <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">End Time</label>
                           <div className="relative">
                              <input 
                                type="text" 
                                value={quietHours.end}
                                onChange={(e) => setQuietHours({...quietHours, end: e.target.value})}
                                className="w-full pl-4 pr-10 py-3 bg-slate-50 border border-slate-200 rounded-xl text-[14px] font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/10"
                              />
                              <Clock3 size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" />
                           </div>
                         </div>
                      </div>
                      <div className="flex items-center gap-3 p-4 bg-indigo-50/50 border border-indigo-100 rounded-2xl">
                         <button 
                           onClick={() => setQuietHours({...quietHours, bypassCritical: !quietHours.bypassCritical})}
                           className={`flex-shrink-0 w-5 h-5 rounded border flex items-center justify-center transition-all ${quietHours.bypassCritical ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm' : 'bg-white border-slate-300'}`}
                         >
                            {quietHours.bypassCritical && <CheckCircle2 size={12} className="stroke-[3]" />}
                         </button>
                         <span onClick={() => setQuietHours({...quietHours, bypassCritical: !quietHours.bypassCritical})} className="text-[13px] font-bold text-indigo-900 cursor-pointer">Allow critical failure alerts to bypass quiet hours.</span>
                      </div>
                   </div>

                   {/* Maintenance Reminders */}
                   <div className="bg-white rounded-[24px] border border-slate-200/60 shadow-sm overflow-hidden p-8">
                      <div className="flex items-center gap-3 mb-6">
                         <div className="p-2 bg-amber-50 text-amber-600 rounded-lg">
                           <Wrench size={18} />
                         </div>
                         <h3 className="font-bold text-[18px] text-slate-900 tracking-tight">Maintenance Reminders</h3>
                      </div>
                      <div className="flex items-center justify-between">
                         <span className="text-[14px] font-bold text-slate-500">Reminder Frequency</span>
                         <div className="relative">
                            <select 
                              value={reminderFrequency}
                              onChange={(e) => setReminderFrequency(e.target.value)}
                              className="pl-4 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-[13px] font-bold text-slate-900 appearance-none cursor-pointer border-r-8 border-transparent"
                            >
                               <option>Daily</option>
                               <option>Weekly</option>
                               <option>Monthly</option>
                            </select>
                            <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                         </div>
                      </div>
                   </div>
                </div>
              </div>

              {/* Escalation Rules */}
              <div className="bg-white rounded-[24px] border border-slate-200/60 shadow-sm overflow-hidden p-8">
                 <div className="flex items-center gap-3 mb-4 pb-4 border-b border-slate-100">
                    <Users className="text-blue-600" size={18} />
                    <h3 className="font-bold text-[18px] text-slate-900 tracking-tight">Escalation Rules</h3>
                 </div>
                 <p className="text-[13px] text-slate-500 mb-8 leading-relaxed">Define how long a critical alert remains unacknowledged before it is escalated to higher management.</p>
                 
                 <div className="space-y-4 mb-8">
                    {escalationRules.map((rule, idx) => (
                      <div key={rule.id} className="grid grid-cols-1 md:grid-cols-3 gap-6 p-4 bg-slate-50 rounded-2xl border border-slate-100 items-end animate-in slide-in-from-left-4 duration-300" style={{ animationDelay: `${idx * 100}ms` }}>
                        <div className="space-y-2">
                           <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Condition</label>
                           <div className="relative">
                              <select className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-[13px] font-bold text-slate-900 appearance-none">
                                 <option>{rule.condition}</option>
                              </select>
                              <ChevronDown size={14} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                           </div>
                        </div>
                        <div className="space-y-2">
                           <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Time Delay (Minutes)</label>
                           <input type="number" defaultValue={rule.delay} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-[13px] font-bold text-slate-900" />
                        </div>
                        <div className="space-y-2">
                           <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Escalate To</label>
                           <div className="relative">
                              <select className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-[13px] font-bold text-slate-900 appearance-none">
                                 <option>{rule.target}</option>
                                 <option>Factory Manager</option>
                                 <option>Technical Director</option>
                              </select>
                              <ChevronDown size={14} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                           </div>
                        </div>
                      </div>
                    ))}
                 </div>

                 <button 
                  onClick={addEscalationRule}
                  className="flex items-center gap-2 text-blue-600 font-bold text-[14px] px-4 py-2 hover:bg-blue-50 rounded-xl transition-all"
                 >
                    <Plus size={18} />
                    Add Escalation Rule
                 </button>
              </div>
            </div>
          )}

          {activeTab !== 'General Settings' && activeTab !== 'User Profile & Security' && activeTab !== 'Appearance' && activeTab !== 'Production & Workflow' && activeTab !== 'Machine Management' && activeTab !== 'Inventory Control' && activeTab !== 'Network & IoT' && activeTab !== 'Notifications' && (
             <div className="bg-white rounded-[24px] border border-slate-200/60 shadow-sm p-16 flex flex-col items-center justify-center text-center animate-in zoom-in duration-300">
                <div className="w-20 h-20 bg-slate-50 rounded-3xl flex items-center justify-center mb-6 ring-1 ring-slate-100">
                  <Sliders size={32} className="text-slate-300" />
                </div>
                <h3 className="text-[22px] font-bold text-slate-900 mb-2">{activeTab}</h3>
                <p className="text-[14px] text-slate-500 max-w-sm mb-8 leading-relaxed">This section is currently under development. Advanced configuration options will be available in the next system update.</p>
                <div className="flex items-center gap-2 px-4 py-2 bg-slate-50 rounded-full border border-slate-100">
                   <Lock size={14} className="text-slate-400" />
                   <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Awaiting Protocol Authorization</span>
                </div>
             </div>
          )}

        </div>
      </div>
    </PageWrapper>
  );
}
