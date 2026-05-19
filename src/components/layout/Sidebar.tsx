import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutGrid, 
  LineChart, 
  Cpu, 
  ClipboardList, 
  BarChart2, 
  Bell, 
  Network, 
  Settings,
  Factory,
  ChevronLeft,
  ChevronRight,
  LogOut,
  User,
  ShieldCheck,
  Activity
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { signOut } from 'firebase/auth';
import { auth } from '../../lib/firebase';

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const { user, profile } = useAuth();
  const navigate = useNavigate();

  const isAdmin = profile?.role === 'admin';
  const hasPermission = (id: string) => {
    if (isAdmin) return true;
    if (!profile?.permissions) return false;
    return profile.permissions.includes(id);
  };

  const navItemsRaw = [
    { id: 'dashboard', name: 'Dashboard', icon: LayoutGrid, path: '/dashboard' },
    { id: 'production', name: 'Production', icon: BarChart2, path: '/production' },
    { id: 'machines', name: 'Machines', icon: Factory, path: '/machines' },
    { id: 'inventory', name: 'Inventory', icon: ClipboardList, path: '/inventory' },
    { id: 'analytics', name: 'Analytics', icon: LineChart, path: '/analytics' },
    { id: 'dashboard', name: 'Alerts', icon: Bell, badge: 3, path: '/alerts' },
    { id: 'dashboard', name: 'Network', icon: Network, path: '/network' },
  ];

  const bottomItemsRaw = [
    { id: 'admin-dashboard', name: 'Admin Dashboard', icon: Activity, path: '/admin-dashboard' },
    { id: 'admin', name: 'Users & Roles', icon: ShieldCheck, path: '/administration' },
    { id: 'settings', name: 'Settings', icon: Settings, path: '/settings' },
  ];

  const navItems = navItemsRaw.filter(item => {
    if (item.id === 'dashboard') return true; // Always show Dashboard, Alerts, Network?
    return hasPermission(item.id);
  });

  const bottomItems = bottomItemsRaw.filter(item => {
    if (item.id === 'admin' || item.id === 'admin-dashboard') return isAdmin;
    if (item.id === 'settings') return hasPermission('settings');
    return true;
  });

  const toggleCollapse = () => setIsCollapsed(!isCollapsed);

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      navigate('/');
    } catch (error) {
      console.error('Sign out failed:', error);
    }
  };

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
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-[40]"
          onClick={onClose}
        />
      )}

      <div className={`
        fixed lg:static inset-y-0 left-0 z-[50]
        ${isCollapsed ? 'w-20' : 'w-[260px]'}
        bg-white h-screen flex flex-col border-r border-slate-200 shrink-0
        transition-all duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
      {/* Logo */}
      <div className={`p-6 pb-2 flex items-center ${isCollapsed ? 'justify-center px-2' : 'justify-between'}`}>
        <NavLink to="/dashboard" className="flex items-center gap-3 overflow-hidden">
          <div className="bg-blue-600 text-white p-2.5 rounded-xl flex items-center justify-center shrink-0 shadow-lg shadow-blue-500/20">
            <Factory size={22} className="stroke-[2]" />
          </div>
          {!isCollapsed && (
            <div className="flex flex-col">
              <h1 className="font-bold text-[20px] text-slate-900 tracking-tight leading-tight">SmartFactory</h1>
              <span className="text-[10px] text-slate-400 font-bold tracking-widest uppercase">Industrial ERP</span>
            </div>
          )}
        </NavLink>
      </div>

      {/* Nav */}
      <nav className={`flex-1 px-3 space-y-1 mt-8 overflow-y-auto ${isCollapsed ? 'items-center' : ''}`}>
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.name}
              to={item.path}
              onClick={onClose}
              title={isCollapsed ? item.name : ''}
              className={({ isActive }) => `
                group relative w-full flex items-center ${isCollapsed ? 'justify-center' : 'justify-between'} 
                px-3 py-3 rounded-xl text-[14px] font-bold transition-all duration-200
                ${isActive 
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20' 
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                }
              `}
            >
              {({ isActive }) => (
                <>
                  <div className="flex items-center gap-3.5">
                    <Icon size={20} className={`${isActive ? 'text-white' : 'text-slate-400 group-hover:text-blue-500'} transition-colors stroke-[2]`} />
                    {!isCollapsed && <span>{item.name}</span>}
                  </div>
                  {!isCollapsed && item.badge && (
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${isActive ? 'bg-white text-blue-600' : 'bg-red-500 text-white'}`}>
                      {item.badge}
                    </span>
                  )}
                  {isCollapsed && item.badge && (
                    <div className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></div>
                  )}
                </>
              )}
            </NavLink>
          );
        })}
        
        <div className={`pt-6 mt-6 border-t border-slate-100 ${isCollapsed ? 'px-0' : 'px-3 underline-offset-4'}`}>
          {!isCollapsed && <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4 px-1">System</p>}
          {bottomItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.name}
                to={item.path}
                onClick={onClose}
                title={isCollapsed ? item.name : ''}
                className={({ isActive }) => `
                  group flex items-center ${isCollapsed ? 'justify-center' : 'justify-between'} 
                  px-3 py-3 rounded-xl text-[14px] font-bold transition-all duration-200
                  ${isActive 
                    ? 'bg-slate-900 text-white shadow-md' 
                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                  }
                `}
              >
                {({ isActive }) => (
                  <div className="flex items-center gap-3.5">
                    <Icon size={20} className={`${isActive ? 'text-white' : 'text-slate-400 group-hover:text-slate-900'} transition-colors stroke-[2]`} />
                    {!isCollapsed && <span>{item.name}</span>}
                  </div>
                )}
              </NavLink>
            );
          })}
          
          <button
            onClick={handleSignOut}
            title={isCollapsed ? 'Sign Out' : ''}
            className={`
              w-full group mt-2 flex items-center ${isCollapsed ? 'justify-center border-none' : 'justify-between'} 
              px-3 py-3 rounded-xl text-[14px] font-bold transition-all duration-200
              text-slate-500 hover:bg-red-50 hover:text-red-600
            `}
          >
            <div className="flex items-center gap-3.5">
              <LogOut size={20} className="text-slate-400 group-hover:text-red-600 transition-colors stroke-[2]" />
              {!isCollapsed && <span>Sign Out</span>}
            </div>
          </button>
        </div>
      </nav>
      
      {/* Collapse Toggle */}
      <div className="hidden lg:flex p-4 border-t border-slate-100 justify-center">
        <button 
          onClick={toggleCollapse}
          className="w-10 h-10 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-white hover:text-blue-600 hover:border-blue-600 transition-all shadow-sm"
        >
          {isCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
      </div>

      {/* Bottom Profile */}
      <NavLink
        to="/profile"
        className={`p-4 border-t border-slate-100 block ${isCollapsed ? 'items-center px-2' : ''}`}
      >
        <div className={`
          flex items-center gap-3 p-3 rounded-2xl transition-all cursor-pointer group shadow-sm
          ${isCollapsed ? 'justify-center border-none' : 'bg-white border border-blue-200/60 hover:border-blue-400 hover:shadow-md'}
        `}>
          <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex justify-center items-center font-bold text-[13px] shrink-0 shadow-lg shadow-blue-500/20">
            {getUserInitials()}
          </div>
          {!isCollapsed && (
            <div className="min-w-0">
              <p className="text-[14px] font-bold text-slate-900 leading-none truncate">{getUserName()}</p>
              <p className="text-[12px] text-slate-500 font-bold mt-1.5 leading-none truncate underline decoration-blue-500/30 decoration-2 underline-offset-2">Active Node</p>
            </div>
          )}
        </div>
      </NavLink>
    </div>
  </>
  );
}
