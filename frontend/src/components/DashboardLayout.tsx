import React, { useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  FileText, 
  User, 
  LogOut, 
  Globe, 
  Menu, 
  Search,
  Bell,
  ShieldCheck,
  BrainCircuit
} from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
}

export const DashboardLayout: React.FC<LayoutProps> = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate('/login');
  };

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'AI Analytics', path: '/search', icon: BrainCircuit },
    { name: 'Filing Tracker', path: '/assets', icon: FileText },
    { name: 'Legal Status', path: '/legal', icon: ShieldCheck },
    { name: 'Notifications', path: '/notifications', icon: Bell },
    { name: 'My Profile', path: '/profile', icon: User },
  ];

  return (
    <div className="flex h-screen bg-slate-50 text-slate-900 overflow-hidden">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-30 w-64 bg-white border-r border-slate-200 transform transition-transform duration-200 ease-in-out shadow-lg lg:shadow-none
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="h-full flex flex-col">
          {/* Logo */}
          <div className="h-20 flex items-center px-8 border-b border-slate-100">
            <div className="bg-blue-600 rounded-lg p-1.5 mr-3 shadow-lg shadow-blue-600/20">
              <ShieldCheck className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-lg text-slate-900 tracking-tight uppercase">IP Insight</span>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-8 space-y-2">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setSidebarOpen(false)}
                  className={`
                    flex items-center px-4 py-3 rounded-xl transition-all font-bold text-xs uppercase tracking-widest
                    ${isActive 
                      ? 'bg-slate-900 text-white shadow-xl shadow-slate-950/20' 
                      : 'text-slate-400 hover:bg-slate-50 hover:text-slate-900'}
                  `}
                >
                  <item.icon className={`w-4 h-4 mr-3 ${isActive ? 'text-blue-400' : 'text-slate-300'}`} />
                  <span>{item.name}</span>
                </NavLink>
              );
            })}
          </nav>

          {/* User & Logout */}
          <div className="p-4 border-t border-slate-100">
            <button 
              onClick={handleLogout}
              className="flex items-center w-full px-4 py-3 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 hover:text-red-500 transition-colors"
            >
              <LogOut className="w-4 h-4 mr-3" />
              <span>TERMINATE_SESSION</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="h-16 bg-white/80 backdrop-blur-md border-b border-slate-200 flex items-center justify-between px-4 lg:px-8 z-10 sticky top-0">
          <button 
            className="lg:hidden p-2 text-slate-500 hover:bg-slate-100 rounded-lg"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="w-6 h-6" />
          </button>

          <div className="flex-1 px-4 lg:px-6">
            <div className="max-w-md hidden md:block relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="Global search..." 
                className="w-full bg-slate-50 border-none rounded-lg py-2 pl-10 pr-4 text-sm text-slate-700 focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all placeholder-slate-400"
              />
            </div>
          </div>

          <div className="flex items-center space-x-6">
            <button 
              onClick={() => navigate('/notifications')}
              className="relative p-2 text-slate-400 hover:text-slate-900 transition-colors"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2.5 w-1.5 h-1.5 bg-blue-500 rounded-full ring-2 ring-white"></span>
            </button>
            <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
              <div className="text-right hidden sm:block">
                <p className="text-[10px] font-bold text-slate-900 uppercase tracking-tighter">John Doe</p>
                <p className="text-[9px] font-mono text-slate-400 uppercase">Senior IP Att.</p>
              </div>
              <div className="h-8 w-8 rounded-lg bg-slate-950 flex items-center justify-center shadow-lg shadow-slate-950/20">
                 <span className="font-mono text-[10px] font-bold text-white">JD</span>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto p-4 lg:p-8 bg-slate-50">
          <div className="max-w-6xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};
