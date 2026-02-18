import React, { useState } from 'react';
import { ShieldCheck, User, Lock, ArrowRight } from 'lucide-react';

export default function LoginForm({ onLogin }) {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");

  return (
    <div className="flex min-h-screen w-full bg-white">
      {/* Brand Side */}
      <div className="hidden lg:flex w-1/2 bg-slate-900 p-12 flex-col justify-between text-white relative">
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-8">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <ShieldCheck size={24} />
            </div>
            <span className="text-2xl font-bold italic">CoreOS</span>
          </div>
          <h1 className="text-5xl font-bold leading-tight">AI-Driven <br/>CRM Intelligence.</h1>
          <p className="mt-6 text-slate-400 text-lg">Harness the power of AI Asistant to analyze your pipeline in real-time.</p>
        </div>
        <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl"></div>
      </div>

      {/* Form Side */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-slate-50">
        <div className="w-full max-w-md bg-white p-10 rounded-3xl shadow-xl border border-slate-100">
          <h2 className="text-3xl font-black text-slate-900 mb-2">Sign In</h2>
          <p className="text-slate-500 mb-8 font-medium">Enter admin / 1234 to access</p>

          <form onSubmit={(e) => { e.preventDefault(); onLogin(user); }} className="space-y-6">
            <div className="relative">
              <User className="absolute left-4 top-4 text-slate-400" size={18} />
              <input type="text" placeholder="Username" className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 ring-blue-500" onChange={(e) => setUser(e.target.value)} />
            </div>
            <div className="relative">
              <Lock className="absolute left-4 top-4 text-slate-400" size={18} />
              <input type="password" placeholder="Password" className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 ring-blue-500" onChange={(e) => setPass(e.target.value)} />
            </div>
            <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all active:scale-[0.98]">
              Login <ArrowRight size={18} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}