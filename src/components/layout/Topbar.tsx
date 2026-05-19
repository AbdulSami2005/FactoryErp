import { Search, Bell, CircleUser, Wifi, WifiOff, ChevronRight, Menu, X, Users, Activity } from 'lucide-react';
import { useLocation, Link } from 'react-router-dom';
import { useSocket } from '../../context/SocketContext';

interface TopbarProps {
  onToggleSidebar?: () => void;
  isSidebarOpen?: boolean;
}

export default function Topbar({ onToggleSidebar, isSidebarOpen }: TopbarProps) {
  const { isConnected } = useSocket();
  const location = useLocation();

  const getBreadcrumbs = () => {
    const path = location.pathname.split('/').filter(x => x);
    return path.map((name, index) => {
      const routeTo = `/${path.slice(0, index + 1).join('/')}`;
      const isLast = index === path.length - 1;
      const displayName = name.charAt(0).toUpperCase() + name.slice(1);

      return (
        <span key={name} className="flex items-center">
          <ChevronRight size={14} className="mx-2 text-slate-300" />
          {isLast ? (
            <span className="text-slate-900 font-bold tracking-tight">{displayName}</span>
          ) : (
            <Link to={routeTo} className="hover:text-blue-600 transition-colors uppercase tracking-wider text-[11px] font-bold">
              {displayName}
            </Link>
          )}
        </span>
      );
    });
  };

  return (
    <div className="h-[72px] bg-white border-b border-[#e5e7eb] flex items-center justify-between px-6 shrink-0 relative z-10 w-full">
      <div className="flex items-center gap-4">
        <button 
          onClick={onToggleSidebar}
          className="lg:hidden p-2 -ml-2 text-slate-500 hover:bg-slate-50 rounded-lg transition-colors"
        >
          {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <div className="hidden sm:flex items-center text-slate-500 font-medium text-[13px]">
          <Link to="/dashboard" className="hover:text-blue-600 transition-colors uppercase tracking-wider text-[11px] font-bold">
            FACTORY
          </Link>
          {getBreadcrumbs()}
        </div>
        <div className="hidden sm:block w-px h-5 bg-slate-200 mx-4"></div>
        <div className="w-[200px] sm:w-[300px]">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 stroke-[2]" size={16} />
            <input 
              type="text" 
              placeholder="Search reports, machines..." 
              className="w-full pl-9 pr-4 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-[13px] text-slate-700 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors placeholder:text-slate-400"
            />
          </div>
        </div>
      </div>
      
      <div className="flex items-center gap-4 text-slate-600">
        {/* Concurrency Indicator */}
        <div className="hidden lg:flex items-center gap-6 mr-4">
           <div className="flex flex-col items-end">
              <div className="flex items-center gap-1.5 text-slate-900 font-bold text-[13px]">
                 <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
                 3 Users Online
              </div>
              <div className="text-[10px] text-slate-400 font-bold tracking-widest uppercase">Concurrency</div>
           </div>
           <div className="h-8 w-px bg-slate-100"></div>
           <div className="flex flex-col items-end">
              <div className="flex items-center gap-1.5 text-slate-900 font-bold text-[13px]">
                 <Activity size={12} className="text-blue-500" />
                 124 ms
              </div>
              <div className="text-[10px] text-slate-400 font-bold tracking-widest uppercase">System Latency</div>
           </div>
        </div>

        <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-[12px] font-bold transition-colors cursor-default ${
          isConnected ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-700 border border-red-200'
        }`}>
          {isConnected ? <Wifi size={14} /> : <WifiOff size={14} />}
          {isConnected ? 'LIVE' : 'OFFLINE'}
        </div>

        <Link to="/notifications" className="relative p-2 hover:bg-slate-50 hover:text-slate-900 hover:scale-110 active:scale-95 rounded-full transition-all cursor-pointer">
          <Bell size={20} className="stroke-[2]" />
          <div className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></div>
        </Link>
        
        <div className="w-px h-6 bg-slate-200 mx-1"></div>
        
        <Link to="/profile" className="p-2 hover:bg-slate-50 hover:text-slate-900 hover:scale-110 active:scale-95 rounded-full transition-all cursor-pointer">
           <CircleUser size={22} className="stroke-[1.5]" />
        </Link>
      </div>
    </div>
  );
}
