import React, { useEffect, useState } from 'react';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { db } from '../firebase';
import { motion } from 'framer-motion';
import { Play, Pause, Music } from 'lucide-react';

function AudioScrapbook() {
  const [audios, setAudios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [playingId, setPlayingId] = useState(null);

  useEffect(() => {
    const fetchAudios = async () => {
      try {
        const q = query(collection(db, 'voice_notes'), orderBy('date', 'desc'));
        const querySnapshot = await getDocs(q);
        const data = [];
        querySnapshot.forEach((doc) => {
          data.push({ id: doc.id, ...doc.data() });
        });
        setAudios(data);
      } catch (error) {
        console.error("Error fetching voice notes: ", error);
      } finally {
        setLoading(false);
      }
    };
    fetchAudios();
  }, []);

  const togglePlay = (id) => {
    if (playingId === id) {
      document.getElementById(`audio-${id}`).pause();
      setPlayingId(null);
    } else {
      if (playingId) {
        const oldAudio = document.getElementById(`audio-${playingId}`);
        if(oldAudio) oldAudio.pause();
      }
      document.getElementById(`audio-${id}`).play();
      setPlayingId(id);
    }
  };

  const handleEnded = () => {
    setPlayingId(null);
  };

  if (loading) {
    return <div className="text-center py-10 text-fairyBlue-500 font-bold animate-pulse">Gathering magic voices... 🎶</div>;
  }

  if (audios.length === 0) {
    return (
      <div className="text-center py-10 glass rounded-3xl max-w-lg mx-auto border-dashed border-2 border-fairyBlue-300">
        <p className="text-slate-500 font-medium">No voice notes yet. Add some magic words! 🎙️</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 px-4 max-w-4xl mx-auto">
      {audios.map((audio, index) => (
        <motion.div 
          key={audio.id}
          className="glass rounded-3xl p-6 border border-white/60 dark:border-slate-700/60 bg-white/40 dark:bg-slate-800/40 hover:bg-white/60 dark:hover:bg-slate-800/60 transition-colors shadow-lg relative group flex items-center gap-4"
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.1 }}
        >
          <div className="absolute -top-2 -right-2 text-fairyBlue-400 group-hover:animate-bounce">
            <Music size={24} fill="currentColor" />
          </div>
          
          <button 
            onClick={() => togglePlay(audio.id)}
            className={`w-14 h-14 shrink-0 rounded-full flex items-center justify-center shadow-md transition-transform ${playingId === audio.id ? 'bg-fairyPink-400 text-white animate-pulse' : 'bg-white dark:bg-slate-700 text-fairyBlue-500 hover:scale-110'}`}
          >
            {playingId === audio.id ? <Pause fill="currentColor" /> : <Play fill="currentColor" className="ml-1" />}
          </button>
          
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200 truncate">{audio.title}</h3>
            <p className="text-sm font-medium text-fairyBlue-500 dark:text-fairyBlue-400 mt-1">
              {new Date(audio.date).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
            </p>
          </div>

          <audio 
            id={`audio-${audio.id}`} 
            src={audio.imageUrl} 
            onEnded={handleEnded} 
            className="hidden" 
          />
        </motion.div>
      ))}
    </div>
  );
}

export default AudioScrapbook;
