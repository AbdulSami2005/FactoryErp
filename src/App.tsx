/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/layout/Sidebar';
import Topbar from './components/layout/Topbar';
import Overview from './components/dashboard/Overview';
import Production from './components/dashboard/Production';
import Machines from './components/dashboard/Machines';
import MachineDetail from './components/dashboard/MachineDetail';
import Inventory from './components/dashboard/Inventory';
import Analytics from './components/dashboard/Analytics';
import Alerts from './components/dashboard/Alerts';
import Network from './components/dashboard/Network';
import Gateways from './components/dashboard/Gateways';
import GatewayDetail from './components/dashboard/GatewayDetail';
import Settings from './components/dashboard/Settings';
import Notifications from './components/dashboard/Notifications';
import Profile from './components/dashboard/Profile';
import Administration from './components/dashboard/Administration';
import AdminDashboard from './components/dashboard/AdminDashboard';
import Export from './components/dashboard/Export';
import NewJob from './components/dashboard/NewJob';
import Maintenance from './components/dashboard/Maintenance';
import { SocketProvider } from './context/SocketContext';

import { AuthProvider, useAuth } from './context/AuthContext';
import AuthPages from './components/auth/AuthPages';

function AppContent() {
  const { user, loading } = useAuth();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);
  const closeSidebar = () => setIsSidebarOpen(false);

  if (loading) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-[#f8fafc]">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
          <p className="text-slate-500 font-bold tracking-widest uppercase text-xs">Initializing Secure Protocol...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <AuthPages />;
  }

  return (
    <Router>
      <div className="flex h-screen w-full bg-[#f8fafc] overflow-hidden font-sans text-slate-900">
        <Sidebar isOpen={isSidebarOpen} onClose={closeSidebar} />
        <div className="flex-1 flex flex-col h-full overflow-hidden">
          <Topbar onToggleSidebar={toggleSidebar} isSidebarOpen={isSidebarOpen} />
          <main className="flex-1 overflow-y-auto" onClick={closeSidebar}>
            <Routes>
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="/dashboard" element={<Overview />} />
              <Route path="/production" element={<Production />} />
              <Route path="/machines" element={<Machines />} />
              <Route path="/machines/:id" element={<MachineDetail />} />
              <Route path="/inventory" element={<Inventory />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/alerts" element={<Alerts />} />
              <Route path="/network" element={<Network />} />
              <Route path="/network/gateways" element={<Gateways />} />
              <Route path="/network/gateways/:id" element={<GatewayDetail />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/notifications" element={<Notifications />} />
              <Route path="/administration" element={<Administration />} />
              <Route path="/admin-dashboard" element={<AdminDashboard />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/export" element={<Export />} />
              <Route path="/new-job" element={<NewJob />} />
              <Route path="/maintenance" element={<Maintenance />} />
              <Route path="*" element={
                <div className="p-8 flex justify-center items-center h-full text-slate-400 font-medium">
                  Page Not Found
                </div>
              } />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default function App() {
  return (
    <SocketProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </SocketProvider>
  );
}
