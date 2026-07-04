import React, { useState, useEffect } from 'react';
import { differenceInYears, differenceInMonths, differenceInDays, differenceInHours, differenceInMinutes, differenceInSeconds } from 'date-fns';
import { motion } from 'framer-motion';

function LiveAgeCounter({ dob }) {
  const [ageInfo, setAgeInfo] = useState(null);

  useEffect(() => {
    const calculateAge = () => {
      const birthDate = new Date(dob);
      const now = new Date();

      const years = differenceInYears(now, birthDate);
      const dateAfterYears = new Date(birthDate.setFullYear(birthDate.getFullYear() + years));
      
      const months = differenceInMonths(now, dateAfterYears);
      const dateAfterMonths = new Date(dateAfterYears.setMonth(dateAfterYears.getMonth() + months));
      
      const days = differenceInDays(now, dateAfterMonths);
      const dateAfterDays = new Date(dateAfterMonths.setDate(dateAfterMonths.getDate() + days));
      
      const hours = differenceInHours(now, dateAfterDays);
      const dateAfterHours = new Date(dateAfterDays.setHours(dateAfterDays.getHours() + hours));
      
      const minutes = differenceInMinutes(now, dateAfterHours);
      const dateAfterMinutes = new Date(dateAfterHours.setMinutes(dateAfterHours.getMinutes() + minutes));
      
      const seconds = differenceInSeconds(now, dateAfterMinutes);

      setAgeInfo({ years, months, days, hours, minutes, seconds });
    };

    calculateAge();
    const timer = setInterval(calculateAge, 1000);
    return () => clearInterval(timer);
  }, [dob]);

  if (!ageInfo) return null;

  return (
    <div className="glass rounded-3xl p-6 md:p-8 max-w-3xl mx-auto shadow-xl border border-white/50 dark:border-slate-700/50 bg-white/40 dark:bg-slate-800/40 backdrop-blur-lg">
      <h3 className="text-2xl text-center text-fairyBlue-600 dark:text-fairyBlue-400 font-bold mb-6">I am exactly...</h3>
      <div className="grid grid-cols-3 md:grid-cols-6 gap-4 text-center">
        <AgeUnit value={ageInfo.years} label="Years" color="text-fairyPink-500" />
        <AgeUnit value={ageInfo.months} label="Months" color="text-fairyBlue-500" />
        <AgeUnit value={ageInfo.days} label="Days" color="text-fairyYellow-500" />
        <AgeUnit value={ageInfo.hours} label="Hours" color="text-purple-500" />
        <AgeUnit value={ageInfo.minutes} label="Minutes" color="text-green-500" />
        <AgeUnit value={ageInfo.seconds} label="Seconds" color="text-fairyPink-600" animate={true} />
      </div>
      <p className="text-center mt-6 text-slate-500 dark:text-slate-400 font-medium">old today! 🎉</p>
    </div>
  );
}

function AgeUnit({ value, label, color, animate }) {
  return (
    <div className="flex flex-col items-center justify-center p-2 rounded-2xl bg-white/50 dark:bg-slate-700/50 shadow-sm border border-white/60 dark:border-slate-600/60">
      <motion.span 
        key={value}
        initial={animate ? { y: -10, opacity: 0 } : false}
        animate={animate ? { y: 0, opacity: 1 } : false}
        className={`text-3xl md:text-4xl font-extrabold ${color}`}
      >
        {value}
      </motion.span>
      <span className="text-xs md:text-sm text-slate-600 dark:text-slate-300 font-semibold uppercase tracking-wider mt-1">{label}</span>
    </div>
  );
}

export default LiveAgeCounter;
