import React from 'react';
import { Shield, Cpu, Bell, User, Save, Globe, Lock } from 'lucide-react';

export default function Settings({ darkMode }) {
  const cardClass = darkMode 
    ? 'bg-slate-900 border-slate-800 text-white' 
    : 'bg-white border-slate-100 text-slate-900';

  const inputClass = darkMode
    ? 'bg-slate-800 border-slate-700 text-white placeholder:text-slate-500 focus:ring-blue-500/20'
    : 'bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:ring-blue-600/10';

  const headingColor = darkMode ? 'text-white' : 'text-slate-900';

  return (
    <div className="max-w-4xl mx-auto space-y-6 md:space-y-8 animate-in slide-in-from-bottom-4 duration-500 pb-10">
      <div className="px-2">
        <h1 className={`text-2xl md:text-3xl font-black tracking-tight ${headingColor}`}>System Configuration</h1>
        <p className="text-slate-500 font-medium text-sm">Manage your CRM workspace and AI integration settings.</p>
      </div>

      <div className="grid gap-6">
        {/* Profile Section */}
        <section className={`${cardClass} p-6 md:p-8 rounded-[2rem] border shadow-sm`}>
          <div className="flex items-center gap-4 mb-8">
            <div className={`w-10 h-10 md:w-12 md:h-12 rounded-xl flex items-center justify-center 
              ${darkMode ? 'bg-slate-800 text-slate-400' : 'bg-slate-100 text-slate-600'}`}>
              <User size={22}/>
            </div>
            <h3 className="font-black text-lg md:text-xl">Admin Profile</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Display Name</label>
              <input className={`w-full p-3 md:p-4 rounded-2xl border outline-none transition-all ${inputClass}`} placeholder="Nexus Admin" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
              <input className={`w-full p-3 md:p-4 rounded-2xl border outline-none transition-all ${inputClass}`} placeholder="admin@nexus.ai" />
            </div>
          </div>
        </section>

        {/* AI Configuration Section */}
        <section className={`${cardClass} p-6 md:p-8 rounded-[2rem] border shadow-sm border-l-4 border-l-blue-600`}>
          <div className="flex items-center gap-4 mb-8">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-blue-600/10 text-blue-500 rounded-xl flex items-center justify-center">
              <Cpu size={22}/>
            </div>
            <div>
              <h3 className="font-black text-lg md:text-xl">NVIDIA Intelligence</h3>
              <p className="text-[10px] text-blue-500 font-bold uppercase tracking-widest">Llama-3.1-405b Integration</p>
            </div>
          </div>
          
          <div className="space-y-6">
            <div className={`flex items-center justify-between p-4 rounded-2xl border ${darkMode ? 'bg-slate-950/50 border-slate-800' : 'bg-slate-50 border-slate-100'}`}>
              <div className="pr-4">
                <p className="font-bold text-sm">Autonomous Analysis</p>
                <p className="text-xs text-slate-500">Enable AI to generate proactive PDF insights.</p>
              </div>
              <div className="w-10 h-5 md:w-12 md:h-6 bg-blue-600 rounded-full relative cursor-pointer">
                <div className="absolute right-1 top-1 w-3 h-3 md:w-4 md:h-4 bg-white rounded-full shadow-sm" />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">AI Endpoint Proxy</label>
              <div className="relative">
                <Globe size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input className={`w-full pl-12 pr-4 py-3 md:py-4 rounded-2xl border outline-none transition-all ${inputClass}`} placeholder="https://api.nvidia.com/v1" />
              </div>
            </div>
          </div>
        </section>

        {/* ACTIONS */}
        <div className="flex flex-col sm:flex-row justify-end gap-3 md:gap-4 pt-4">
          <button className="px-6 py-4 font-bold text-slate-500 hover:text-slate-900 dark:hover:text-white transition order-2 sm:order-1">
            Discard Changes
          </button>
          <button className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-black shadow-xl shadow-blue-600/30 flex items-center justify-center gap-2 hover:bg-blue-700 active:scale-95 transition-all order-1 sm:order-2">
            <Save size={20}/> Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}