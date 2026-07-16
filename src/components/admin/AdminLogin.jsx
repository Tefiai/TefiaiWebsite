import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock } from 'lucide-react';

const ADMIN_PASSWORD = 'agenttefi2026';

export default function AdminLogin({ onAuth }) {
  const [pw, setPw] = useState('');
  const [error, setError] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    if (pw === ADMIN_PASSWORD) {
      onAuth(true);
    } else {
      setError(true);
      setTimeout(() => setError(false), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-[#0C0A07] flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-sm"
      >
        {/* Logo */}
        <div className="flex items-center gap-2.5 mb-12">
          <div className="w-7 h-7 rounded-full border border-[#C4A882]/30 flex items-center justify-center">
            <div className="w-2 h-2 rounded-full bg-[#C4A882]" />
          </div>
          <span className="font-serif text-xl text-white">Agent<span className="text-[#C4A882]">Tefi</span></span>
          <span className="text-white/20 text-xs ml-1">/ Admin</span>
        </div>

        <p className="text-white/40 text-xs tracking-[0.3em] uppercase mb-2">Secure Access</p>
        <h1 className="font-serif text-2xl text-white mb-8">Control Center</h1>

        <form onSubmit={handleLogin} className="flex flex-col gap-3">
          <div className="relative">
            <Lock size={13} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#C4A882]/50" />
            <input
              type="password"
              value={pw}
              onChange={e => setPw(e.target.value)}
              placeholder="Enter admin password"
              autoFocus
              style={{ backgroundColor: '#1B1712', color: '#ffffff', caretColor: '#C4A882' }}
              className={`w-full pl-11 pr-5 py-4 border text-sm placeholder:text-white/40 focus:outline-none transition-all duration-300 rounded-sm min-h-[52px] ${
                error ? 'border-red-400/50' : 'border-white/20 focus:border-[#C4A882]/70'
              }`}
            />
          </div>
          {error && (
            <motion.p
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-red-400/80 text-xs"
            >
              Incorrect password
            </motion.p>
          )}
          <button
            type="submit"
            className="w-full py-4 text-[10px] tracking-[0.3em] uppercase font-semibold text-white rounded-sm min-h-[52px] mt-1 transition-all duration-200 hover:opacity-90"
            style={{ background: 'linear-gradient(135deg, #B8934A 0%, #7A5030 100%)' }}
          >
            Enter Dashboard
          </button>
        </form>

        <div className="mt-8 flex items-center gap-3">
          <div className="flex-1 h-px bg-white/6" />
          <span className="text-white/15 text-[9px] tracking-[0.3em] uppercase">AgentTefi 2026</span>
          <div className="flex-1 h-px bg-white/6" />
        </div>
      </motion.div>
    </div>
  );
}