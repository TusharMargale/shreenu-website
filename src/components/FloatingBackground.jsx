import React from 'react';
import { motion } from 'framer-motion';

const toys = [
  { emoji: '🎈', top: '10%', left: '5%', size: 'text-4xl', delay: 0, duration: 4 },
  { emoji: '🦄', top: '25%', left: '85%', size: 'text-5xl', delay: 1, duration: 5 },
  { emoji: '🧸', top: '40%', left: '10%', size: 'text-4xl', delay: 2, duration: 4.5 },
  { emoji: '🦋', top: '55%', left: '80%', size: 'text-5xl', delay: 0.5, duration: 3.5 },
  { emoji: '🌈', top: '70%', left: '15%', size: 'text-6xl', delay: 1.5, duration: 5.5 },
  { emoji: '🪄', top: '85%', left: '75%', size: 'text-5xl', delay: 2.5, duration: 4 },
  { emoji: '☁️', top: '5%', left: '60%', size: 'text-6xl', delay: 1, duration: 6 },
  { emoji: '☁️', top: '30%', left: '20%', size: 'text-6xl', delay: 2, duration: 7 },
  { emoji: '🌟', top: '50%', left: '50%', size: 'text-3xl', delay: 0, duration: 3 },
  { emoji: '🍭', top: '90%', left: '30%', size: 'text-5xl', delay: 1.2, duration: 4.8 },
];

function FloatingBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {toys.map((toy, index) => (
        <motion.div
          key={index}
          className={`absolute ${toy.size} opacity-40 dark:opacity-20 drop-shadow-md`}
          style={{ top: toy.top, left: toy.left }}
          animate={{
            y: [0, -20, 0],
            rotate: [-5, 5, -5],
          }}
          transition={{
            duration: toy.duration,
            repeat: Infinity,
            delay: toy.delay,
            ease: "easeInOut",
          }}
        >
          {toy.emoji}
        </motion.div>
      ))}
    </div>
  );
}

export default FloatingBackground;
