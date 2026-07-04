import React, { useState } from 'react';
import { db } from '../firebase';
import { collection, addDoc, getDocs, updateDoc, deleteDoc, doc, query, orderBy } from 'firebase/firestore';
import { Upload, Image as ImageIcon, FileText, Calendar, AlignLeft, CheckCircle, Star, List, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('upload'); // 'upload' or 'manage'
  
  // Upload State
  const [category, setCategory] = useState('incidents');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [file, setFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [success, setSuccess] = useState(false);

  // Manage State
  const [manageCategory, setManageCategory] = useState('incidents');
  const [manageItems, setManageItems] = useState([]);
  const [isLoadingItems, setIsLoadingItems] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);
  
  const navigate = useNavigate();

  // Fetch items for management
  React.useEffect(() => {
    if (activeTab === 'manage') {
      fetchManageItems();
    }
  }, [activeTab, manageCategory]);

  const fetchManageItems = async () => {
    setIsLoadingItems(true);
    try {
      const q = query(collection(db, manageCategory), orderBy('date', 'desc'));
      const querySnapshot = await getDocs(q);
      const data = [];
      querySnapshot.forEach((doc) => {
        data.push({ id: doc.id, ...doc.data() });
      });
      setManageItems(data);
    } catch (error) {
      console.error("Error fetching items: ", error);
    } finally {
      setIsLoadingItems(false);
    }
  };

  const toggleFavorite = async (itemId, currentStatus) => {
    if (manageCategory !== 'incidents') return;
    try {
      const itemRef = doc(db, manageCategory, itemId);
      await updateDoc(itemRef, {
        isFavorite: !currentStatus
      });
      setManageItems(manageItems.map(item => 
        item.id === itemId ? { ...item, isFavorite: !currentStatus } : item
      ));
    } catch (error) {
      console.error("Error updating favorite status: ", error);
      alert("Failed to update favorite status.");
    }
  };

  const handleDeleteClick = (itemId) => {
    setItemToDelete(itemId);
  };

  const confirmDelete = async () => {
    if (!itemToDelete) return;
    try {
      await deleteDoc(doc(db, manageCategory, itemToDelete));
      setManageItems(manageItems.filter(item => item.id !== itemToDelete));
    } catch (error) {
      console.error("Error deleting item: ", error);
      alert("Failed to delete item.");
    } finally {
      setItemToDelete(null);
    }
  };

  const favoriteCount = manageCategory === 'incidents' ? manageItems.filter(i => i.isFavorite).length : 0;

  const handleFileChange = (e) => {
    if (e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !date || (!file && category !== 'incidents')) {
      alert("Please fill required fields (Image is required for Achievements/Gallery)");
      return;
    }

    setIsUploading(true);

    try {
      let imageUrl = null;

      // 1. Upload Image to Cloudinary if present
      if (file) {
        // Cloudinary details provided by user
        const cloudName = 'dofjsnprs';
        const uploadPreset = 'scrapbook_preset';
        const cloudinaryUrl = `https://api.cloudinary.com/v1_1/${cloudName}/auto/upload`;

        const formData = new FormData();
        formData.append('file', file);
        formData.append('upload_preset', uploadPreset);
        formData.append('folder', `shreenu_scrapbook/${category}`); // Organizes photos into folders in Cloudinary

        const response = await fetch(cloudinaryUrl, {
          method: 'POST',
          body: formData
        });

        const data = await response.json();
        
        if (!response.ok) {
          console.error("Cloudinary Error:", data);
          throw new Error('Failed to upload to Cloudinary');
        }

        imageUrl = data.secure_url;
      }

      // 2. Save Document to Firestore
      const docData = {
        title,
        date,
        createdAt: new Date().toISOString()
      };
      
      if (imageUrl) docData.imageUrl = imageUrl;
      if (category === 'incidents') docData.description = description;

      await addDoc(collection(db, category), docData);

      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        // Reset form
        setTitle('');
        setDescription('');
        setFile(null);
        e.target.reset();
      }, 3000);

    } catch (error) {
      console.error("Error uploading: ", error);
      alert("Something went wrong! Check console for details.");
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto pt-10 px-4">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-fairyPink-600 dark:text-fairyPink-400">Magic Upload Panel 🪄</h1>
        <button 
          onClick={() => navigate('/')}
          className="text-fairyBlue-600 dark:text-fairyBlue-400 font-semibold hover:underline"
        >
          View Scrapbook
        </button>
      </div>

      {/* Tabs */}
      <div className="flex bg-white/50 dark:bg-slate-800/50 rounded-2xl p-2 mb-8 shadow-sm">
        <button
          onClick={() => setActiveTab('upload')}
          className={`flex-1 py-3 rounded-xl font-bold transition-all flex items-center justify-center gap-2 ${activeTab === 'upload' ? 'bg-fairyPink-100 dark:bg-fairyPink-900 text-fairyPink-600 dark:text-fairyPink-300 shadow' : 'text-slate-500 hover:bg-white/50 dark:hover:bg-slate-700/50'}`}
        >
          <Upload size={18} /> Upload New
        </button>
        <button
          onClick={() => setActiveTab('manage')}
          className={`flex-1 py-3 rounded-xl font-bold transition-all flex items-center justify-center gap-2 ${activeTab === 'manage' ? 'bg-fairyBlue-100 dark:bg-fairyBlue-900 text-fairyBlue-600 dark:text-fairyBlue-300 shadow' : 'text-slate-500 hover:bg-white/50 dark:hover:bg-slate-700/50'}`}
        >
          <List size={18} /> Manage & Delete
        </button>
      </div>

      <motion.div 
        className="glass rounded-3xl p-6 md:p-8 shadow-xl"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <AnimatePresence mode="wait">
        {activeTab === 'upload' ? (
          <motion.div
            key="upload"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
          >
        {success && (
          <div className="mb-6 p-4 bg-green-100 border border-green-300 text-green-700 rounded-xl flex items-center gap-3">
            <CheckCircle size={24} />
            <span className="font-bold">Magic successfully added to the scrapbook! ✨</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Category Selection */}
          <div>
            <label className="block text-slate-700 dark:text-slate-200 font-bold mb-2">Where does this memory go?</label>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              {['incidents', 'achievements', 'gallery', 'voice_notes', 'video_vault'].map((cat) => (
                <div 
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`cursor-pointer rounded-xl py-3 text-center font-semibold capitalize border-2 transition-all text-xs sm:text-sm ${category === cat ? 'bg-fairyPink-100 dark:bg-fairyPink-900 border-fairyPink-400 dark:border-fairyPink-500 text-fairyPink-700 dark:text-fairyPink-200 shadow-md scale-105' : 'bg-white/50 dark:bg-slate-800/50 border-transparent text-slate-500 dark:text-slate-400 hover:bg-white dark:hover:bg-slate-700'}`}
                >
                  {cat === 'incidents' ? 'Incidents' : cat === 'achievements' ? 'Star Board' : cat === 'gallery' ? 'Gallery' : cat === 'voice_notes' ? 'Audio Notes' : 'Videos'}
                </div>
              ))}
            </div>
          </div>

          {/* Title */}
          <div>
            <label className="flex items-center gap-2 text-slate-700 dark:text-slate-200 font-bold mb-2">
              <FileText size={18} className="text-fairyBlue-500 dark:text-fairyBlue-400" /> Title
            </label>
            <input 
              type="text" 
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., First day of 1st Standard!"
              className="w-full px-4 py-3 rounded-xl bg-white/70 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-600 focus:outline-none focus:ring-2 focus:ring-fairyPink-300 dark:focus:ring-fairyPink-500 text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500"
              required
            />
          </div>

          {/* Date */}
          <div>
            <label className="flex items-center gap-2 text-slate-700 dark:text-slate-200 font-bold mb-2">
              <Calendar size={18} className="text-fairyBlue-500 dark:text-fairyBlue-400" /> Date
            </label>
            <input 
              type="date" 
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-white/70 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-600 focus:outline-none focus:ring-2 focus:ring-fairyPink-300 dark:focus:ring-fairyPink-500 font-sans text-slate-800 dark:text-slate-100"
              required
            />
          </div>

          {/* Description (Only for Incidents) */}
          {category === 'incidents' && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}>
              <label className="flex items-center gap-2 text-slate-700 dark:text-slate-200 font-bold mb-2">
                <AlignLeft size={18} className="text-fairyBlue-500 dark:text-fairyBlue-400" /> Cute Story / Description
              </label>
              <textarea 
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Write the cute story here..."
                rows="3"
                className="w-full px-4 py-3 rounded-xl bg-white/70 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-600 focus:outline-none focus:ring-2 focus:ring-fairyPink-300 dark:focus:ring-fairyPink-500 text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500"
              ></textarea>
            </motion.div>
          )}

          {/* File Upload */}
          <div>
            <label className="flex items-center gap-2 text-slate-700 dark:text-slate-200 font-bold mb-2">
              <ImageIcon size={18} className="text-fairyBlue-500 dark:text-fairyBlue-400" /> 
              {category === 'voice_notes' ? 'Audio Upload' : category === 'video_vault' ? 'Video Upload' : 'Photo Upload'}
            </label>
            <input 
              type="file" 
              accept="image/*, audio/*, video/*"
              onChange={handleFileChange}
              className="w-full file:mr-4 file:py-3 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-fairyBlue-50 dark:file:bg-fairyBlue-900 file:text-fairyBlue-700 dark:file:text-fairyBlue-300 hover:file:bg-fairyBlue-100 dark:hover:file:bg-fairyBlue-800 bg-white/70 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-600 rounded-xl text-slate-800 dark:text-slate-100"
              required={category !== 'incidents'}
            />
          </div>

          <button 
            type="submit" 
            disabled={isUploading}
            className="w-full bg-gradient-to-r from-fairyPink-400 to-fairyYellow-400 text-white font-bold text-xl py-4 rounded-xl shadow-lg hover:shadow-xl hover:opacity-90 transition-all active:scale-95 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed mt-4"
          >
            {isUploading ? (
              <span className="animate-pulse">Uploading Magic... ✨</span>
            ) : (
              <>Upload Magic <Upload size={24} /></>
            )}
          </button>
        </form>
          </motion.div>
        ) : (
          <motion.div
            key="manage"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.2 }}
            className="space-y-6"
          >
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-6">
              {['incidents', 'achievements', 'gallery', 'voice_notes', 'video_vault'].map((cat) => (
                <div 
                  key={`manage-${cat}`}
                  onClick={() => setManageCategory(cat)}
                  className={`cursor-pointer rounded-xl py-2 text-center font-semibold capitalize border transition-all text-xs sm:text-sm ${manageCategory === cat ? 'bg-fairyBlue-100 dark:bg-fairyBlue-900 border-fairyBlue-400 text-fairyBlue-700 dark:text-fairyBlue-300 shadow-sm scale-105' : 'bg-white/50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-700'}`}
                >
                  {cat === 'incidents' ? 'Incidents' : cat === 'achievements' ? 'Star Board' : cat === 'gallery' ? 'Gallery' : cat === 'voice_notes' ? 'Audio' : 'Videos'}
                </div>
              ))}
            </div>

            {manageCategory === 'incidents' && (
              <div className="flex justify-between items-center bg-fairyBlue-50 dark:bg-fairyBlue-900/30 p-4 rounded-xl border border-fairyBlue-200 dark:border-fairyBlue-800">
                <div>
                  <h3 className="font-bold text-slate-800 dark:text-slate-200">Main Page Favorites</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Select up to 5 cute incidents to show on the main page.</p>
                </div>
                <div className={`font-black text-2xl ${favoriteCount > 5 ? 'text-red-500' : 'text-fairyBlue-600 dark:text-fairyBlue-400'}`}>
                  {favoriteCount}/5
                </div>
              </div>
            )}

            {isLoadingItems ? (
              <div className="text-center py-10 animate-pulse text-fairyBlue-500">Loading magic memories...</div>
            ) : (
              <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                {manageItems.map((item) => (
                  <div key={item.id} className="flex items-center justify-between p-4 bg-white/60 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
                    <div className="flex items-center gap-4 overflow-hidden">
                      {item.imageUrl && manageCategory !== 'voice_notes' ? (
                        manageCategory === 'video_vault' ? (
                           <video src={item.imageUrl} className="w-16 h-16 rounded-xl object-cover bg-black" muted />
                        ) : (
                           <img src={item.imageUrl} alt="" className="w-16 h-16 rounded-xl object-cover" />
                        )
                      ) : (
                        <div className="w-16 h-16 rounded-xl bg-fairyPink-100 flex items-center justify-center">
                          <ImageIcon className="text-fairyPink-300" />
                        </div>
                      )}
                      <div>
                        <h4 className="font-bold text-slate-800 dark:text-slate-200 truncate max-w-[200px] md:max-w-xs">{item.title}</h4>
                        <p className="text-xs text-slate-500">{new Date(item.date).toLocaleDateString()}</p>
                      </div>
                    </div>
                    
                    <div className="flex gap-2">
                      {manageCategory === 'incidents' && (
                        <button
                          onClick={() => toggleFavorite(item.id, item.isFavorite)}
                          className={`p-3 rounded-xl transition-all flex items-center justify-center ${item.isFavorite ? 'bg-fairyYellow-100 text-fairyYellow-600 border-2 border-fairyYellow-400' : 'bg-slate-100 dark:bg-slate-700 text-slate-400 border-2 border-transparent hover:bg-slate-200 dark:hover:bg-slate-600'}`}
                          title={item.isFavorite ? "Remove from favorites" : "Mark as favorite"}
                        >
                          <Star size={20} className={item.isFavorite ? "fill-fairyYellow-500" : ""} />
                        </button>
                      )}
                      
                      <button
                        onClick={() => handleDeleteClick(item.id)}
                        className="p-3 rounded-xl transition-all bg-red-100 text-red-500 border-2 border-transparent hover:bg-red-200 hover:border-red-300 dark:bg-red-900/30 dark:hover:bg-red-900/50"
                        title="Delete Memory"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                  </div>
                ))}
                
                {manageItems.length === 0 && (
                  <div className="text-center py-8 text-slate-500">No items found in this section.</div>
                )}
              </div>
            )}
          </motion.div>
        )}
        </AnimatePresence>
      </motion.div>

      {/* Custom Delete Confirmation Modal */}
      <AnimatePresence>
        {itemToDelete && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white dark:bg-slate-800 rounded-3xl p-6 md:p-8 max-w-sm w-full shadow-2xl border border-white/20 text-center"
            >
              <div className="w-16 h-16 bg-red-100 dark:bg-red-900/30 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trash2 size={32} />
              </div>
              <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-2">Are you sure?</h3>
              <p className="text-slate-500 dark:text-slate-400 mb-6">
                Do you really want to delete this magic memory? This action cannot be undone!
              </p>
              
              <div className="flex gap-3">
                <button 
                  onClick={() => setItemToDelete(null)}
                  className="flex-1 py-3 rounded-xl font-bold text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  onClick={confirmDelete}
                  className="flex-1 py-3 rounded-xl font-bold text-white bg-red-500 hover:bg-red-600 shadow-lg shadow-red-500/30 transition-all"
                >
                  Yes, Delete
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default AdminDashboard;
