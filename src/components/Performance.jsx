import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, 
  ResponsiveContainer, Legend, Cell, ComposedChart, Line 
} from 'recharts';
import { Zap, ShieldCheck, AlertCircle, PieChart, Activity } from 'lucide-react';

const performanceData = [
  { name: 'Team A', actual: 4000, target: 5000 },
  { name: 'Team B', actual: 5200, target: 4500 },
  { name: 'Team C', actual: 3800, target: 5000 },
  { name: 'Team D', actual: 6100, target: 5500 },
];

export default function Performance({ darkMode }) {
  // Theme logic
  const cardClass = darkMode 
    ? 'bg-slate-900 border-slate-800 text-white' 
    : 'bg-white border-slate-100 text-slate-900';

  const headingColor = darkMode ? 'text-white' : 'text-slate-900';
  const textSecondary = darkMode ? 'text-slate-400' : 'text-slate-500';

  return (
    <div className="space-y-6 md:space-y-8 animate-in fade-in slide-in-from-right-4 duration-500 pb-10">
      
      {/* HEADER SECTION */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className={`text-2xl md:text-3xl font-black tracking-tight ${headingColor}`}>
            AI Performance Forecasting
          </h1>
          <p className={`${textSecondary} font-medium text-sm md:text-base`}>
            Predictive analysis of sales velocity and team efficiency.
          </p>
        </div>
        <div className={`flex items-center gap-2 px-4 py-2 rounded-2xl border transition-colors
          ${darkMode ? 'bg-blue-500/10 border-blue-500/20 text-blue-400' : 'bg-blue-50 border-blue-100 text-blue-600'}`}>
          <Zap size={18} className="animate-pulse fill-current"/>
          <span className="text-xs font-black uppercase tracking-wider">NVIDIA Prediction Active</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
        
        {/* BIG CHART: TARGET VS ACTUAL */}
        <div className={`lg:col-span-2 p-5 md:p-8 rounded-[2rem] md:rounded-[2.5rem] border shadow-sm transition-all ${cardClass}`}>
          <h3 className={`font-black text-base md:text-lg mb-8 uppercase tracking-tight flex items-center gap-2 ${headingColor}`}>
            <Activity className="text-blue-500" size={20}/> Quota Attainment
          </h3>
          <div className="h-[300px] md:h-[350px] w-full min-w-0">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={performanceData}>
                <CartesianGrid 
                  strokeDasharray="3 3" 
                  vertical={false} 
                  stroke={darkMode ? "#1e293b" : "#f1f5f9"} 
                />
                <XAxis 
                  dataKey="name" 
                  stroke={darkMode ? "#475569" : "#94a3b8"} 
                  tick={{ fill: darkMode ? "#94a3b8" : "#64748b", fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: darkMode ? "#475569" : "#94a3b8", fontSize: 12 }} 
                />
                <Tooltip 
                  cursor={{fill: darkMode ? "#1e293b" : "#f8fafc"}}
                  contentStyle={{ 
                    backgroundColor: darkMode ? "#0f172a" : "#ffffff", 
                    border: "none", 
                    borderRadius: "12px",
                    color: darkMode ? "#f8fafc" : "#0f172a",
                    boxShadow: "0 10px 15px -3px rgba(0,0,0,0.1)"
                  }} 
                />
                <Legend verticalAlign="top" align="right" height={36} iconType="circle" />
                <Bar 
                  dataKey="actual" 
                  fill="#3b82f6" 
                  radius={[8, 8, 0, 0]} 
                  barSize={window.innerWidth < 768 ? 20 : 40} 
                />
                <Line 
                  type="monotone" 
                  dataKey="target" 
                  stroke="#6366f1" 
                  strokeWidth={3} 
                  dot={{ r: 4, fill: "#6366f1" }} 
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* AI LEAD SCORING WIDGET */}
        <div className="bg-slate-900 p-6 md:p-8 rounded-[2rem] md:rounded-[2.5rem] text-white shadow-2xl shadow-blue-900/20 flex flex-col justify-between">
          <div>
            <h3 className="font-black text-base md:text-lg mb-6 flex items-center gap-2">
              <PieChart className="text-blue-400" size={20}/> Pipeline Health
            </h3>
            <div className="space-y-6">
              <ScoreItem label="High Intent Leads" value="78%" color="bg-blue-500" />
              <ScoreItem label="Nurture Required" value="15%" color="bg-indigo-400" />
              <ScoreItem label="At Risk / Churn" value="7%" color="bg-red-400" />
            </div>
          </div>
          
          <div className="mt-8 p-4 md:p-5 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-sm">
            <p className="text-[10px] font-black text-blue-300 uppercase tracking-widest mb-2 flex items-center gap-1">
              <Zap size={12}/> AI Recommendation
            </p>
            <p className="text-xs md:text-sm text-slate-300 leading-relaxed italic font-medium">
              "Team D is projected to exceed targets by 12%. Reallocate 'At Risk' leads to Marcus Wright for recovery."
            </p>
          </div>
        </div>
      </div>

      {/* TEAM EFFICIENCY TABLE */}
      <div className={`${cardClass} rounded-[2rem] md:rounded-[2.5rem] border shadow-sm overflow-hidden`}>
        <div className="p-6 md:p-8 border-b border-inherit bg-inherit">
          <h3 className={`font-black uppercase tracking-tight text-sm md:text-base ${headingColor}`}>
            Lead Conversion Efficiency
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[600px]">
            <thead className={`${darkMode ? 'bg-slate-800/50' : 'bg-slate-50'} text-[10px] uppercase font-black tracking-widest text-slate-400`}>
              <tr>
                <th className="px-8 py-5">Representative</th>
                <th className="px-8 py-5">Avg Response</th>
                <th className="px-8 py-5">Win Rate</th>
                <th className="px-8 py-5 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-inherit transition-colors">
              <TeamRow name="Zain Zameer" time="1.2h" rate="72%" status="Elite" darkMode={darkMode} />
              <TeamRow name="Abdul Rehman" time="2.5h" rate="64%" status="Stable" darkMode={darkMode} />
              <TeamRow name="Dawood" time="4.1h" rate="48%" status="Warning" darkMode={darkMode} />
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// --- SUB-COMPONENTS ---

function ScoreItem({ label, value, color }) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-[10px] font-black uppercase tracking-wider">
        <span className="text-slate-400">{label}</span>
        <span className="text-white">{value}</span>
      </div>
      <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
        <div 
          className={`h-full ${color} transition-all duration-1000 ease-out shadow-[0_0_10px_rgba(59,130,246,0.4)]`} 
          style={{ width: value }} 
        />
      </div>
    </div>
  );
}

function TeamRow({ name, time, rate, status, darkMode }) {
  const isWarning = status === 'Warning';
  const nameColor = darkMode ? 'text-white' : 'text-slate-900';
  
  return (
    <tr className={`${darkMode ? 'hover:bg-white/5' : 'hover:bg-slate-50'} transition-colors group`}>
      <td className={`px-8 py-6 font-bold ${nameColor}`}>{name}</td>
      <td className="px-8 py-6 text-slate-500 font-medium text-sm">{time}</td>
      <td className="px-8 py-6">
        <div className="flex items-center gap-3">
           <div className={`w-20 h-1.5 rounded-full overflow-hidden ${darkMode ? 'bg-slate-700' : 'bg-slate-100'}`}>
              <div className="h-full bg-blue-500 transition-all duration-700" style={{width: rate}} />
           </div>
           <span className={`text-xs font-black ${nameColor}`}>{rate}</span>
        </div>
      </td>
      <td className="px-8 py-6 text-right">
        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase
          ${isWarning 
            ? 'bg-red-500/10 text-red-500 border border-red-500/20' 
            : 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20'}`}>
          {isWarning ? <AlertCircle size={12}/> : <ShieldCheck size={12}/>} {status}
        </span>
      </td>
    </tr>
  );
}