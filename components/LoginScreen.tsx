
import React, { useState } from 'react';
import { Pizza, Lock, User } from 'lucide-react';

interface LoginScreenProps {
  onLogin: () => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      onLogin();
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-md bg-slate-900 rounded-2xl border border-slate-800 shadow-2xl p-8 space-y-8">
        <div className="text-center space-y-2">
          <div className="mx-auto w-20 h-20 bg-amber-500 rounded-2xl flex items-center justify-center mb-6 shadow-xl shadow-amber-900/20 rotate-12">
            <Pizza size={48} className="text-slate-900 -rotate-12" />
          </div>
          <h1 className="text-3xl font-black text-white uppercase tracking-tighter">Restaurant POS System</h1>
          <p className="text-slate-400 font-medium">POS Terminal V2.0</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase flex items-center gap-2">
              <User size={14} /> Employee ID
            </label>
            <input 
              required
              type="text" 
              defaultValue="admin"
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-amber-500 transition-all font-bold"
              placeholder="e.g. EMP001"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase flex items-center gap-2">
              <Lock size={14} /> Password
            </label>
            <input 
              required
              type="password" 
              defaultValue="password"
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-amber-500 transition-all"
              placeholder="••••••••"
            />
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="w-full py-5 bg-amber-500 hover:bg-amber-400 text-slate-900 font-black text-lg rounded-xl transition-all uppercase tracking-widest shadow-lg shadow-amber-900/10 flex items-center justify-center gap-3 active:scale-95"
          >
            {loading ? (
              <div className="w-6 h-6 border-4 border-slate-900 border-t-transparent rounded-full animate-spin" />
            ) : (
              'Access POS'
            )}
          </button>
        </form>

        <div className="text-center pt-4">
          <a href="#" className="text-xs font-bold text-slate-600 uppercase hover:text-slate-400 transition-colors">
            Forgot Credentials?
          </a>
        </div>
      </div>
      
      <p className="mt-12 text-slate-600 text-[10px] uppercase tracking-[0.2em] font-bold">
        Authorized Access Only • Restaurant POS System
      </p>
    </div>
  );
};

export default LoginScreen;
