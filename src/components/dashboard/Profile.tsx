import React from 'react';
import PageWrapper from '../layout/PageWrapper';
import { Mail, Phone, Shield } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function Profile() {
  const { user } = useAuth();

  const getUserInitials = () => {
    if (!user?.displayName) return 'AD';
    return user.displayName
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const getUserName = () => {
    return user?.displayName || 'Administrator';
  };

  return (
    <PageWrapper className="p-8 max-w-7xl mx-auto space-y-6 pb-20">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="text-[32px] leading-none font-bold tracking-tight text-slate-900">User Profile</h2>
          <p className="text-slate-500 mt-2 text-[15px]">Manage your account details and preferences.</p>
        </div>
        <button className="px-5 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-sm text-[14px] cursor-pointer">
          Edit Profile
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-[20px] p-8 border border-slate-200/60 shadow-sm flex flex-col items-center text-center">
          <div className="w-24 h-24 bg-blue-600 text-white rounded-full flex items-center justify-center mb-4 font-bold text-2xl shadow-xl shadow-blue-500/30">
            {getUserInitials()}
          </div>
          <h3 className="text-[20px] font-bold text-slate-900">{getUserName()}</h3>
          <p className="text-[14px] text-slate-500 font-medium">Head of Operations</p>
          <div className="mt-4 flex flex-col items-center gap-1">
             <span className="text-[12px] text-slate-400 font-bold uppercase tracking-widest">Global Access Level</span>
             <div className="flex items-center gap-2 px-3 py-1.5 bg-blue-50 text-blue-700 rounded-full text-[11px] font-black uppercase tracking-tighter border border-blue-100">
               <Shield size={14} className="stroke-[2.5]" /> Level 09 - Master
             </div>
          </div>
        </div>

        <div className="lg:col-span-2 bg-white rounded-[20px] p-8 border border-slate-200/60 shadow-sm">
          <h3 className="text-[18px] font-bold text-slate-900 tracking-tight mb-6">Staff Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-[11px] font-bold tracking-widest text-slate-500 uppercase mb-2">Primary Shift</label>
              <div className="flex items-center gap-3 px-4 py-3 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-[14px] text-slate-700 font-bold">Shift A (Morning)</span>
              </div>
            </div>
            <div>
              <label className="block text-[11px] font-bold tracking-widest text-slate-500 uppercase mb-2">Assigned Unit</label>
              <div className="flex items-center gap-3 px-4 py-3 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-[14px] text-slate-700 font-bold">Production Unit 04</span>
              </div>
            </div>
            <div>
              <label className="block text-[11px] font-bold tracking-widest text-slate-500 uppercase mb-2">Role Permissions</label>
              <div className="flex items-center gap-3 px-4 py-3 bg-emerald-50 rounded-xl border border-emerald-100">
                <span className="text-[14px] text-emerald-700 font-bold">Superuser Authorization</span>
              </div>
            </div>
            <div>
              <label className="block text-[11px] font-bold tracking-widest text-slate-500 uppercase mb-2">Node Status</label>
              <div className="flex items-center gap-3 px-4 py-3 bg-blue-50 rounded-xl border border-blue-100">
                <span className="text-[14px] text-blue-700 font-bold">Active Connection</span>
              </div>
            </div>
          </div>
          
          <div className="mt-10 border-t border-slate-100 pt-8">
             <h3 className="text-[18px] font-bold text-slate-900 tracking-tight mb-6">Contact Channels</h3>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[11px] font-bold tracking-widest text-slate-500 uppercase mb-2">Email Address</label>
                  <div className="flex items-center gap-3 px-4 py-3 bg-slate-50 rounded-xl border border-slate-100">
                    <Mail size={18} className="text-slate-400" />
                    <span className="text-[14px] text-slate-700 font-medium">{user?.email || 'N/A'}</span>
                  </div>
                </div>
                <div>
                  <label className="block text-[11px] font-bold tracking-widest text-slate-500 uppercase mb-2">Emergency Hub</label>
                  <div className="flex items-center gap-3 px-4 py-3 bg-slate-50 rounded-xl border border-slate-100">
                    <Phone size={18} className="text-slate-400" />
                    <span className="text-[14px] text-slate-700 font-medium">Int: #440-EXT</span>
                  </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}
