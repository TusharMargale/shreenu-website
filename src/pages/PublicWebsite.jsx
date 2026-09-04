import React from 'react';
import WelcomeHeader from '../components/WelcomeHeader';
import LiveAgeCounter from '../components/LiveAgeCounter';
import FamilyTree from '../components/FamilyTree';
import CuteIncidents from '../components/CuteIncidents';
import AchievementsBoard from '../components/AchievementsBoard';
import PhotoGallery from '../components/PhotoGallery';
import AudioScrapbook from '../components/AudioScrapbook';
import VideoVault from '../components/VideoVault';
import FloatingBackground from '../components/FloatingBackground';
import BirthdayCountdown from '../components/BirthdayCountdown';
import MagicalEffects from '../components/MagicalEffects';

function PublicWebsite() {
  return (
    <div className="min-h-screen bg-pink-50 dark:bg-slate-900 transition-colors duration-500 pb-20 relative overflow-hidden">
      <MagicalEffects />
      {/* Decorative background elements */}
      <FloatingBackground />
      <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-fairyBlue-200 dark:from-fairyBlue-900 to-transparent opacity-50 z-0 transition-colors duration-500"></div>
      <div className="absolute top-20 left-10 w-32 h-32 bg-fairyPink-300 dark:bg-fairyPink-700 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-pulse-slow transition-colors duration-500"></div>
      <div className="absolute top-40 right-10 w-40 h-40 bg-fairyYellow-300 dark:bg-fairyYellow-700 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-pulse-slow transition-colors duration-500" style={{ animationDelay: '1s' }}></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10 pt-12 space-y-24">
        
        {/* Welcome Section */}
        <section className="text-center space-y-8">
          <WelcomeHeader />
          <LiveAgeCounter dob="2019-09-02T18:27:00" />
          <BirthdayCountdown dob="2019-09-02T18:27:00" />
        </section>

        {/* Family Tree */}
        <section>
          <h2 className="text-4xl text-center text-fairyPink-600 font-bold mb-10 drop-shadow-sm">The Magic Family Tree 🌳</h2>
          <FamilyTree />
        </section>

        {/* Timeline */}
        <section>
          <h2 className="text-4xl text-center text-fairyBlue-500 font-bold mb-10 drop-shadow-sm">Cute Incidents ✨</h2>
          <CuteIncidents />
        </section>

        {/* Audio Scrapbook */}
        <section>
          <h2 className="text-4xl text-center text-fairyBlue-500 font-bold mb-10 drop-shadow-sm">Voice Notes 🎶</h2>
          <AudioScrapbook />
        </section>

        {/* Video Vault */}
        <section>
          <h2 className="text-4xl text-center text-fairyPink-500 font-bold mb-10 drop-shadow-sm">Mini Video Vault 🎬</h2>
          <VideoVault />
        </section>

        {/* Achievements */}
        <section>
          <h2 className="text-4xl text-center text-fairyYellow-400 font-bold mb-10 drop-shadow-sm" style={{textShadow: '0 2px 4px rgba(250, 204, 21, 0.3)'}}>Star Board ⭐</h2>
          <AchievementsBoard />
        </section>

        {/* Gallery */}
        <section>
          <h2 className="text-4xl text-center text-fairyPink-500 font-bold mb-10 drop-shadow-sm">Magical Gallery 📸</h2>
          <PhotoGallery />
        </section>
      </div>
    </div>
  );
}

export default PublicWebsite;
