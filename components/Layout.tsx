
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Trophy, 
  Map, 
  MapPin, 
  Settings, 
  ChevronRight,
  User,
  Users,
  Bell,
  Package,
  Medal,
  Flag,
  Zap,
  Gift,
  LogOut
} from 'lucide-react';

interface SidebarItemProps {
  to: string;
  icon: React.ElementType;
  label: string;
}

const SidebarItem: React.FC<SidebarItemProps> = ({ to, icon: Icon, label }) => {
  const location = useLocation();
  const isActive = location.pathname === to || (to !== '/' && location.pathname.startsWith(to));
  
  return (
    <Link
      to={to}
      className={`flex items-center justify-between px-4 py-3 mb-1 rounded-xl transition-all duration-200 group ${
        isActive 
          ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' 
          : 'text-slate-500 hover:bg-indigo-50 hover:text-indigo-600'
      }`}
    >
      <div className="flex items-center gap-3">
        <Icon size={20} className={isActive ? 'text-white' : 'text-slate-400 group-hover:text-indigo-600'} />
        <span className="font-bold">{label}</span>
      </div>
      {isActive && <ChevronRight size={16} />}
    </Link>
  );
};

interface LayoutProps {
  children: React.ReactNode;
  onLogout?: () => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, onLogout }) => {
  return (
    <div className="flex min-h-screen bg-[#F8FAFC]">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-100 flex flex-col fixed h-full z-10">
        <div className="p-6">
          <div className="flex items-center gap-3 mb-8 px-2">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-100">
              <Trophy size={24} />
            </div>
            <h1 className="text-xl font-black bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600 tracking-tight">
              步行大挑战
            </h1>
          </div>
          
          <nav className="flex flex-col gap-1 overflow-y-auto max-h-[calc(100vh-180px)] pr-2 custom-scrollbar">
            <SidebarItem to="/" icon={LayoutDashboard} label="概览看板" />
            <SidebarItem to="/activity" icon={Trophy} label="活动列表" />
            <SidebarItem to="/route" icon={Map} label="路线管理" />
            <SidebarItem to="/checkpoint" icon={MapPin} label="打卡站点" />
            <SidebarItem to="/items" icon={Package} label="道具管理" />
            <SidebarItem to="/treasure" icon={Gift} label="奖池配置" />
            <SidebarItem to="/badge" icon={Medal} label="徽章管理" />
            <SidebarItem to="/participant" icon={Users} label="参与玩家" />
            <SidebarItem to="/team" icon={Flag} label="参与战队" />
            <SidebarItem to="/feed" icon={Zap} label="活动日志" />
          </nav>
        </div>
        
        <div className="mt-auto p-6 border-t border-slate-50 bg-white z-20">
          <SidebarItem to="/settings" icon={Settings} label="系统设置" />
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 min-h-screen">
        {/* Navbar */}
        <header className="h-16 bg-white/80 backdrop-blur-md border-b border-slate-100 sticky top-0 z-20 px-8 flex items-center justify-between">
          <h2 className="text-slate-800 font-black text-sm uppercase tracking-widest opacity-40">
            Management System v2.5
          </h2>
          
          <div className="flex items-center gap-4">
            <button className="p-2 text-slate-400 hover:bg-slate-50 rounded-full transition-colors relative group">
              <Bell size={20} className="group-hover:rotate-12 transition-transform" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="h-8 w-[1px] bg-slate-100 mx-2"></div>
            
            <div className="group relative">
              <div className="flex items-center gap-3 cursor-pointer hover:bg-slate-50 p-1.5 rounded-full transition-colors">
                <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 border border-indigo-200">
                  <User size={18} />
                </div>
                <div className="hidden md:block">
                  <p className="text-sm font-black text-slate-800 leading-none">管理员</p>
                  <p className="text-[10px] text-slate-400 mt-1 font-bold uppercase tracking-tighter">Super Admin</p>
                </div>
              </div>
              
              {/* Dropdown for Logout */}
              {onLogout && (
                <div className="absolute right-0 top-full pt-2 w-40 hidden group-hover:block animate-in fade-in slide-in-from-top-2 duration-200 z-50">
                  <div className="bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden p-1">
                    <button 
                      onClick={onLogout}
                      className="w-full text-left px-4 py-3 text-xs font-bold text-rose-500 hover:bg-rose-50 rounded-xl flex items-center gap-2 transition-colors"
                    >
                      <LogOut size={14} /> 退出登录
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  );
};
