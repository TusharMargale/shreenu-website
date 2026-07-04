import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, Sparkles } from 'lucide-react';

function AdminLogin({ onLogin }) {
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (pin === '2019') {
      onLogin();
    } else {
      setError(true);
      setTimeout(() => setError(false), 2000);
      setPin('');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-gradient-to-br from-fairyPink-100 to-fairyBlue-100 dark:from-slate-900 dark:to-slate-800 transition-colors duration-500">
      <motion.div 
        className="glass p-8 rounded-[2rem] w-full max-w-sm shadow-2xl relative overflow-hidden bg-white/60 dark:bg-slate-800/60"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-fairyPink-400 to-fairyBlue-400"></div>
        
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 bg-fairyPink-200 rounded-full flex items-center justify-center relative shadow-inner">
            <Lock className="text-fairyPink-600" size={32} />
            <motion.div 
              className="absolute -top-2 -right-2 text-fairyYellow-400"
              animate={{ rotate: 360 }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            >
              <Sparkles size={20} fill="currentColor" />
            </motion.div>
          </div>
        </div>

        <h2 className="text-2xl font-bold text-center text-slate-700 dark:text-slate-200 mb-6">Enter Magic PIN</h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <input 
              type="password" 
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              className={`w-full text-center text-3xl tracking-widest font-bold py-4 rounded-2xl bg-white/50 dark:bg-slate-700/50 border-2 outline-none focus:bg-white dark:focus:bg-slate-700 transition-colors ${error ? 'border-red-400 text-red-500 animate-wiggle' : 'border-fairyPink-200 dark:border-slate-600 focus:border-fairyPink-400 dark:focus:border-fairyPink-500 text-slate-700 dark:text-slate-100'}`}
              placeholder="****"
              maxLength={4}
            />
          </div>
          
          <button 
            type="submit"
            className="w-full bg-gradient-to-r from-fairyPink-400 to-fairyBlue-400 text-white font-bold text-lg py-3 rounded-xl hover:shadow-lg hover:opacity-90 transition-all active:scale-95 flex items-center justify-center gap-2"
          >
            Unlock Magic <Sparkles size={18} />
          </button>
        </form>
      </motion.div>
    </div>
  );
}

export default AdminLogin;
