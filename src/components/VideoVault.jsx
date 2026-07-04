import React, { useEffect, useState } from 'react';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { db } from '../firebase';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, X } from 'lucide-react';

function VideoVault() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedVideo, setSelectedVideo] = useState(null);

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const q = query(collection(db, 'video_vault'), orderBy('date', 'desc'));
        const querySnapshot = await getDocs(q);
        const data = [];
        querySnapshot.forEach((doc) => {
          data.push({ id: doc.id, ...doc.data() });
        });
        setVideos(data);
      } catch (error) {
        console.error("Error fetching videos: ", error);
      } finally {
        setLoading(false);
      }
    };
    fetchVideos();
  }, []);

  if (loading) {
    return <div className="text-center py-10 text-fairyBlue-500 font-bold animate-pulse">Loading mini videos... 🎬</div>;
  }

  if (videos.length === 0) {
    return (
      <div className="text-center py-10 glass rounded-3xl max-w-lg mx-auto border-dashed border-2 border-fairyBlue-300">
        <p className="text-slate-500 font-medium">No videos yet. Add some mini memories! 🎬</p>
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="flex overflow-x-auto gap-6 pb-12 pt-4 px-4 sm:px-10 lg:px-[calc(50vw-448px)] custom-scrollbar snap-x snap-mandatory">
        {videos.map((video, index) => (
          <motion.div 
            key={video.id}
            onClick={() => setSelectedVideo(video)}
            className="flex-shrink-0 w-64 md:w-80 snap-center glass rounded-3xl p-3 border-4 border-white/60 dark:border-slate-700/60 bg-white/50 dark:bg-slate-800/50 hover:-translate-y-2 transition-transform duration-300 shadow-xl relative group cursor-pointer"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
          >
            <div className="w-full h-80 md:h-96 rounded-2xl overflow-hidden relative bg-black">
              <video 
                src={video.imageUrl} 
                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                muted
                playsInline
                preload="metadata"
                onMouseOver={(e) => e.target.play()}
                onMouseOut={(e) => { e.target.pause(); e.target.currentTime = 0; }}
              />
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-16 h-16 bg-white/30 backdrop-blur-md rounded-full flex items-center justify-center text-white group-hover:scale-110 transition-transform shadow-lg border border-white/20">
                  <Play size={24} fill="currentColor" className="ml-1" />
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/90 via-black/50 to-transparent">
                <h3 className="text-white font-bold text-lg truncate drop-shadow-md">{video.title}</h3>
                <p className="text-white/80 text-xs mt-1 drop-shadow-sm">
                  {new Date(video.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Video Modal */}
      <AnimatePresence>
        {selectedVideo && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md"
            onClick={() => setSelectedVideo(null)}
          >
            <motion.div 
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl max-h-[90vh] flex flex-col items-center"
            >
              <button 
                onClick={() => setSelectedVideo(null)}
                className="absolute -top-14 right-0 md:-right-10 z-10 p-2 bg-white/10 hover:bg-white/20 text-white rounded-full backdrop-blur-md transition-colors border border-white/20"
              >
                <X size={24} />
              </button>
              
              <div className="w-full rounded-2xl overflow-hidden shadow-2xl bg-black flex items-center justify-center">
                <video 
                  src={selectedVideo.imageUrl} 
                  className="max-w-full max-h-[80vh]"
                  controls
                  autoPlay
                  playsInline
                />
              </div>
              
              <h3 className="text-white font-bold text-xl md:text-2xl mt-4 drop-shadow-md text-center">
                {selectedVideo.title}
              </h3>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default VideoVault;
