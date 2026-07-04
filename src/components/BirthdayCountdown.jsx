import React, { useState, useEffect } from 'react';
import { differenceInDays } from 'date-fns';
import { motion } from 'framer-motion';

function BirthdayCountdown({ dob }) {
  const [daysLeft, setDaysLeft] = useState(null);

  useEffect(() => {
    const calculateDaysLeft = () => {
      const birthDate = new Date(dob);
      const today = new Date();
      
      // Get the birthday for the current year
      let nextBirthday = new Date(today.getFullYear(), birthDate.getMonth(), birthDate.getDate());
      
      // If birthday has passed this year, get the birthday for next year
      if (today > nextBirthday) {
        nextBirthday = new Date(today.getFullYear() + 1, birthDate.getMonth(), birthDate.getDate());
      }
      
      const days = differenceInDays(nextBirthday, today);
      setDaysLeft(days);
    };

    calculateDaysLeft();
    // Update once every hour is enough for days countdown
    const timer = setInterval(calculateDaysLeft, 1000 * 60 * 60);
    return () => clearInterval(timer);
  }, [dob]);

  if (daysLeft === null) return null;

  return (
    <motion.div 
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="mt-6 flex justify-center"
    >
      <div className="px-6 py-3 rounded-full bg-gradient-to-r from-fairyYellow-300 to-fairyPink-300 dark:from-fairyYellow-600 dark:to-fairyPink-600 shadow-lg border-2 border-white/80 dark:border-slate-700 font-bold text-slate-800 dark:text-white flex items-center gap-3">
        <span className="text-2xl">🎂</span>
        <span>
          {daysLeft === 0 
            ? "It's my Birthday today! 🎉" 
            : `${daysLeft} days until my next birthday! ✨`}
        </span>
        <span className="text-2xl">🥳</span>
      </div>
    </motion.div>
  );
}

export default BirthdayCountdown;
