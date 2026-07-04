import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { Moon, Sun, Settings } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';

function ThemeToggle() {
  const { isDarkMode, toggleTheme } = useTheme();
  const location = useLocation();

  const isAdminPage = location.pathname.startsWith('/admin');

  return (
    <div className="fixed top-6 right-6 z-50 flex gap-3">
      {!isAdminPage && (
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.1 }}
        >
          <Link
            to="/admin"
            className="flex p-3 rounded-full bg-white/70 dark:bg-slate-800/70 backdrop-blur-md shadow-lg border border-white/50 dark:border-slate-700/50 text-fairyBlue-500 dark:text-fairyBlue-300 hover:scale-110 transition-transform duration-300"
            aria-label="Admin Panel"
          >
            <Settings size={24} />
          </Link>
        </motion.div>
      )}

      <motion.button
        onClick={toggleTheme}
        className="p-3 rounded-full bg-white/70 dark:bg-slate-800/70 backdrop-blur-md shadow-lg border border-white/50 dark:border-slate-700/50 text-fairyPink-500 dark:text-fairyYellow-300 hover:scale-110 transition-transform duration-300"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        aria-label="Toggle Theme"
      >
        {isDarkMode ? <Sun size={24} /> : <Moon size={24} />}
      </motion.button>
    </div>
  );
}

export default ThemeToggle;
