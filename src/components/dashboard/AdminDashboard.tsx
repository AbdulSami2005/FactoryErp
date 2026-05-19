import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Activity, 
  ShieldAlert, 
  Users, 
  ServerCrash, 
  AlertTriangle,
  CheckCircle2,
  Lock,
  ArrowUpRight,
  UserPlus
} from 'lucide-react';
import PageWrapper from '../layout/PageWrapper';
import { useAuth } from '../../context/AuthContext';
import { db } from '../../lib/firebase';
import { collection, onSnapshot, query, orderBy, limit } from 'firebase/firestore';

export default function AdminDashboard() {
  const { profile } = useAuth();
  const [userCount, setUserCount] = useState(0);
  const [inviteCount, setInviteCount] = useState(0);
  const [securityEvents, setSecurityEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 1. Listen for User Count
    const unsubscribeUsers = onSnapshot(collection(db, 'users'), (snapshot) => {
      setUserCount(snapshot.size);
      setLoading(false);
    });

    // 2. Listen for Invite Count
    const unsubscribeInvites = onSnapshot(collection(db, 'invites'), (snapshot) => {
      setInviteCount(snapshot.size);
    });

    // 3. Listen for Security Logs (Last 10)
    const logsQuery = query(collection(db, 'security_logs'), orderBy('timestamp', 'desc'), limit(10));
    const unsubscribeLogs = onSnapshot(logsQuery, (snapshot) => {
      const logs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setSecurityEvents(logs);
    });

    return () => {
      unsubscribeUsers();
      unsubscribeInvites();
      unsubscribeLogs();
    };
  }, []);

  const METRICS = [
    { id: 'active_sessions', label: 'Active Node Sessions', value: userCount.toString(), trend: '+0%', icon: Users, color: 'text-blue-600', bg: 'bg-blue-100', dot: 'bg-blue-500' },
    { id: 'security_score', label: 'Network Security Score', value: '98/100', trend: 'Stable', icon: ShieldAlert, color: 'text-emerald-600', bg: 'bg-emerald-100', dot: 'bg-emerald-500' },
    { id: 'pending_invites', label: 'Pending Invitations', value: inviteCount.toString(), trend: 'Active', icon: UserPlus, color: 'text-amber-600', bg: 'bg-amber-100', dot: 'bg-amber-500' },
    { id: 'server_health', label: 'Identity Server Health', value: '99.9%', trend: 'Optimal', icon: Activity, color: 'text-purple-600', bg: 'bg-purple-100', dot: 'bg-purple-500' },
  ];

  const formatTimestamp = (ts: any) => {
    if (!ts) return 'Unknown';
    try {
      const date = new Date(ts);
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } catch (e) {
      return 'Recent';
    }
  };

  return (
    <PageWrapper>
      <div className="flex items-center gap-4 mb-8">
        <div className="w-14 h-14 bg-slate-900 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-black/10 shrink-0">
          <Activity size={28} className="stroke-[2.5]" />
        </div>
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            Administrator Dashboard
          </h1>
          <p className="text-slate-500 font-medium">System health, high-level user activity, and security events overview.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {METRICS.map((metric, i) => {
          const Icon = metric.icon;
          return (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              key={metric.id} 
              className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm relative overflow-hidden group"
            >
              <div className="flex justify-between items-start mb-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${metric.bg} ${metric.color}`}>
                  <Icon size={24} strokeWidth={2.5} />
                </div>
                <span className="text-xs font-bold text-slate-400 bg-slate-100 px-2.5 py-1 rounded-md">{metric.trend}</span>
              </div>
              <h3 className="text-3xl font-black text-slate-900 tracking-tight mb-1">{metric.value}</h3>
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${metric.dot}`}></div>
                <p className="text-sm font-bold text-slate-500">{metric.label}</p>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Security Events */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
            <div>
              <h2 className="text-[16px] font-black text-slate-900 tracking-tight">Recent Security Events</h2>
              <p className="text-xs font-bold text-slate-500 mt-0.5">Monitoring identity and access telemetry</p>
            </div>
            <button className="text-[11px] font-black text-blue-600 uppercase tracking-widest hover:text-blue-700 bg-blue-50 px-3 py-1.5 rounded-lg transition-colors">
              View Log
            </button>
          </div>
          <div className="p-0 overflow-y-auto min-h-[300px] max-h-[400px]">
            {securityEvents.length === 0 ? (
              <div className="p-12 text-center text-slate-400">
                <ShieldAlert className="mx-auto mb-3 opacity-20" size={48} />
                <p className="text-sm font-medium">No security events recorded yet.</p>
              </div>
            ) : securityEvents.map((event, i) => (
              <div key={event.id} className="p-4 border-b border-slate-100 flex items-start gap-4 hover:bg-slate-50 transition-colors">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 mt-1
                  ${event.type === 'warning' ? 'bg-amber-100 text-amber-600' : 
                    event.type === 'danger' ? 'bg-red-100 text-red-600' : 
                    'bg-emerald-100 text-emerald-600'}
                `}>
                  {event.type === 'danger' ? <ServerCrash size={18} strokeWidth={2.5}/> :
                   event.type === 'warning' ? <AlertTriangle size={18} strokeWidth={2.5}/> :
                   <CheckCircle2 size={18} strokeWidth={2.5}/>}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-sm font-bold text-slate-900 truncate">{event.event}</p>
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest shrink-0 whitespace-nowrap ml-2">
                       {formatTimestamp(event.timestamp)}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1 text-xs">
                    <span className="text-slate-600 font-medium truncate max-w-[200px]">Target: {event.target || 'System'}</span>
                    {event.ip && <span className="text-slate-400 font-mono tracking-tight bg-slate-100 px-2 py-0.5 rounded">IP: {event.ip}</span>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* System Health */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
            <div>
              <h2 className="text-[16px] font-black text-slate-900 tracking-tight">System Infrastructure Health</h2>
              <p className="text-xs font-bold text-slate-500 mt-0.5">Real-time deployment status</p>
            </div>
            <Activity className="text-emerald-500" size={20} />
          </div>
          <div className="p-6 space-y-6 flex-1">
            
            <div>
              <div className="flex justify-between items-end mb-2">
                <span className="text-xs font-black text-slate-700 uppercase tracking-widest">Authentication Services</span>
                <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100">Operational</span>
              </div>
              <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500 w-full"></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-end mb-2">
                <span className="text-xs font-black text-slate-700 uppercase tracking-widest">Database Instances (Firestore)</span>
                <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100">Operational</span>
              </div>
              <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500 w-[99%]"></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-end mb-2">
                <span className="text-xs font-black text-slate-700 uppercase tracking-widest">Edge Function Gateway</span>
                <span className="text-[10px] font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded border border-amber-100">Degraded (12ms delay)</span>
              </div>
              <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-amber-500 w-[78%]"></div>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-100 mt-auto">
               <button className="w-full flex items-center justify-between p-4 rounded-xl border border-slate-200 hover:border-slate-300 hover:shadow-sm transition-all group">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600 group-hover:bg-white transition-colors">
                      <ServerCrash size={16} />
                    </div>
                    <div className="text-left">
                      <p className="text-sm font-bold text-slate-900">Infrastructure Dashboard</p>
                      <p className="text-[11px] text-slate-500 font-medium">Manage deployment specifics</p>
                    </div>
                  </div>
                  <ArrowUpRight size={18} className="text-slate-400 group-hover:text-slate-900 transition-colors" />
               </button>
            </div>

          </div>
        </div>
      </div>
    </PageWrapper>
  );
}
