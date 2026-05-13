"use client";
import React from 'react';
//import { useRouter } from "next/navigation";
import { Zap, Target, Clock, Star, BrainCircuit } from 'lucide-react';
//import Image from "next/image";
//import MyButton from "@/components/MyButon";

export default function HomePage() {
  return (
    <div className="flex h-full min-h-[calc(100vh-64px)]">
      
      {/* --- Center Content (Main Focus) --- */}
      <div className="flex-1 p-8 space-y-8 overflow-y-auto">
        <section className="flex justify-between items-end">
          <div>
            <h1 className="text-4xl font-bold mb-2">Good Evening, Aminah 🌙</h1>
            <p className="text-slate-500">You have 3 important tasks today.</p>
          </div>
          <div className="flex gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold">85%</div>
              <div className="text-xs text-slate-400 uppercase">Productivity</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">4.5h</div>
              <div className="text-xs text-slate-400 uppercase">Focus Time</div>
            </div>
          </div>
        </section>

        {/* Timeline & Quick Actions */}
        <div className="grid grid-cols-12 gap-8">
          <div className="col-span-8 bg-white dark:bg-slate-950 rounded-3xl p-6 border dark:border-slate-800 shadow-sm">
            <h3 className="text-lg font-bold mb-6">Today Schedule</h3>
            <div className="space-y-6 relative before:absolute before:left-3 before:top-2 before:bottom-2 before:w-[2px] before:bg-slate-100 dark:before:bg-slate-800">
              <ScheduleItem time="08:00" task="Research & Planning" color="bg-purple-500" />
              <ScheduleItem time="10:00" task="Computer Engineering Class" color="bg-blue-500" />
              <ScheduleItem time="13:00" task="Water Rescue Drone Project" color="bg-orange-500" />
              <ScheduleItem time="20:00" task="Frontend Learning & Refactoring" color="bg-emerald-500" />
            </div>
          </div>

          <div className="col-span-4 space-y-4">
            <h3 className="text-lg font-bold mb-2">Quick Actions</h3>
            <ActionButton icon={<Zap />} label="Add Task" color="bg-blue-600" />
            <ActionButton icon={<Target />} label="New Event" color="bg-purple-600" />
            <ActionButton icon={<Clock />} label="Focus Mode" color="bg-orange-600" />
            <ActionButton icon={<BrainCircuit />} label="AI Plan" color="bg-emerald-600" />
            
            <div className="mt-8 bg-gradient-to-br from-indigo-600 to-blue-700 p-6 rounded-3xl text-white shadow-xl">
              <p className="text-xs opacity-80 mb-2">Current Focus Session</p>
              <h4 className="text-4xl font-bold mb-4">25:00</h4>
              <div className="flex justify-between items-center text-sm">
                <span>Working on Prisma Setup</span>
                <span className="bg-white/20 px-2 py-1 rounded">2/4 Streak</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* --- Right Sidebar (1/3) --- */}
      <aside className="w-80 border-l dark:border-slate-800 p-6 bg-slate-50/50 dark:bg-slate-950/50 space-y-8">
        <div className="bg-white dark:bg-slate-950 p-4 rounded-2xl border dark:border-slate-800 text-center font-bold">
          {/* Mini Calendar Mockup */}
          <div className="grid grid-cols-7 gap-2 text-xs">
            <span className="text-slate-400">S</span><span className="text-slate-400">M</span><span className="text-slate-400">T</span>
            <span className="text-slate-400">W</span><span className="text-slate-400">T</span><span className="text-slate-400">F</span><span className="text-slate-400">S</span>
            {Array.from({length: 31}).map((_, i) => (
              <div key={i} className={`p-1 rounded-lg cursor-pointer ${i+1 === 13 ? 'bg-blue-600 text-white' : 'hover:bg-slate-100 dark:hover:bg-slate-800'}`}>
                {i + 1}
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2"><Star className="w-5 h-5 text-yellow-500" /> Priority Tasks</h3>
          <div className="space-y-3">
            <PriorityCard label="Urgent: Fix Database Error" type="urgent" />
            <PriorityCard label="Overdue: Weekly Report" type="overdue" />
            <PriorityCard label="Important: Meet Advisor" type="important" />
          </div>
        </div>
      </aside>
    </div>
  );
}

function ScheduleItem({ time, task, color }: { time: string, task: string, color: string }) {
  return (
    <div className="flex gap-6 items-start group cursor-pointer">
      <div className="w-16 text-sm text-slate-400 pt-1 font-medium">{time}</div>
      <div className={`flex-1 p-3 rounded-2xl border-l-4 ${color} bg-slate-50 dark:bg-slate-900 hover:shadow-md transition-all`}>
        <span className="font-semibold block">{task}</span>
        <span className="text-xs text-slate-500">Tap to expand detail</span>
      </div>
    </div>
  );
}

function ActionButton({ icon, label, color }: { icon: React.ReactNode, label: string, color: string }) {
  return (
    <button className={`w-full flex items-center gap-4 p-4 rounded-2xl text-white font-bold transition-transform active:scale-95 ${color}`}>
      {React.cloneElement(icon as React.ReactElement, { className: 'w-6 h-6' })}
      {label}
    </button>
  );
}

function PriorityCard({ label, type }: { label: string, type: 'urgent' | 'overdue' | 'important' }) {
  const styles = {
    urgent: 'border-red-500 bg-red-50 dark:bg-red-900/20 text-red-600',
    overdue: 'border-orange-500 bg-orange-50 dark:bg-orange-900/20 text-orange-600',
    important: 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 text-blue-600'
  };
  return (
    <div className={`p-3 rounded-xl border-l-4 ${styles[type]} text-sm font-medium`}>
      {label}
    </div>
  );
}
