import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

function WelcomeHeader() {
  return (
    <div className="flex flex-col items-center justify-center space-y-6 pt-10">
      <motion.div 
        className="relative"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', bounce: 0.5, duration: 1 }}
      >
        <div className="w-48 h-48 rounded-full border-8 border-white shadow-2xl overflow-hidden relative z-10 glass">
          {/* Shreenu's Photo */}
          <div className="w-full h-full bg-fairyPink-200">
            <img 
              src="https://res.cloudinary.com/dofjsnprs/image/upload/v1781441050/WhatsApp_Image_2026-06-14_at_6.12.21_PM_sndbwk.jpg" 
              alt="Shreenu"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        
        {/* Decorative elements around the photo */}
        <motion.div 
          className="absolute -top-4 -right-4 text-fairyYellow-400 z-20"
          animate={{ rotate: [0, 15, -15, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <Sparkles size={48} fill="currentColor" />
        </motion.div>
      </motion.div>

      <motion.h1 
        className="text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-fairyPink-500 to-fairyBlue-500"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        Shreenu Pradeep Dabhade
      </motion.h1>
      <motion.p
        className="text-xl text-slate-600 font-medium"
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        Welcome to my magical world! ✨
      </motion.p>
    </div>
  );
}

export default WelcomeHeader;
