import React, { useEffect, useState } from 'react';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { db } from '../firebase';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, X } from 'lucide-react';

function AchievementsBoard() {
  const [achievements, setAchievements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAll, setShowAll] = useState(false);
  const [selectedAchievement, setSelectedAchievement] = useState(null);

  useEffect(() => {
    const fetchAchievements = async () => {
      try {
        const q = query(collection(db, 'achievements'), orderBy('date', 'desc'));
        const querySnapshot = await getDocs(q);
        const data = [];
        querySnapshot.forEach((doc) => {
          data.push({ id: doc.id, ...doc.data() });
        });
        setAchievements(data);
      } catch (error) {
        console.error("Error fetching achievements: ", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAchievements();
  }, []);

  if (loading) {
    return <div className="text-center py-10 text-fairyYellow-500 font-bold animate-pulse">Gathering stars... ⭐</div>;
  }

  if (achievements.length === 0) {
    return (
      <div className="text-center py-10 glass rounded-3xl max-w-lg mx-auto border-dashed border-2 border-fairyYellow-300">
        <p className="text-slate-500 font-medium">No stars yet, but many are coming! 🌟</p>
      </div>
    );
  }

  const topAchievements = achievements.slice(0, 3);

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-4 max-w-5xl mx-auto">
        {topAchievements.map((achievement, index) => (
          <motion.div 
            key={achievement.id}
            onClick={() => setSelectedAchievement(achievement)}
            className="glass rounded-3xl p-4 border border-white/60 dark:border-slate-700/60 bg-white/40 dark:bg-slate-800/40 hover:bg-white/60 dark:hover:bg-slate-800/60 transition-colors shadow-lg relative group overflow-hidden cursor-pointer"
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, type: "spring", bounce: 0.4 }}
          >
            {/* Decorative Stars */}
            <div className="absolute -top-3 -right-3 text-fairyYellow-400 group-hover:animate-spin">
              <Star size={40} fill="currentColor" />
            </div>
            <div className="absolute top-2 left-2 text-fairyYellow-300 opacity-50 group-hover:animate-pulse">
              <Star size={20} fill="currentColor" />
            </div>

            {achievement.imageUrl && (
              <div className="w-full aspect-square rounded-2xl overflow-hidden mb-4 border-4 border-white dark:border-slate-700 shadow-sm">
                <img src={achievement.imageUrl} alt={achievement.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              </div>
            )}
            <h3 className="text-lg font-bold text-center text-slate-700 dark:text-slate-200 px-2 leading-tight">
              {achievement.title}
            </h3>
            <div className="text-center mt-2">
              <span className="text-xs font-semibold text-fairyYellow-600 dark:text-fairyYellow-300 bg-fairyYellow-100 dark:bg-fairyYellow-900/50 px-3 py-1 rounded-full border border-fairyYellow-200 dark:border-fairyYellow-700/50">
                {new Date(achievement.date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* View All Button */}
      {achievements.length > 3 && (
        <div className="mt-12 text-center">
          <button 
            onClick={() => setShowAll(!showAll)}
            className="px-8 py-3 bg-white/70 dark:bg-slate-800/70 backdrop-blur-md text-fairyYellow-600 dark:text-fairyYellow-400 font-bold rounded-full shadow-lg border border-fairyYellow-200 dark:border-fairyYellow-700/50 hover:bg-fairyYellow-50 dark:hover:bg-slate-700/70 hover:scale-105 transition-all duration-300"
          >
            {showAll ? "Hide Stars ⭐" : "View All Stars ⭐"}
          </button>
        </div>
      )}

      {/* Horizontally Scrollable Grid for All Achievements */}
      {showAll && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="mt-10 w-screen relative left-1/2 -translate-x-1/2 overflow-hidden"
        >
          <div className="flex overflow-x-auto gap-6 pb-12 pt-4 px-4 sm:px-10 lg:px-[calc(50vw-448px)] custom-scrollbar snap-x snap-mandatory">
            {achievements.map((achievement) => (
              <div 
                key={achievement.id}
                onClick={() => setSelectedAchievement(achievement)}
                className="flex-shrink-0 w-64 md:w-80 snap-center glass rounded-3xl p-4 border border-white/60 dark:border-slate-700/60 bg-white/50 dark:bg-slate-800/50 hover:-translate-y-1 transition-transform duration-300 shadow-md relative group overflow-hidden cursor-pointer"
              >
                <div className="absolute -top-3 -right-3 text-fairyYellow-400 group-hover:animate-spin">
                  <Star size={40} fill="currentColor" />
                </div>
                {achievement.imageUrl && (
                  <div className="w-full aspect-square rounded-2xl overflow-hidden mb-4 border-4 border-white/80 dark:border-slate-700 shadow-inner">
                    <img src={achievement.imageUrl} alt={achievement.title} className="w-full h-full object-cover" />
                  </div>
                )}
                <h3 className="text-lg font-bold text-center text-slate-700 dark:text-slate-200 px-2 leading-tight truncate">
                  {achievement.title}
                </h3>
                <div className="text-center mt-2">
                  <span className="text-xs font-semibold text-fairyYellow-600 dark:text-fairyYellow-300 bg-fairyYellow-100 dark:bg-fairyYellow-900/50 px-3 py-1 rounded-full">
                    {new Date(achievement.date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Popup Modal */}
      <AnimatePresence>
        {selectedAchievement && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedAchievement(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="glass relative w-full max-w-xl bg-white/90 dark:bg-slate-800/90 rounded-3xl overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto custom-scrollbar border border-white/50 dark:border-slate-600/50"
            >
              <button 
                onClick={() => setSelectedAchievement(null)}
                className="absolute top-4 right-4 z-10 p-2 bg-black/30 hover:bg-black/50 text-white rounded-full backdrop-blur-md transition-colors"
              >
                <X size={20} />
              </button>
              
              {selectedAchievement.imageUrl && (
                <div className="w-full bg-slate-100 dark:bg-slate-900 flex justify-center items-center p-4">
                  <img 
                    src={selectedAchievement.imageUrl} 
                    alt={selectedAchievement.title} 
                    className="max-w-full h-auto max-h-[60vh] object-contain rounded-xl shadow-lg border-4 border-white dark:border-slate-700" 
                  />
                </div>
              )}
              
              <div className="p-6 md:p-8 text-center">
                <div className="inline-flex items-center justify-center mb-3 text-fairyYellow-400 animate-pulse">
                  <Star size={30} fill="currentColor" />
                  <Star size={40} fill="currentColor" className="mx-2" />
                  <Star size={30} fill="currentColor" />
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-slate-800 dark:text-slate-100 mb-2">
                  {selectedAchievement.title}
                </h3>
                <span className="text-sm font-bold text-fairyYellow-600 dark:text-fairyYellow-300 bg-fairyYellow-100 dark:bg-fairyYellow-900/50 px-3 py-1 rounded-full mb-4 inline-block border border-fairyYellow-200 dark:border-fairyYellow-700/50">
                  {new Date(selectedAchievement.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default AchievementsBoard;
