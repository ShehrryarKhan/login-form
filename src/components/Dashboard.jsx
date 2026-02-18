import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, Users, BarChart3, Settings, LogOut, 
  MessageSquare, Menu, X, Sun, Moon, Send, Cpu, Zap, Sparkles
} from 'lucide-react';
import Overview from './Overview';
import Leads from './Leads';
import Performance from './Performance';
import SettingsPage from './Settings';

export default function Dashboard({ user, onLogout }) {
  // --- CORE STATE ---
  const [activeTab, setActiveTab] = useState('Overview');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  // --- AURA AI CHAT STATE ---
  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState([
    { role: 'ai', text: "Hello! I'm Aura, your intelligence partner. I've finished scanning your pipeline—we have some high-velocity leads that need your attention. How can I assist?" }
  ]);

  const themeClass = darkMode ? 'dark bg-slate-950 text-white' : 'bg-[#f8fafc] text-slate-900';

  // --- CHAT LOGIC (Aura Personality) ---
  const handleChat = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg = { role: 'user', text: chatInput };
    setMessages(prev => [...prev, userMsg]);
    const query = chatInput.toLowerCase();
    setChatInput('');

    // Simulate Aura thinking
    setTimeout(() => {
      let response = "";
      if (query.includes('tax')) {
        response = "Based on your $128,430 revenue, I've projected your current tax liability at 21%. You can adjust these parameters in System Configuration.";
      } else if (query.includes('sale') || query.includes('performance')) {
        response = "Sales are looking strong! We're at 104% of this month's target. Would you like me to generate a Performance PDF for the stakeholders?";
      } else if (query.includes('lead')) {
        response = "You have 3 'Hot' leads from TechFlow and NovaSoft. I recommend reaching out to Alice Johnson first—she just opened your last email.";
      } else {
        response = "I'm on it. I'll keep monitoring those metrics. Is there anything specific about the " + activeTab + " data you'd like me to analyze?";
      }

      setMessages(prev => [...prev, { role: 'ai', text: response }]);
    }, 800);
  };

  const renderContent = () => {
    const props = { darkMode };
    switch (activeTab) {
      case 'Overview': return <Overview {...props} />;
      case 'Leads': return <Leads {...props} />;
      case 'Performance': return <Performance {...props} />;
      case 'Settings': return <SettingsPage {...props} />;
      default: return <Overview {...props} />;
    }
  };

  return (
    <div className={`flex h-screen w-full overflow-hidden transition-colors duration-300 ${themeClass}`}>
      
      {/* MOBILE SIDEBAR OVERLAY */}
      {isSidebarOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] lg:hidden" onClick={() => setIsSidebarOpen(false)} />
      )}

      {/* SIDEBAR */}
      <aside className={`
        fixed inset-y-0 left-0 z-[70] w-72 transition-all duration-300 transform
        ${darkMode ? 'bg-slate-900 border-r border-slate-800' : 'bg-slate-900'}
        lg:relative lg:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="flex flex-col h-full p-6">
          
          {/* BRANDING: AURA INTELLIGENCE */}
          <div className="flex items-center justify-between mb-10 px-2">
            <div className="flex items-center gap-3 group cursor-pointer">
              <div className="w-11 h-11 bg-gradient-to-tr from-blue-600 to-indigo-400 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/40 group-hover:rotate-12 transition-transform duration-300">
                <Cpu className="text-white animate-pulse" size={24}/>
              </div>
              <div className="flex flex-col">
                <span className="text-white font-black text-2xl tracking-tighter leading-none uppercase">Aura</span>
                <span className="text-[10px] text-blue-400 font-bold uppercase tracking-[0.2em] mt-1">Intelligence</span>
              </div>
            </div>
            <button className="lg:hidden text-slate-400" onClick={() => setIsSidebarOpen(false)}><X/></button>
          </div>

          <nav className="flex-1 space-y-1">
            <NavItem icon={LayoutDashboard} label="Overview" active={activeTab === 'Overview'} onClick={() => {setActiveTab('Overview'); setIsSidebarOpen(false);}} />
            <NavItem icon={Users} label="Leads" active={activeTab === 'Leads'} onClick={() => {setActiveTab('Leads'); setIsSidebarOpen(false);}} />
            <NavItem icon={BarChart3} label="Performance" active={activeTab === 'Performance'} onClick={() => {setActiveTab('Performance'); setIsSidebarOpen(false);}} />
            <NavItem icon={Settings} label="Settings" active={activeTab === 'Settings'} onClick={() => {setActiveTab('Settings'); setIsSidebarOpen(false);}} />
          </nav>

          <button onClick={onLogout} className="mt-auto flex items-center gap-3 p-4 text-slate-400 hover:text-red-400 font-bold transition-all">
            <LogOut size={20}/> Logout
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
        <header className={`h-20 border-b px-4 md:px-8 flex items-center justify-between shrink-0 transition-colors
          ${darkMode ? 'bg-slate-950/80 border-slate-800' : 'bg-white/80 border-slate-100'} backdrop-blur-md`}>
          
          <div className="flex items-center gap-4">
            <button className="lg:hidden p-2 text-blue-600" onClick={() => setIsSidebarOpen(true)}><Menu/></button>
            <h2 className="hidden sm:block font-black text-slate-400 text-[10px] tracking-widest uppercase">{activeTab}</h2>
          </div>

          <div className="flex items-center gap-2 md:gap-4">
            <button onClick={() => setDarkMode(!darkMode)} className={`p-2.5 rounded-xl transition-all ${darkMode ? 'bg-slate-800 text-yellow-400 hover:bg-slate-700' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
              {darkMode ? <Sun size={20}/> : <Moon size={20}/>}
            </button>
            <button onClick={() => setIsChatOpen(true)} className="bg-blue-600 text-white px-4 md:px-5 py-2 md:py-2.5 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-blue-600/20 active:scale-95 transition-all text-xs md:text-sm">
              <MessageSquare size={18}/> <span className="hidden sm:inline">Ask Aura</span>
            </button>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 md:p-10 scroll-smooth">
          <div className="max-w-7xl mx-auto">
            {renderContent()}
          </div>
        </main>
      </div>

      {/* AURA AI DRAWER */}
      <div className={`fixed inset-y-0 right-0 z-[100] w-full sm:w-[420px] transition-all duration-500 ease-in-out transform flex flex-col shadow-2xl
        ${darkMode ? 'bg-slate-900 border-l border-slate-800' : 'bg-white border-l border-slate-200'}
        ${isChatOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        
        <div className="p-6 bg-slate-950 text-white flex justify-between items-center shrink-0 border-b border-white/5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-500/20 border border-blue-500/50 rounded-xl flex items-center justify-center">
              <div className="w-2 h-2 bg-blue-400 rounded-full animate-ping" />
            </div>
            <div>
              <h3 className="font-black text-sm tracking-tight leading-none text-white uppercase">Aura AI</h3>
              <p className="text-[9px] text-blue-400 font-bold uppercase tracking-widest mt-1">Neural Connection Active</p>
            </div>
          </div>
          <button onClick={() => setIsChatOpen(false)} className="p-2 hover:bg-white/10 rounded-xl transition-all"><X size={20}/></button>
        </div>
        
        <div className={`flex-1 p-6 overflow-y-auto space-y-4 ${darkMode ? 'bg-slate-950/50' : 'bg-slate-50/50'}`}>
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`p-4 rounded-2xl max-w-[85%] text-sm font-medium leading-relaxed
                ${m.role === 'user' 
                  ? 'bg-blue-600 text-white rounded-tr-none shadow-lg shadow-blue-600/20' 
                  : darkMode ? 'bg-slate-800 text-slate-100 rounded-tl-none border border-slate-700' : 'bg-white text-slate-800 rounded-tl-none border border-slate-100 shadow-sm'}`}>
                {m.text}
              </div>
            </div>
          ))}
        </div>

        <form onSubmit={handleChat} className={`p-6 border-t ${darkMode ? 'border-slate-800 bg-slate-900' : 'border-slate-100 bg-white'}`}>
          <div className={`flex items-center gap-2 p-1.5 rounded-2xl border transition-all focus-within:ring-4
            ${darkMode ? 'bg-slate-800 border-slate-700 ring-blue-500/10' : 'bg-slate-100 border-slate-200 ring-blue-600/10'}`}>
            <input 
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="Message Aura..." 
              className="flex-1 bg-transparent px-3 py-2 text-sm outline-none font-medium placeholder:text-slate-500" 
            />
            <button type="submit" disabled={!chatInput.trim()} className={`p-3 rounded-xl transition-all ${chatInput.trim() ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30' : 'bg-slate-300 text-slate-500 opacity-50'}`}>
              <Send size={18} fill={chatInput.trim() ? "currentColor" : "none"} />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function NavItem({ icon: Icon, label, active, onClick }) {
  return (
    <button onClick={onClick} className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all ${active ? 'bg-blue-600 text-white shadow-xl shadow-blue-600/20' : 'text-slate-500 hover:text-white hover:bg-white/5'}`}>
      <Icon size={20}/><span className="font-bold text-sm tracking-wide">{label}</span>
    </button>
  );
}