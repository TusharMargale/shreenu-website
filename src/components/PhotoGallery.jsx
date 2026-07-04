import React, { useEffect, useState } from 'react';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { db } from '../firebase';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

function PhotoGallery() {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAll, setShowAll] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  useEffect(() => {
    const fetchPhotos = async () => {
      try {
        const q = query(collection(db, 'gallery'), orderBy('date', 'desc'));
        const querySnapshot = await getDocs(q);
        const data = [];
        querySnapshot.forEach((doc) => {
          data.push({ id: doc.id, ...doc.data() });
        });
        setPhotos(data);
      } catch (error) {
        console.error("Error fetching gallery: ", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPhotos();
  }, []);

  if (loading) {
    return <div className="text-center py-10 text-fairyPink-500 font-bold animate-pulse">Loading magic photos... 📸</div>;
  }

  if (photos.length === 0) {
    // Injecting user's test image so they can see how it looks!
    const dummyPhotos = [
      {
        id: 'test_1',
        title: 'Tushar ki Test Photo ✨',
        date: new Date().toISOString(),
        imageUrl: 'https://res.cloudinary.com/dgmd4qgyc/image/upload/f_auto,q_auto/Tushar_Photo_2_p6hwz6'
      }
    ];
    
    return (
      <div className="columns-2 md:columns-3 gap-4 space-y-4 px-4 pb-10">
        {dummyPhotos.map((photo, index) => (
          <motion.div 
            key={photo.id}
            className="break-inside-avoid relative group rounded-2xl overflow-hidden shadow-md border-4 border-white dark:border-slate-700 glass"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05 }}
          >
            <img 
              src={photo.imageUrl} 
              alt={photo.title} 
              className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500" 
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
              <h4 className="text-white font-bold text-sm md:text-base drop-shadow-md truncate">{photo.title}</h4>
              <p className="text-white/80 text-xs mt-1">
                {new Date(photo.date).toLocaleDateString()}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    );
  }

  const topPhotos = photos.slice(0, 6);

  return (
    <div className="w-full">
      <div className="columns-2 md:columns-3 gap-4 space-y-4 px-4 pb-4 max-w-5xl mx-auto">
        {topPhotos.map((photo, index) => (
          <motion.div 
            key={photo.id}
            onClick={() => setSelectedPhoto(photo)}
            className="break-inside-avoid relative group rounded-2xl overflow-hidden shadow-md border-4 border-white dark:border-slate-700 glass cursor-pointer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05 }}
          >
            <img 
              src={photo.imageUrl} 
              alt={photo.title} 
              className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500" 
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
              <h4 className="text-white font-bold text-sm md:text-base drop-shadow-md truncate">{photo.title}</h4>
              <p className="text-white/80 text-xs mt-1">
                {new Date(photo.date).toLocaleDateString()}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* View All Button */}
      {photos.length > 6 && (
        <div className="mt-8 text-center">
          <button 
            onClick={() => setShowAll(!showAll)}
            className="px-8 py-3 bg-white/70 dark:bg-slate-800/70 backdrop-blur-md text-fairyPink-600 dark:text-fairyPink-400 font-bold rounded-full shadow-lg border border-fairyPink-200 dark:border-fairyPink-700/50 hover:bg-fairyPink-50 dark:hover:bg-slate-700/70 hover:scale-105 transition-all duration-300"
          >
            {showAll ? "Hide Photos 📸" : "View All Photos 📸"}
          </button>
        </div>
      )}

      {/* Horizontally Scrollable Grid for All Photos */}
      {showAll && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="mt-10 w-screen relative left-1/2 -translate-x-1/2 overflow-hidden"
        >
          <div className="flex overflow-x-auto gap-6 pb-12 pt-4 px-4 sm:px-10 lg:px-[calc(50vw-448px)] custom-scrollbar snap-x snap-mandatory">
            {photos.map((photo) => (
              <div 
                key={photo.id}
                onClick={() => setSelectedPhoto(photo)}
                className="flex-shrink-0 w-64 md:w-80 snap-center glass rounded-2xl overflow-hidden shadow-lg border-4 border-white/60 dark:border-slate-700/60 bg-white/50 dark:bg-slate-800/50 hover:-translate-y-1 transition-transform duration-300 group relative cursor-pointer"
              >
                <div className="w-full h-48 md:h-64">
                  <img 
                    src={photo.imageUrl} 
                    alt={photo.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                    loading="lazy"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                  <h4 className="text-white font-bold text-lg drop-shadow-md truncate">{photo.title}</h4>
                  <p className="text-white/80 text-sm mt-1">
                    {new Date(photo.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Popup Modal */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl max-h-[95vh] rounded-3xl overflow-hidden shadow-2xl flex flex-col"
            >
              <button 
                onClick={() => setSelectedPhoto(null)}
                className="absolute top-4 right-4 z-10 p-2 bg-black/40 hover:bg-black/60 text-white rounded-full backdrop-blur-md transition-colors border border-white/20"
              >
                <X size={24} />
              </button>
              
              <div className="w-full flex-1 flex justify-center items-center bg-slate-900 overflow-hidden">
                <img 
                  src={selectedPhoto.imageUrl} 
                  alt={selectedPhoto.title} 
                  className="max-w-full max-h-[75vh] object-contain rounded-t-3xl md:rounded-3xl" 
                />
              </div>
              
              <div className="p-5 md:p-6 bg-slate-900/90 backdrop-blur-lg border-t border-slate-700 w-full text-center md:absolute md:bottom-0 md:bg-black/50 md:border-none">
                <h3 className="text-xl md:text-2xl font-bold text-white drop-shadow-md mb-1">
                  {selectedPhoto.title}
                </h3>
                <span className="text-sm font-semibold text-fairyPink-300 drop-shadow-sm">
                  {new Date(selectedPhoto.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default PhotoGallery;
