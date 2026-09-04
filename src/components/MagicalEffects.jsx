import React, { useEffect, useState, useRef } from 'react';

function MagicalEffects() {
  const [stars, setStars] = useState([]);
  const starId = useRef(0);
  const chimeAudio = useRef(null);

  const playMagicalChime = () => {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      if (ctx.state === 'suspended') {
        ctx.resume();
      }
      const now = ctx.currentTime;
      // Gentle sparkly pentatonic chime notes
      const notes = [1318.51, 1661.22, 1975.53, 2637.02];
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + i * 0.05);
        gain.gain.setValueAtTime(0.04, now + i * 0.05);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.05 + 0.4);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + i * 0.05);
        osc.stop(now + i * 0.05 + 0.4);
      });
    } catch {
      // Audio context might be restricted before interaction
    }
  };

  useEffect(() => {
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
      playMagicalChime();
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
