import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Shield, BookOpen, User, CheckCircle, Settings, LayoutDashboard, Database, Activity } from 'lucide-react';
import { cn } from '../lib/utils';

const Sidebar = () => {
  const location = useLocation();

  const navItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Issuer Portal', path: '/institute', icon: BookOpen },
    { name: 'My Certificates', path: '/student', icon: User },
    { name: 'Verification', path: '/verify', icon: CheckCircle },
  ];

  const secondaryItems = [
    { name: 'Registry', icon: Database },
    { name: 'Logs', icon: Activity },
    { name: 'Settings', icon: Settings },
  ];

  return (
    <aside className="w-[240px] bg-dash-sidebar text-white fixed inset-y-0 left-0 z-50 flex flex-col p-6 shrink-0 h-screen overflow-y-auto">
      <div className="flex items-center space-x-3 mb-10">
        <div className="w-8 h-8 bg-dash-accent rounded-md flex items-center justify-center text-white shrink-0">
          <Shield size={18} strokeWidth={2.5} />
        </div>
        <span className="font-bold text-lg tracking-tight">CertiChain</span>
      </div>

      <nav className="flex-1 space-y-1">
        <p className="text-[10px] font-bold text-white/30 uppercase tracking-[2px] mb-4 px-3">System Navigation</p>
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={cn(
              "flex items-center space-x-3 px-3 py-2.5 rounded-lg text-[13px] font-medium transition-all group",
              location.pathname === item.path 
                ? "bg-white/10 text-white" 
                : "text-white/60 hover:bg-white/5 hover:text-white"
            )}
          >
            <item.icon size={18} className={cn(
              "transition-colors",
              location.pathname === item.path ? "text-dash-accent" : "text-white/40 group-hover:text-white"
            )} />
            <span>{item.name}</span>
          </Link>
        ))}

        <div className="pt-8 mb-4">
          <p className="text-[10px] font-bold text-white/30 uppercase tracking-[2px] px-3">Registry Tools</p>
        </div>
        {secondaryItems.map((item) => (
          <div
            key={item.name}
            className="flex items-center space-x-3 px-3 py-2.5 rounded-lg text-[13px] font-medium text-white/40 cursor-not-allowed group"
          >
            <item.icon size={18} className="text-white/20 group-hover:text-white/40" />
            <span>{item.name}</span>
          </div>
        ))}
      </nav>

      <div className="mt-auto pt-6 border-t border-white/5 text-[11px] text-white/30 space-y-2">
        <p>Mainnet Version v1.0.4</p>
        <p className="flex items-center gap-1.5 font-mono">
          <span className="w-1.5 h-1.5 rounded-full bg-dash-success"></span>
          Nodes: Synchronized
        </p>
      </div>
    </aside>
  );
};

export default Sidebar;
