import React, { useState, useEffect } from 'react';
import PageWrapper from '../layout/PageWrapper';
import { 
  Users, 
  Shield, 
  MoreVertical, 
  Trash2, 
  Edit2, 
  Search, 
  ShieldCheck, 
  UserPlus,
  X,
  Check,
  Copy
} from 'lucide-react';
import { collection, query, getDocs, updateDoc, doc, deleteDoc, setDoc, addDoc } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { useAuth } from '../../context/AuthContext';
import { motion, AnimatePresence } from 'motion/react';

const logSecurityEvent = async (event: string, type: 'success' | 'warning' | 'danger', target: string) => {
  try {
    await addDoc(collection(db, 'security_logs'), {
      event,
      type,
      target,
      timestamp: new Date().toISOString(),
      ip: 'Admin Terminal'
    });
  } catch (e) {
    console.error("Failed to log security event:", e);
  }
};

const AVAILABLE_MODULES = [
  { id: 'dashboard', name: 'Dashboard' },
  { id: 'production', name: 'Production' },
  { id: 'machines', name: 'Machines' },
  { id: 'inventory', name: 'Inventory' },
  { id: 'analytics', name: 'Analytics' },
  { id: 'settings', name: 'Settings' }
];

export default function Administration() {
  const { user } = useAuth();
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Edit State
  const [isEditing, setIsEditing] = useState<string | null>(null);
  const [editRole, setEditRole] = useState('');
  const [editPermissions, setEditPermissions] = useState<string[]>([]);

  // Invite State
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState('operator');
  const [invitePermissions, setInvitePermissions] = useState<string[]>([]);
  const [isInviting, setIsInviting] = useState(false);
  const [generatedLink, setGeneratedLink] = useState<string | null>(null);

  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    setLoading(true);
    setError(null);
    try {
      const q = query(collection(db, 'users'));
      const snapshot = await getDocs(q);
      const usersData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setUsers(usersData);
    } catch (err: any) {
      console.error('Firestore List Error Details:', JSON.stringify({
        message: err.message,
        code: err.code,
        uid: user?.uid,
        email: user?.email
      }, null, 2));
      setError(`Access Denied: ${err.message || 'You lack required permissions.'}`);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateUser = async (userId: string) => {
    try {
      await updateDoc(doc(db, 'users', userId), {
        role: editRole,
        permissions: editPermissions,
        updatedAt: new Date().toISOString()
      });
      await logSecurityEvent('User permissions updated', 'warning', userId);
      setIsEditing(null);
      fetchUsers();
    } catch (err: any) {
      console.error(err);
      alert('Failed to update user. Insufficient permissions.');
    }
  };

  const handleDeleteUser = async (userId: string) => {
    if (!window.confirm('Are you sure you want to delete this user profile?')) return;
    try {
      await deleteDoc(doc(db, 'users', userId));
      fetchUsers();
    } catch (err: any) {
      console.error(err);
      alert('Failed to delete user. Insufficient permissions.');
    }
  };

  const handleInviteUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteEmail) return;
    
    setIsInviting(true);
    try {
      await setDoc(doc(db, 'invites', inviteEmail.toLowerCase()), {
        email: inviteEmail.toLowerCase(),
        role: inviteRole,
        permissions: invitePermissions,
        createdAt: new Date().toISOString(),
        invitedBy: user?.uid
      });
      const link = `${window.location.origin}/?invite=${btoa(inviteEmail.toLowerCase())}`;
      await logSecurityEvent('New node invite dispatched', 'success', inviteEmail.toLowerCase());
      setGeneratedLink(link);
    } catch (err: any) {
      console.error(err);
      alert('Failed to invite user. Insufficient permissions.');
    } finally {
      setIsInviting(false);
    }
  };

  const togglePermission = (moduleId: string, isEditMode: boolean = false) => {
    if (isEditMode) {
      setEditPermissions(prev => 
        prev.includes(moduleId) ? prev.filter(p => p !== moduleId) : [...prev, moduleId]
      );
    } else {
      setInvitePermissions(prev => 
        prev.includes(moduleId) ? prev.filter(p => p !== moduleId) : [...prev, moduleId]
      );
    }
  };

  const filteredUsers = users.filter(u => 
    u.email?.toLowerCase().includes(searchTerm.toLowerCase()) || 
    u.displayName?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <PageWrapper className="p-8 max-w-7xl mx-auto space-y-6 pb-20">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center">
              <ShieldCheck size={20} className="stroke-[2]" />
            </div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">Advanced Administration</h1>
          </div>
          <p className="text-slate-500 font-medium">Manage user access, roles, and security policies across the network.</p>
        </div>
        <button 
          onClick={() => setIsInviteModalOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-lg shadow-blue-500/20 active:scale-95 transition-all flex items-center justify-center gap-2"
        >
          <UserPlus size={18} />
          Invite Node Operator
        </button>
      </div>

      {error ? (
        <div className="p-6 bg-red-50 border border-red-100 rounded-[24px] text-center">
          <Shield size={32} className="mx-auto text-red-400 mb-3" />
          <h3 className="text-lg font-bold text-red-900">Access Denied</h3>
          <p className="text-sm text-red-600 mt-1">{error}</p>
        </div>
      ) : (
        <div className="bg-white rounded-[24px] border border-slate-200/60 shadow-sm overflow-hidden flex flex-col min-h-[500px]">
          <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-50/50">
            <div className="relative w-full sm:w-96">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="Search operators, emails..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 transition-all font-medium placeholder:font-normal"
              />
            </div>
            <div className="flex gap-2">
              <span className="px-3 py-1.5 bg-blue-50 text-blue-700 rounded-lg text-[12px] font-bold">Total Nodes: {users.length}</span>
            </div>
          </div>

          <div className="flex-1 overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/50 text-slate-500 text-[11px] uppercase tracking-widest font-black border-y border-slate-100">
                  <th className="px-6 py-4 rounded-tl-xl w-64">User Profile</th>
                  <th className="px-6 py-4 w-64">Access & Roles</th>
                  <th className="px-6 py-4">Last Activity</th>
                  <th className="px-6 py-4 text-right rounded-tr-xl">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loading ? (
                  <tr>
                    <td colSpan={4} className="py-20 text-center">
                      <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent flex items-center justify-center rounded-full animate-spin mx-auto mb-3"></div>
                      <p className="text-sm font-bold text-slate-500">Retrieving Secure Records...</p>
                    </td>
                  </tr>
                ) : filteredUsers.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="py-20 text-center text-slate-500 font-medium">
                      No records match your criteria.
                    </td>
                  </tr>
                ) : (
                  filteredUsers.map((u) => (
                    <tr key={u.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-xs ring-2 ring-white">
                            {u.displayName ? u.displayName.substring(0,2).toUpperCase() : 'US'}
                          </div>
                          <div>
                            <div className="font-bold text-slate-900 text-[14px]">
                              {u.displayName || 'Unknown Access Node'}
                              {u.userId === user?.uid && <span className="ml-2 text-[10px] bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full uppercase tracking-wider font-bold">You</span>}
                            </div>
                            <div className="text-[13px] text-slate-500 font-medium">{u.email}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        {isEditing === u.id ? (
                          <div className="bg-white border text-sm border-slate-200 rounded-xl p-3 shadow-lg shadow-black/5 absolute z-10 w-64">
                            <label className="block text-[10px] font-black text-slate-400 mb-1 uppercase tracking-widest">Role</label>
                            <select 
                              value={editRole}
                              onChange={(e) => setEditRole(e.target.value)}
                              className="w-full border-slate-200 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 bg-slate-50 mb-3 font-medium text-sm"
                            >
                              <option value="admin">Administrator</option>
                              <option value="supervisor">Supervisor</option>
                              <option value="operator">Operator</option>
                            </select>

                            <label className="block text-[10px] font-black text-slate-400 mb-1 uppercase tracking-widest mt-2">Modules</label>
                            <div className="space-y-1">
                              {AVAILABLE_MODULES.map(mod => (
                                <label key={mod.id} className="flex items-center gap-2 hover:bg-slate-50 p-1 rounded-md cursor-pointer">
                                  <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${
                                    editPermissions.includes(mod.id) || editRole === 'admin' ? 'bg-blue-600 border-blue-600' : 'border-slate-300'
                                  }`}>
                                    {(editPermissions.includes(mod.id) || editRole === 'admin') && <Check size={10} className="text-white" strokeWidth={3} />}
                                  </div>
                                  <span className="text-[13px] font-medium text-slate-700">{mod.name}</span>
                                </label>
                              ))}
                            </div>
                            
                            <div className="flex gap-2 mt-4 pt-3 border-t border-slate-100">
                              <button onClick={() => handleUpdateUser(u.id)} className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-1.5 rounded-lg text-xs font-bold transition-colors">Save</button>
                              <button onClick={() => setIsEditing(null)} className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 py-1.5 rounded-lg text-xs font-bold transition-colors">Cancel</button>
                            </div>
                          </div>
                        ) : (
                          <div>
                            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-black uppercase tracking-wider ${
                              u.role === 'admin' ? 'bg-purple-100 text-purple-700 border border-purple-200/50' : 
                              u.role === 'supervisor' ? 'bg-blue-100 text-blue-700 border border-blue-200/50' : 
                              'bg-slate-100 text-slate-700 border border-slate-200/50'
                            }`}>
                              {u.role === 'admin' ? <Shield size={12} /> : <Users size={12} />}
                              {u.role || 'operator'}
                            </span>
                            {u.role !== 'admin' && u.permissions && u.permissions.length > 0 && (
                              <div className="mt-1 flex flex-wrap gap-1">
                                {u.permissions.map((p: string) => (
                                  <span key={p} className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded font-medium">#{p}</span>
                                ))}
                              </div>
                            )}
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-[13px] text-slate-900 font-medium">
                          {u.updatedAt ? new Date(u.updatedAt).toLocaleDateString() : 'Never'}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2 text-slate-400">
                          <button 
                            title="Edit Role & Permissions"
                            onClick={() => { 
                              setIsEditing(u.id); 
                              setEditRole(u.role || 'operator'); 
                              setEditPermissions(u.permissions || []);
                            }}
                            className="p-1.5 hover:bg-slate-100 hover:text-blue-600 rounded-lg transition-colors"
                          >
                            <Edit2 size={16} />
                          </button>
                          {u.userId !== user?.uid && (
                            <button 
                              title="Revoke Access"
                              onClick={() => handleDeleteUser(u.id)}
                              className="p-1.5 hover:bg-red-50 hover:text-red-600 rounded-lg transition-colors"
                            >
                              <Trash2 size={16} />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Invite Modal */}
      <AnimatePresence>
        {isInviteModalOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40"
              onClick={() => setIsInviteModalOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-white rounded-3xl shadow-2xl z-50 overflow-hidden border border-slate-200"
            >
              <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center">
                    <UserPlus size={18} strokeWidth={2.5} />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">Invite Node Operator</h3>
                    <p className="text-xs text-slate-500 font-medium">Issue secure access credentials</p>
                  </div>
                </div>
                <button onClick={() => setIsInviteModalOpen(false)} className="text-slate-400 hover:text-slate-600 hover:bg-slate-100 p-2 rounded-xl transition-colors">
                  <X size={20} />
                </button>
              </div>

              {generatedLink ? (
                <div className="p-8 text-center space-y-6">
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Check size={32} strokeWidth={3} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">Virtual Email Sent</h3>
                    <p className="text-sm text-slate-500 mt-2 font-medium">An invite has been securely generated for {inviteEmail}. Since this is a demo environment, copy the link below and share it securely.</p>
                  </div>
                  <div className="flex items-center gap-2 bg-slate-50 p-2 rounded-xl border border-slate-200">
                    <div className="flex-1 px-3 text-xs font-mono text-slate-600 truncate text-left">
                      {generatedLink}
                    </div>
                    <button 
                      onClick={() => navigator.clipboard.writeText(generatedLink)}
                      className="shrink-0 flex items-center gap-2 bg-white border border-slate-200 hover:border-slate-300 text-slate-700 px-3 py-2 rounded-lg text-xs font-bold transition-colors"
                    >
                      <Copy size={14} />
                      Copy
                    </button>
                  </div>
                  <button 
                    onClick={() => {
                      setIsInviteModalOpen(false);
                      setGeneratedLink(null);
                      setInviteEmail('');
                      setInviteRole('operator');
                      setInvitePermissions([]);
                    }}
                    className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-3 rounded-xl transition-all"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleInviteUser} className="p-6 space-y-5">
                  <div>
                    <label className="block text-[11px] font-black text-slate-400 uppercase tracking-widest mb-1.5">User Email</label>
                    <input 
                      type="email" 
                      required
                      value={inviteEmail}
                      onChange={(e) => setInviteEmail(e.target.value)}
                      placeholder="operator@industryx.com"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-black text-slate-400 uppercase tracking-widest mb-1.5">Access Tier</label>
                    <select 
                      value={inviteRole}
                      onChange={(e) => setInviteRole(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium appearance-none"
                    >
                      <option value="operator">Operator (Standard)</option>
                      <option value="supervisor">Supervisor (Elevated)</option>
                      <option value="admin">Administrator (Full Access)</option>
                    </select>
                  </div>

                  <div className={`transition-all duration-300 ${inviteRole === 'admin' ? 'opacity-50 pointer-events-none' : ''}`}>
                    <label className="block text-[11px] font-black text-slate-400 uppercase tracking-widest mb-2">Module Permissions</label>
                    <div className="grid grid-cols-2 gap-2">
                      {AVAILABLE_MODULES.map(mod => {
                        const isActive = inviteRole === 'admin' || invitePermissions.includes(mod.id);
                        return (
                          <button
                            key={mod.id}
                            type="button"
                            onClick={() => togglePermission(mod.id)}
                            className={`flex items-center gap-2 p-2.5 rounded-xl border text-sm font-medium transition-all ${
                              isActive 
                                ? 'bg-blue-50/50 border-blue-200 text-blue-700' 
                                : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                            }`}
                          >
                            <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${
                              isActive ? 'bg-blue-600 border-blue-600' : 'border-slate-300'
                            }`}>
                              {isActive && <Check size={10} className="text-white" strokeWidth={3} />}
                            </div>
                            {mod.name}
                          </button>
                        );
                      })}
                    </div>
                    {inviteRole === 'admin' && (
                      <p className="text-[10px] text-slate-400 mt-2 font-medium italic">Administrators automatically inherit all permissions.</p>
                    )}
                  </div>

                  <div className="pt-2">
                    <button 
                      disabled={isInviting || !inviteEmail}
                      type="submit"
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl shadow-lg shadow-blue-500/20 active:scale-[0.98] transition-all disabled:opacity-50 flex items-center justify-center"
                    >
                      {isInviting ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> : 'Send Secure Invite'}
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </PageWrapper>
  );
}
