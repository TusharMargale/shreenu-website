import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

function FamilyTree() {
  const [selectedMember, setSelectedMember] = useState(null);

  const familyMembers = [
    { 
      name: 'Papa (Pradeep)', 
      image: '/papa.png',
      objectPosition: 'object-[center_20%]',
      emoji: '👨🏻', 
      color: 'bg-fairyBlue-200 dark:bg-fairyBlue-800', 
      text: 'text-fairyBlue-600 dark:text-fairyBlue-300', 
      delay: 0.2, 
      message: "Papa's little princess! Loves Shreenu to the moon and back. 🌙✨" 
    },
    { 
      name: 'Mummy (Swati)', 
      image: '/mummy.png',
      objectPosition: 'object-[center_22%]',
      emoji: '👩🏻', 
      color: 'bg-fairyPink-200 dark:bg-fairyPink-800', 
      text: 'text-fairyPink-600 dark:text-fairyPink-300', 
      delay: 0.4, 
      message: "Mummy's heartbeat! The most beautiful magic in her life. 💖🦋" 
    },
    { 
      name: 'Brother (Dnyanash)', 
      image: '/brother.jpeg',
      objectPosition: 'object-[center_20%]',
      emoji: '👦🏻', 
      color: 'bg-fairyYellow-200 dark:bg-fairyYellow-800', 
      text: 'text-fairyYellow-600 dark:text-fairyYellow-300', 
      delay: 0.6, 
      message: "Best friends forever! Partners in crime and all things fun. 🎮🌟" 
    }
  ];

  return (
    <div className="relative py-10 flex flex-col items-center">
      {/* Central Connector Lines (SVG) */}
      <svg className="absolute top-20 w-full h-full -z-10 text-fairyPink-300 opacity-50" viewBox="0 0 400 300" preserveAspectRatio="none">
        <path d="M 200 40 C 200 150, 80 150, 80 220" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeDasharray="10, 15" />
        <path d="M 200 40 C 200 150, 200 150, 200 220" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeDasharray="10, 15" />
        <path d="M 200 40 C 200 150, 320 150, 320 220" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeDasharray="10, 15" />
      </svg>

      {/* Shreenu (Root) */}
      <motion.div 
        className="flex flex-col items-center z-10 mb-16"
        initial={{ y: -20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
      >
        <div className="w-24 h-24 rounded-full border-4 border-white dark:border-slate-700 shadow-lg bg-pink-100 dark:bg-slate-800 flex items-center justify-center animate-bounce-slow overflow-hidden glass">
          <img 
            src="https://res.cloudinary.com/dofjsnprs/image/upload/v1781441050/WhatsApp_Image_2026-06-14_at_6.12.21_PM_sndbwk.jpg" 
            alt="Shreenu" 
            className="w-full h-full object-cover" 
          />
        </div>
        <span className="mt-3 font-bold text-lg text-fairyPink-500 bg-white/80 dark:bg-slate-800/80 px-4 py-1 rounded-full shadow-sm backdrop-blur-sm text-slate-800 dark:text-slate-100">Me!</span>
      </motion.div>

      {/* Parents & Brother */}
      <div className="w-full max-w-3xl flex justify-between px-4 sm:px-10 z-10">
        {familyMembers.map((member, index) => (
          <motion.div 
            key={index} 
            className="flex flex-col items-center"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: member.delay, type: 'spring' }}
            onClick={() => setSelectedMember(member)}
          >
            <div className={`w-20 h-20 sm:w-28 sm:h-28 rounded-full border-4 border-white dark:border-slate-700 shadow-lg flex items-center justify-center text-4xl sm:text-5xl ${member.color} glass hover:scale-110 transition-transform cursor-pointer relative overflow-hidden`}>
              {member.image ? (
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className={`w-full h-full object-cover ${member.objectPosition}`} 
                />
              ) : (
                member.emoji
              )}
            </div>
            <span className={`mt-3 font-bold text-sm sm:text-base ${member.text} bg-white/80 dark:bg-slate-800/80 px-3 py-1 rounded-full shadow-sm backdrop-blur-sm text-center`}>
              {member.name}
            </span>
          </motion.div>
        ))}
      </div>

      {/* Interactive Modal */}
      <AnimatePresence>
        {selectedMember && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedMember(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="glass relative w-full max-w-sm bg-white/90 dark:bg-slate-800/90 rounded-3xl overflow-hidden shadow-2xl p-8 text-center border border-white/50 dark:border-slate-600/50"
            >
              <button 
                onClick={() => setSelectedMember(null)}
                className="absolute top-4 right-4 z-10 p-2 text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white transition-colors"
              >
                <X size={20} />
              </button>
              
              <div className={`w-32 h-32 mx-auto rounded-full border-4 border-white dark:border-slate-700 shadow-lg flex items-center justify-center text-6xl ${selectedMember.color} mb-6 overflow-hidden`}>
                {selectedMember.image ? (
                  <img 
                    src={selectedMember.image} 
                    alt={selectedMember.name} 
                    className={`w-full h-full object-cover ${selectedMember.objectPosition}`} 
                  />
                ) : (
                  selectedMember.emoji
                )}
              </div>
              
              <h3 className={`text-2xl font-bold mb-3 ${selectedMember.text}`}>
                {selectedMember.name}
              </h3>
              
              <p className="text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
                {selectedMember.message}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default FamilyTree;
