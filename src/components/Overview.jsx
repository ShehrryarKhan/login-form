import React from 'react';
import { TrendingUp, Users, DollarSign, Target, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Mon', conversion: 24 },
  { name: 'Tue', conversion: 35 },
  { name: 'Wed', conversion: 20 },
  { name: 'Thu', conversion: 45 },
  { name: 'Fri', conversion: 38 },
  { name: 'Sat', conversion: 55 },
  { name: 'Sun', conversion: 42 },
];

export default function Overview({ darkMode }) {
  const cardClass = darkMode 
    ? 'bg-slate-900 border-slate-800 text-white' 
    : 'bg-white border-slate-100 text-slate-900';

  const textSecondary = darkMode ? 'text-slate-400' : 'text-slate-500';
  const headingColor = darkMode ? 'text-white' : 'text-slate-900';

  return (
    <div className="space-y-6 md:space-y-8 animate-in fade-in duration-500 pb-10">
      {/* HEADER SECTION */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className={`text-2xl md:text-3xl font-black tracking-tight ${headingColor}`}>
            Executive Overview
          </h1>
          <p className={`${textSecondary} font-medium text-sm md:text-base`}>
            Welcome back, Admin. Here is what happened today.
          </p>
        </div>
        <div className={`flex gap-1 p-1 rounded-xl border shadow-sm transition-colors ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
          <button className={`px-3 py-1.5 text-[10px] md:text-xs font-bold rounded-lg transition-all ${darkMode ? 'bg-blue-600 text-white' : 'bg-slate-900 text-white'}`}>
            Real-time
          </button>
          <button className={`px-3 py-1.5 text-[10px] md:text-xs font-bold transition-all ${darkMode ? 'text-slate-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}>
            Historical
          </button>
        </div>
      </div>

      {/* KPI GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <StatCard icon={DollarSign} label="Total Revenue" value="$128,430" growth="+12.5%" color="blue" darkMode={darkMode} />
        <StatCard icon={Users} label="New Leads" value="42" growth="+18.2%" color="indigo" darkMode={darkMode} />
        <StatCard icon={Target} label="Close Rate" value="64.2%" growth="-2.4%" color="emerald" isLoss={true} darkMode={darkMode} />
        <StatCard icon={TrendingUp} label="Pipeline" value="$450k" growth="+5.7%" color="violet" darkMode={darkMode} />
      </div>

      {/* CHART & ACTIVITY SECTION */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
        <div className={`lg:col-span-2 p-5 md:p-8 rounded-[2rem] md:rounded-[2.5rem] border shadow-sm transition-all ${cardClass}`}>
          <div className="flex items-center justify-between mb-8">
            <h3 className={`font-black text-base md:text-lg uppercase tracking-tight ${headingColor}`}>
              Conversion Velocity
            </h3>
            <button className="text-blue-500 text-[10px] font-black uppercase tracking-widest hover:text-blue-400 transition-colors">
              Full Report
            </button>
          </div>
          
          {/* FIXED CHART CONTAINER */}
          <div className="h-[250px] md:h-[300px] w-full min-h-[250px] relative">
            <ResponsiveContainer width="100%" height="100%" debounce={1}>
              <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorCon" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={darkMode ? 0.3 : 0.1}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid 
                  strokeDasharray="3 3" 
                  vertical={false} 
                  stroke={darkMode ? "#1e293b" : "#f1f5f9"} 
                />
                <XAxis 
                  dataKey="name" 
                  stroke={darkMode ? "#475569" : "#94a3b8"} 
                  tick={{ fill: darkMode ? "#94a3b8" : "#64748b", fontSize: 10 }}
                  axisLine={false}
                  tickLine={false}
                  dy={10}
                />
                <YAxis hide />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: darkMode ? "#0f172a" : "#ffffff", 
                    border: "none", 
                    borderRadius: "12px",
                    color: darkMode ? "#f8fafc" : "#0f172a",
                    boxShadow: "0 10px 15px -3px rgba(0,0,0,0.1)"
                  }} 
                />
                <Area 
                  type="monotone" 
                  dataKey="conversion" 
                  stroke="#6366f1" 
                  strokeWidth={3} 
                  fillOpacity={1} 
                  fill="url(#colorCon)" 
                  animationDuration={1500}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* RECENT SIGNALS */}
        <div className={`p-6 md:p-8 rounded-[2rem] md:rounded-[2.5rem] border shadow-sm transition-all ${cardClass}`}>
          <h3 className={`font-black text-base md:text-lg mb-6 uppercase tracking-tight ${headingColor}`}>
            Recent Signals
          </h3>
          <div className="space-y-5 md:space-y-6">
            <SignalItem user="Sarah" action="Closed Deal" time="2m ago" darkMode={darkMode} />
            <SignalItem user="James" action="New Lead" time="15m ago" darkMode={darkMode} />
            <SignalItem user="AI Bot" action="Report Ready" time="1h ago" darkMode={darkMode} />
            <SignalItem user="System" action="Data Synced" time="2h ago" darkMode={darkMode} />
          </div>
        </div>
      </div>
    </div>
  );
}

// --- SUB-COMPONENTS ---

function StatCard({ icon: Icon, label, value, growth, color, isLoss, darkMode }) {
  const cardBg = darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100';
  const valColor = darkMode ? 'text-white' : 'text-slate-900';

  return (
    <div className={`${cardBg} p-5 md:p-6 rounded-[1.5rem] md:rounded-[2rem] border shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group`}>
      <div className={`w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl flex items-center justify-center mb-4 transition-all 
        ${darkMode ? `bg-${color}-500/10 text-${color}-400 group-hover:bg-${color}-600 group-hover:text-white` 
                   : `bg-${color}-50 text-${color}-600 group-hover:bg-${color}-600 group-hover:text-white`}`}>
        <Icon size={20} className="md:size-[24px]" />
      </div>
      <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{label}</p>
      <div className="flex items-end justify-between mt-1">
        <h3 className={`text-xl md:text-2xl font-black ${valColor}`}>{value}</h3>
        <div className={`flex items-center text-[10px] font-black ${isLoss ? 'text-red-500' : 'text-emerald-500'}`}>
          {isLoss ? <ArrowDownRight size={14}/> : <ArrowUpRight size={14}/>} {growth}
        </div>
      </div>
    </div>
  );
}

function SignalItem({ user, action, time, darkMode }) {
  return (
    <div className="flex items-center gap-4">
      <div className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.6)]" />
      <div className="flex-1">
        <p className={`text-sm font-bold ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>
          {user} <span className="font-medium text-slate-500">{action}</span>
        </p>
        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">{time}</p>
      </div>
    </div>
  );
}