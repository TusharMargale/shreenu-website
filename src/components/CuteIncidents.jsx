import React, { useEffect, useState, useRef } from 'react';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { db } from '../firebase';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

function CuteIncidents() {
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAll, setShowAll] = useState(false);
  const [selectedIncident, setSelectedIncident] = useState(null);
  const [isScrolling, setIsScrolling] = useState(false);
  const scrollTimeout = useRef(null);

  const handleScroll = () => {
    setIsScrolling(true);
    if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
    scrollTimeout.current = setTimeout(() => {
      setIsScrolling(false);
    }, 150);
  };

  // Helper to use Cloudinary's AI face detection for smart cropping
  const getFaceCroppedUrl = (url) => {
    if (!url || !url.includes('cloudinary.com')) return url;
    // Insert face crop parameters if not already present
    if (url.includes('/upload/c_')) return url;
    return url.replace('/upload/', '/upload/c_fill,g_face,w_600,h_400/');
  };

  useEffect(() => {
    const fetchIncidents = async () => {
      try {
        const q = query(collection(db, 'incidents'), orderBy('date', 'desc'));
        const querySnapshot = await getDocs(q);
        const data = [];
        querySnapshot.forEach((doc) => {
          data.push({ id: doc.id, ...doc.data() });
        });
        setIncidents(data);
      } catch (error) {
        console.error("Error fetching incidents: ", error);
      } finally {
        setLoading(false);
      }
    };

    fetchIncidents();
  }, []);

  if (loading) {
    return <div className="text-center py-10 text-fairyBlue-500 font-bold animate-pulse">Loading magical memories... ✨</div>;
  }

  if (incidents.length === 0) {
    return (
      <div className="text-center py-10 glass rounded-3xl max-w-lg mx-auto border-dashed border-2 border-fairyBlue-300">
        <p className="text-slate-500 font-medium">No cute incidents uploaded yet! Tell Mummy/Papa to add some. 💖</p>
      </div>
    );
  }

  // Determine which incidents to show in the main timeline
  let timelineIncidents = incidents.filter(i => i.isFavorite).slice(0, 5);
  // Fallback if no favorites are selected yet
  if (timelineIncidents.length === 0) {
    timelineIncidents = incidents.slice(0, 5);
  }

  return (
    <div className="max-w-4xl mx-auto px-4">
      <div className="relative max-w-3xl mx-auto">
        {/* Snake line */}
        <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-2 bg-gradient-to-b from-fairyBlue-300 via-fairyPink-300 to-fairyYellow-300 rounded-full transform md:-translate-x-1/2 -z-10 shadow-[0_0_15px_rgba(249,168,212,0.5)]"></div>

        <div className="space-y-12">
          {timelineIncidents.map((incident, index) => {
            const isEven = index % 2 === 0;
            return (
              <motion.div 
                key={incident.id}
                className={`relative flex items-center ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ type: "spring", stiffness: 100 }}
              >
                {/* Dot on the timeline */}
                <div className="absolute left-8 md:left-1/2 w-6 h-6 bg-white border-4 border-fairyPink-500 rounded-full transform -translate-x-1/2 md:translate-x-[-50%] shadow-md z-10"></div>
                
                {/* Content Card */}
                <div className="ml-16 md:ml-0 w-full md:w-5/12">
                  <div 
                    onClick={() => setSelectedIncident(incident)}
                    className="glass p-5 rounded-3xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border border-white/60 dark:border-slate-700/60 bg-white/50 dark:bg-slate-800/50 relative overflow-hidden group cursor-pointer"
                  >
                    <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-fairyPink-400 to-fairyYellow-400"></div>
                    
                    {incident.imageUrl && (
                      <div className="h-48 w-full rounded-2xl overflow-hidden mb-4 shadow-sm border-2 border-transparent dark:border-slate-700">
                        <img 
                          src={getFaceCroppedUrl(incident.imageUrl)} 
                          alt={incident.title} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                        />
                      </div>
                    )}
                    
                    <h3 className="text-xl font-bold text-fairyPink-600 dark:text-fairyPink-400 mb-1">{incident.title}</h3>
                    <span className="text-xs font-semibold text-fairyBlue-500 dark:text-fairyBlue-300 bg-fairyBlue-100 dark:bg-fairyBlue-900/50 px-2 py-1 rounded-full mb-3 inline-block border border-fairyBlue-200 dark:border-fairyBlue-700/50">
                      {new Date(incident.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </span>
                    <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">{incident.description}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* View All Button */}
      {incidents.length > timelineIncidents.length && (
        <div className="mt-16 text-center">
          <button 
            onClick={() => setShowAll(!showAll)}
            className="px-8 py-3 bg-white/70 dark:bg-slate-800/70 backdrop-blur-md text-fairyBlue-600 dark:text-fairyBlue-300 font-bold rounded-full shadow-lg border border-fairyBlue-200 dark:border-fairyBlue-700/50 hover:bg-fairyBlue-50 dark:hover:bg-slate-700/70 hover:scale-105 transition-all duration-300"
          >
            {showAll ? "Hide Magic 🪄" : "View All Magic 🪄"}
          </button>
        </div>
      )}

      {/* Horizontally Scrollable Grid for All Incidents */}
      {showAll && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="mt-10 w-screen relative left-1/2 -translate-x-1/2 overflow-hidden"
        >
          {/* Static Train Tracks Background */}
          <div className="absolute bottom-16 left-0 right-0 h-4 z-0 border-y-2 border-slate-500/80 dark:border-slate-400/80" 
               style={{ 
                 backgroundImage: 'repeating-linear-gradient(90deg, transparent, transparent 30px, #8B4513 30px, #8B4513 45px)',
                 opacity: 0.7
               }}>
          </div>

          <div 
            className="flex overflow-x-auto gap-4 pb-16 pt-8 px-4 sm:px-10 lg:px-[calc(50vw-448px)] no-scrollbar snap-x snap-mandatory relative z-10 items-end"
            onScroll={handleScroll}
          >
            
            {/* Start Engine (Right facing) */}
            <div className="flex-shrink-0 snap-center relative z-10 pb-[10px] mr-2 flex items-end">
              <img 
                src="/engine.png" 
                alt="Train Engine" 
                className="w-80 md:w-96 lg:w-[32rem] h-auto drop-shadow-2xl z-10 scale-x-[-1] object-contain"
                onError={(e) => {
                  e.target.onerror = null; 
                  e.target.src = "https://cdn-icons-png.flaticon.com/512/8207/8207908.png"; // Fallback engine
                }}
              />
              {/* Connector to first car */}
              <div className="absolute right-[-24px] bottom-[40px] w-[40px] h-3 bg-slate-700 dark:bg-slate-500 rounded-full z-0 border-2 border-slate-800"></div>
            </div>

            {incidents.map((incident, index) => (
              <div 
                key={incident.id}
                onClick={() => setSelectedIncident(incident)}
                className="flex-shrink-0 w-72 md:w-80 snap-center flex flex-col relative pb-8 cursor-pointer group z-10"
              >
                {/* Connector to next car */}
                <div className="absolute right-[-24px] bottom-[40px] w-[32px] h-3 bg-slate-700 dark:bg-slate-500 rounded-full z-0 border-2 border-slate-800"></div>
                
                {/* Car Body (Card) */}
                <div className="glass p-5 rounded-3xl shadow-lg border-b-[16px] border-fairyBlue-500 dark:border-fairyBlue-600 bg-white/95 dark:bg-slate-800/95 relative z-10 h-full flex flex-col transition-transform duration-300 group-hover:-translate-y-2">
                  {/* Roof */}
                  <div className="absolute top-[-12px] left-8 right-8 h-4 bg-fairyPink-400 dark:bg-fairyPink-600 rounded-t-xl border-x-4 border-t-4 border-fairyPink-500 dark:border-fairyPink-700"></div>
                  
                  {incident.imageUrl && (
                    <div className="h-40 w-full rounded-2xl overflow-hidden mb-4 shrink-0 border-4 border-white/80 dark:border-slate-700 shadow-inner">
                      <img 
                        src={getFaceCroppedUrl(incident.imageUrl)} 
                        alt={incident.title} 
                        className="w-full h-full object-cover" 
                      />
                    </div>
                  )}
                  <h3 className="text-lg font-bold text-fairyPink-600 dark:text-fairyPink-400 mb-1 line-clamp-2">{incident.title}</h3>
                  <span className="text-xs font-bold text-fairyBlue-500 dark:text-fairyBlue-300 mb-3 block bg-fairyBlue-50 dark:bg-fairyBlue-900/40 w-max px-2 py-1 rounded-md">
                    {new Date(incident.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </span>
                  <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed line-clamp-4 flex-grow font-medium">{incident.description}</p>
                </div>

                {/* Wheels */}
                <div className={`absolute bottom-0 left-8 w-14 h-14 rounded-full bg-slate-800 border-[6px] border-slate-400 z-20 shadow-xl flex items-center justify-center transition-all duration-75 ${isScrolling ? 'animate-[spin_0.8s_linear_infinite]' : 'group-hover:animate-[spin_1.5s_linear_infinite]'}`}>
                  <div className="w-full h-1.5 bg-slate-400 absolute"></div>
                  <div className="w-1.5 h-full bg-slate-400 absolute"></div>
                  <div className="w-4 h-4 bg-fairyYellow-400 rounded-full z-10 border-4 border-slate-800"></div>
                </div>
                <div className={`absolute bottom-0 right-8 w-14 h-14 rounded-full bg-slate-800 border-[6px] border-slate-400 z-20 shadow-xl flex items-center justify-center transition-all duration-75 ${isScrolling ? 'animate-[spin_0.8s_linear_infinite]' : 'group-hover:animate-[spin_1.5s_linear_infinite]'}`}>
                  <div className="w-full h-1.5 bg-slate-400 absolute"></div>
                  <div className="w-1.5 h-full bg-slate-400 absolute"></div>
                  <div className="w-4 h-4 bg-fairyYellow-400 rounded-full z-10 border-4 border-slate-800"></div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Popup Modal */}
      <AnimatePresence>
        {selectedIncident && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIncident(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="glass relative w-full max-w-2xl bg-white/90 dark:bg-slate-800/90 rounded-3xl overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto custom-scrollbar border border-white/50 dark:border-slate-600/50"
            >
              <button 
                onClick={() => setSelectedIncident(null)}
                className="absolute top-4 right-4 z-10 p-2 bg-black/30 hover:bg-black/50 text-white rounded-full backdrop-blur-md transition-colors"
              >
                <X size={20} />
              </button>
              
              {selectedIncident.imageUrl && (
                <div className="w-full bg-slate-100 dark:bg-slate-900 flex justify-center items-center">
                  <img 
                    src={selectedIncident.imageUrl} 
                    alt={selectedIncident.title} 
                    className="max-w-full h-auto max-h-[50vh] object-contain" 
                  />
                </div>
              )}
              
              <div className="p-6 md:p-8">
                <h3 className="text-2xl md:text-3xl font-bold text-fairyPink-600 dark:text-fairyPink-400 mb-2">
                  {selectedIncident.title}
                </h3>
                <span className="text-sm font-semibold text-fairyBlue-500 dark:text-fairyBlue-300 bg-fairyBlue-100 dark:bg-fairyBlue-900/50 px-3 py-1 rounded-full mb-4 inline-block border border-fairyBlue-200 dark:border-fairyBlue-700/50">
                  {new Date(selectedIncident.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                </span>
                <p className="text-slate-700 dark:text-slate-300 text-base md:text-lg leading-relaxed mt-2 whitespace-pre-wrap">
                  {selectedIncident.description}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default CuteIncidents;
