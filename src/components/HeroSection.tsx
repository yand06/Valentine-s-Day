import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { personalData } from '../data/content';

const HeroSection = () => {
  return (
    <div className="z-10 relative">
      {/* --- Ikon Hati Utama (Versi SUPER SOFT) --- */}
      <div className="inline-block relative mb-8">
        
        <svg width="0" height="0" className="absolute">
          <linearGradient id="softHeartGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop stopColor="#ffe4e6" offset="0%" />   {/* rose-100 (Sangat muda) */}
            <stop stopColor="#fda4af" offset="100%" /> {/* rose-300 (Pink lembut) */}
          </linearGradient>
        </svg>

        <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-rose-300/30 rounded-full blur-3xl"
            animate={{ 
              scale: [0.9, 1.1, 0.9], 
              opacity: [0.4, 0.7, 0.4] 
            }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
        />
      </div>

      {/* Teks Judul */}
      <h1 className="font-hand text-6xl md:text-8xl text-rose-500 mb-6 drop-shadow-sm opacity-90">
        {personalData.hero.title}
      </h1>
      <p className="font-body text-lg text-rose-400/80 tracking-wide font-light max-w-md mx-auto">
        {personalData.hero.subtitle}
      </p>
      
      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0], opacity: [0.5, 1, 0.5] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="mt-16 text-rose-300/70 text-sm"
      >
        Scroll Down ↓
      </motion.div>
    </div>
  );
};

export default HeroSection;