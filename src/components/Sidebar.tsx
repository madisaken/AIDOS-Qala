import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Map as MapIcon, 
  Building2, 
  FileCheck, 
  BarChart3, 
  Settings,
  LogOut,
  Layers
} from 'lucide-react';
import { cn } from '../lib/utils';

const navItems = [
  { icon: LayoutDashboard, label: 'Дашборд', path: '/' },
  { icon: Layers, label: 'Маркетплейс участков', path: '/marketplace' },
  { icon: MapIcon, label: 'Карта города', path: '/map' },
  { icon: FileCheck, label: 'Трекер разрешений', path: '/permits' },
  { icon: BarChart3, label: 'Мониторинг проекта', path: '/monitoring' },
];

export function Sidebar() {
  return (
    <aside className="w-64 h-screen bg-white border-r border-slate-200 flex flex-col fixed left-0 top-0 z-50">
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center text-white font-bold text-xl">
          A
        </div>
        <div>
          <h1 className="font-bold text-lg leading-tight">AIDOS</h1>
          <p className="text-[10px] text-slate-500 uppercase tracking-widest">Alatau Data OS</p>
        </div>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => cn(
              "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
              isActive 
                ? "bg-accent/10 text-accent" 
                : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            )}
          >
            <item.icon size={18} />
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-100">
        <div className="bg-slate-50 rounded-xl p-3 mb-4">
          <p className="text-[10px] font-semibold text-slate-400 uppercase mb-1">Роль</p>
          <p className="text-sm font-bold text-slate-700">Инвестор / Застройщик</p>
        </div>
        <button className="flex items-center gap-3 w-full px-3 py-2 text-sm font-medium text-slate-600 hover:text-danger transition-colors">
          <LogOut size={18} />
          Выйти
        </button>
      </div>
    </aside>
  );
}
