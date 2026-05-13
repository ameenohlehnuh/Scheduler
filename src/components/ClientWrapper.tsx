"use client";
import React, { useState } from 'react';
import { 
  LayoutDashboard, Calendar, CheckSquare, Briefcase, 
  Leaf, StickyNote, BarChart3, Settings, Plus, Bell, 
  Search, Moon, Sun, User 
} from 'lucide-react';

export default function ClientWrapper({ children }: { children: React.ReactNode }) {
  const [isDark, setIsDark] = useState(false);

  return (
    <div className={isDark ? 'dark' : ''}>
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 transition-colors">
        
        {/* --- Top Navbar --- */}
        <header className="h-16 border-b dark:border-slate-800 bg-white dark:bg-slate-950 flex items-center justify-between px-6 sticky top-0 z-50">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center font-bold text-white text-xl">S</div>
            <span className="text-xl font-bold tracking-tight">SmartScheduler</span>
          </div>

          <div className="flex-1 max-w-xl mx-10 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search task..." 
              className="w-full bg-slate-100 dark:bg-slate-800 rounded-full py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            />
          </div>

          <div className="flex items-center gap-3">
            <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-all"><Plus className="w-5 h-5" /></button>
            <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg relative"><Bell className="w-5 h-5" /><span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span></button>
            <button onClick={() => setIsDark(!isDark)} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg">{isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}</button>
            <div className="h-8 w-[1px] bg-slate-200 dark:bg-slate-800 mx-2"></div>
            <div className="flex items-center gap-2 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 p-1 rounded-lg">
              <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center"><User className="w-5 h-5 text-white" /></div>
            </div>
          </div>
        </header>

        <div className="flex">
          {/* --- Left Sidebar --- */}
          <aside className="w-64 h-[calc(100vh-64px)] border-r dark:border-slate-800 sticky top-16 p-4 flex flex-col justify-between overflow-y-auto">
            <nav className="space-y-1">
              <NavItem icon={<LayoutDashboard />} label="Dashboard" active />
              <NavItem icon={<Calendar />} label="Calendar" />
              <NavItem icon={<CheckSquare />} label="Tasks" />
              <NavItem icon={<Briefcase />} label="Projects" />
              <NavItem icon={<Leaf />} label="Habit Tracker" />
              <NavItem icon={<StickyNote />} label="Notes" />
              <NavItem icon={<BarChart3 />} label="Analytics" />
              <NavItem icon={<Settings />} label="Settings" />
            </nav>
            
            <div className="mt-8 space-y-6 pt-6 border-t dark:border-slate-800">
              <div>
                <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Upcoming Deadlines</h4>
                <div className="space-y-2">
                  <div className="text-sm bg-red-50 dark:bg-red-900/20 text-red-600 p-2 rounded-lg border border-red-100 dark:border-red-900/30">Prisma Migration (2h)</div>
                </div>
              </div>
              <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl">
                <p className="text-xs text-blue-600 mb-1">Today's Mood 🌤️</p>
                <div className="h-2 w-full bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                  <div className="w-[85%] h-full bg-blue-500"></div>
                </div>
                <p className="text-[10px] mt-2 text-blue-400">85% Productivity Flow</p>
              </div>
            </div>
          </aside>

          {/* --- Content Area --- */}
          <main className="flex-1">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}

// ย้าย NavItem มาไว้ข้างล่างในไฟล์เดียวกันได้ครับ
function NavItem({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) {
  return (
    <div className={`flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-all ${active ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-600' : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500'}`}>
      {React.cloneElement(icon as React.ReactElement, { className: 'w-5 h-5' })}
      <span className="font-medium">{label}</span>
    </div>
  );
}