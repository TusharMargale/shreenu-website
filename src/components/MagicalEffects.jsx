import React, { useEffect, useState, useRef } from 'react';

function MagicalEffects() {
  const [stars, setStars] = useState([]);
  const starId = useRef(0);
  const chimeAudio = useRef(null);

  useEffect(() => {
    // A soft, sparkly chime sound
    chimeAudio.current = new Audio('https://cdn.pixabay.com/download/audio/2022/03/15/audio_73229b9f93.mp3?filename=magic-chime-01-105125.mp3');
    chimeAudio.current.volume = 0.2; // Keep it subtle

    const handleMouseMove = (e) => {
      // Don't spawn on every single pixel to save performance
      if (Math.random() > 0.8) { // Spawn rate
        const id = starId.current++;
        const newStar = {
          id,
          x: e.clientX,
          y: e.clientY,
          size: Math.random() * 8 + 4, // 4px to 12px
          color: ['#fbcfe8', '#bfdbfe', '#fde68a', '#ffffff'][Math.floor(Math.random() * 4)]
        };
        
        setStars(prev => [...prev.slice(-15), newStar]); // Keep max 15 stars in DOM

        setTimeout(() => {
          setStars(prev => prev.filter(s => s.id !== id));
        }, 800); // Same duration as the CSS animation
      }
    };

    const handleClick = () => {
      if (chimeAudio.current) {
        chimeAudio.current.currentTime = 0;
        chimeAudio.current.play().catch(e => console.log("Audio play prevented by browser:", e));
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('click', handleClick);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('click', handleClick);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      {stars.map(star => (
        <div
          key={star.id}
          className="absolute rounded-full animate-magical-fade"
          style={{
            left: star.x,
            top: star.y,
            width: star.size,
            height: star.size,
            backgroundColor: star.color,
            transform: 'translate(-50%, -50%)',
            boxShadow: `0 0 ${star.size * 2}px ${star.size / 2}px ${star.color}`
          }}
        />
      ))}
    </div>
  );
}

export default MagicalEffects;
