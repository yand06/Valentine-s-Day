import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

const FloatingHearts = () => {
  const [hearts, setHearts] = useState<{ id: number; x: number; scale: number; rotate: number; duration: number; delay: number }[]>([]);

  useEffect(() => {
    // Generate posisi acak hanya sekali saat mount (Client-side safe)
    const generatedHearts = Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 300),
      scale: 0.5 + Math.random() * 0.5,
      rotate: Math.random() * 360,
      duration: 10 + Math.random() * 15,
      delay: Math.random() * 10
    }));
    setHearts(generatedHearts);
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          className="absolute text-rose-300/50"
          initial={{ 
            y: -100, 
            x: heart.x,
            scale: heart.scale,
            opacity: 0
          }}
          animate={{ 
            y: '110vh',
            rotate: heart.rotate,
            opacity: [0, 1, 0]
          }}
          transition={{
            duration: heart.duration,
            repeat: Infinity,
            delay: heart.delay,
            ease: "linear"
          }}
        >
          <Heart fill="currentColor" size={20 + Math.random() * 30} /> 
        </motion.div>
      ))}
    </div>
  );
};

export default FloatingHearts;