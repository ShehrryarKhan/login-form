import React, { useState } from 'react';
import { 
  Search, UserPlus, Filter, MoreHorizontal, Mail, Phone, 
  Download, FileText, Sparkles, MessageSquare, Trash2, 
  ExternalLink, ChevronRight, Zap
} from 'lucide-react';

const leadsData = [
  { id: 1, name: 'Shehryar', company: 'TechFlow', email: 'sherry@techflow.io', status: 'Hot', value: '$12,000', phone: '+1 (555) 012-3456', lastContact: '2 hours ago', notes: 'Interested in enterprise license.' },
  { id: 2, name: 'Okasha', company: 'BuildRight', email: 'bob@build.com', status: 'Warm', value: '$8,500', phone: '+1 (555) 098-7654', lastContact: 'Yesterday', notes: 'Budget approval pending Q3.' },
  { id: 3, name: 'Mustafa', company: 'NovaSoft', email: 'charlie@nova.io', status: 'Cold', value: '$3,200', phone: '+1 (555) 234-5678', lastContact: '3 days ago', notes: 'Follow up after product demo.' },
];

export default function Leads({ darkMode }) {
  const [selectedLead, setSelectedLead] = useState(null);
  const [isAiProcessing, setIsAiProcessing] = useState(false);

  const cardClass = darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-100 text-slate-900';
  const inputClass = darkMode ? 'bg-slate-800 border-slate-700 text-white placeholder:text-slate-500' : 'bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400';

  const triggerAiAnalysis = (lead) => {
    setIsAiProcessing(true);
    // Simulate NVIDIA AI Analysis
    setTimeout(() => {
      setSelectedLead({ ...lead, aiSummary: `Based on contact history, ${lead.name} has a 85% probability of closing if followed up within 24 hours. Recommend offering the "Spring Bundle".` });
      setIsAiProcessing(false);
    }, 1500);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
      
      {/* 1. DYNAMIC HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className={`text-2xl md:text-4xl font-black tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            Pipeline Management
          </h1>
          <p className="text-slate-500 font-medium text-sm md:text-base flex items-center gap-2">
            <Zap size={16} className="text-yellow-500 fill-yellow-500"/> 
            {leadsData.length} active opportunities synced via NVIDIA Intelligence
          </p>
        </div>
        <div className="flex gap-2 w-full md:w-auto">
          <button className="flex-1 md:flex-none bg-blue-600 text-white px-6 py-3 rounded-2xl font-black flex items-center justify-center gap-2 shadow-lg shadow-blue-600/30 hover:bg-blue-700 active:scale-95 transition-all">
            <UserPlus size={18}/> New Lead
          </button>
        </div>
      </div>

      {/* 2. ADVANCED FILTERS */}
      <div className={`${cardClass} p-2 md:p-3 rounded-3xl border flex flex-col lg:flex-row gap-3 shadow-sm`}>
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input className={`w-full pl-12 pr-4 py-3 rounded-2xl outline-none border transition-all ${inputClass}`} placeholder="Search by name, company, or AI tag..." />
        </div>
        <div className="flex gap-2">
          <button className={`flex-1 lg:flex-none px-5 py-3 rounded-2xl border font-bold flex items-center justify-center gap-2 transition-colors ${darkMode ? 'border-slate-700 hover:bg-slate-800' : 'border-slate-200 hover:bg-slate-100'}`}>
            <Filter size={18}/> <span className="text-sm">Filters</span>
          </button>
          <button className={`flex-1 lg:flex-none px-5 py-3 rounded-2xl border font-bold flex items-center justify-center gap-2 transition-colors ${darkMode ? 'border-slate-700 hover:bg-slate-800' : 'border-slate-200 hover:bg-slate-100'}`}>
            <Download size={18}/> <span className="text-sm">Export</span>
          </button>
        </div>
      </div>

      {/* 3. RESPONSIVE LEAD GRID / TABLE */}
      <div className={`rounded-[2.5rem] border overflow-hidden shadow-xl ${cardClass}`}>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[800px] lg:min-w-full">
            <thead className={`${darkMode ? 'bg-slate-800/50' : 'bg-slate-50'} text-[10px] uppercase font-black tracking-widest text-slate-400`}>
              <tr>
                <th className="px-8 py-5">Prospect Details</th>
                <th className="px-8 py-5">Status / Score</th>
                <th className="px-8 py-5">Value</th>
                <th className="px-8 py-5">Last Activity</th>
                <th className="px-8 py-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-inherit">
              {leadsData.map(lead => (
                <tr key={lead.id} className={`group transition-all ${darkMode ? 'hover:bg-blue-500/5' : 'hover:bg-blue-50/50'}`}>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center font-black text-xs ${darkMode ? 'bg-slate-800 text-blue-400' : 'bg-blue-100 text-blue-600'}`}>
                        {lead.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="font-bold text-base group-hover:text-blue-500 transition-colors">{lead.name}</p>
                        <p className="text-xs text-slate-500 font-medium uppercase tracking-tighter">{lead.company}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-3">
                      <StatusBadge status={lead.status} />
                      <div className="flex items-center text-[10px] font-black text-blue-500 bg-blue-500/10 px-2 py-0.5 rounded-md">
                        <Sparkles size={10} className="mr-1"/> AI 94
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <p className="font-black text-slate-900 dark:text-white">{lead.value}</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase">Estimated</p>
                  </td>
                  <td className="px-8 py-6 text-sm text-slate-500 font-medium">{lead.lastContact}</td>
                  <td className="px-8 py-6 text-right">
                    <div className="flex justify-end gap-2">
                      <button 
                        onClick={() => triggerAiAnalysis(lead)}
                        className={`p-2 rounded-xl transition-all ${darkMode ? 'hover:bg-slate-800 text-blue-400' : 'hover:bg-blue-50 text-blue-600'}`}>
                        <Sparkles size={18}/>
                      </button>
                      <button 
                        onClick={() => setSelectedLead(lead)}
                        className={`p-2 rounded-xl transition-all ${darkMode ? 'hover:bg-slate-800 text-slate-400' : 'hover:bg-slate-100 text-slate-600'}`}>
                        <ExternalLink size={18}/>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 4. AI INSIGHT OVERLAY (Slide-over) */}
      {selectedLead && (
        <>
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[110] transition-opacity" onClick={() => setSelectedLead(null)} />
          <div className={`fixed inset-y-0 right-0 w-full sm:w-[500px] z-[120] shadow-2xl transform transition-transform duration-500 ease-out p-6 md:p-8
            ${darkMode ? 'bg-slate-900 border-l border-slate-800 text-white' : 'bg-white border-l border-slate-200 text-slate-900'}`}>
            
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-black tracking-tight">Lead Intelligence</h2>
              <button onClick={() => setSelectedLead(null)} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full">
                <X size={24}/>
              </button>
            </div>

            <div className="space-y-8">
              <div className="flex items-center gap-4 p-6 bg-blue-600 rounded-[2rem] text-white">
                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center text-2xl font-black">
                  {selectedLead.name[0]}
                </div>
                <div>
                  <h3 className="text-xl font-bold">{selectedLead.name}</h3>
                  <p className="text-blue-100 font-medium">{selectedLead.company}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <QuickStat label="Win Probability" value="84%" icon={Zap} />
                <QuickStat label="Lead Score" value="A+" icon={Sparkles} />
              </div>

              <div className={`p-6 rounded-[2rem] border ${darkMode ? 'bg-slate-950/50 border-slate-800' : 'bg-slate-50 border-slate-100'}`}>
                <p className="text-[10px] font-black text-blue-500 uppercase tracking-widest mb-3">NVIDIA Llama Insight</p>
                <p className="text-sm leading-relaxed italic text-slate-500 dark:text-slate-400">
                  "{selectedLead.aiSummary || "Analysing conversation history... Predictive model suggests a high intent based on recent interactions."}"
                </p>
              </div>

              <div className="space-y-3">
                <h4 className="font-black text-xs uppercase tracking-widest text-slate-400">Contact Details</h4>
                <div className="space-y-2">
                  <ContactRow icon={Mail} value={selectedLead.email} />
                  <ContactRow icon={Phone} value={selectedLead.phone} />
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button className="flex-1 bg-blue-600 text-white py-4 rounded-2xl font-black shadow-lg shadow-blue-600/20">Send Email</button>
                <button className={`p-4 rounded-2xl border ${darkMode ? 'border-slate-700' : 'border-slate-200'}`}><MoreHorizontal/></button>
              </div>
            </div>
          </div>
        </>
      )}

      {/* 5. AI PROCESSING LOADER */}
      {isAiProcessing && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-slate-900/20 backdrop-blur-md">
          <div className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] shadow-2xl flex flex-col items-center gap-4 border border-blue-500/30">
            <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
            <p className="font-black text-blue-600 uppercase tracking-widest text-xs">Analyzing with NVIDIA</p>
          </div>
        </div>
      )}
    </div>
  );
}

// --- SUB-COMPONENTS ---

function StatusBadge({ status }) {
  const styles = {
    Hot: 'bg-red-500/10 text-red-500 border-red-500/20',
    Warm: 'bg-orange-500/10 text-orange-500 border-orange-500/20',
    Cold: 'bg-blue-500/10 text-blue-500 border-blue-500/20'
  };
  return (
    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase border ${styles[status]}`}>
      {status}
    </span>
  );
}

function QuickStat({ label, value, icon: Icon }) {
  return (
    <div className="p-4 bg-slate-100 dark:bg-slate-800 rounded-2xl">
      <div className="flex items-center gap-2 mb-1">
        <Icon size={14} className="text-blue-500"/>
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{label}</p>
      </div>
      <p className="text-xl font-black">{value}</p>
    </div>
  );
}

function ContactRow({ icon: Icon, value }) {
  return (
    <div className="flex items-center gap-3 p-3 rounded-xl border border-slate-100 dark:border-slate-800">
      <Icon size={16} className="text-slate-400" />
      <span className="text-sm font-medium">{value}</span>
    </div>
  );
}

function X({ size }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>;
}