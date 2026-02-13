import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { memories } from './data/content';

// Import Semua Komponen
import MusicPlayer from './components/MusicPlayer';
import MemoryCard from './components/MemoryCard';
import FloatingHearts from './components/FloatingHearts';
import HeroSection from './components/HeroSection';
import ClosingSection from './components/ClosingSection';

function App() {
  const { scrollYProgress } = useScroll();
  
  // Efek Parallax untuk Hero Section
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  return (
    <main className="relative min-h-screen overflow-hidden selection:bg-rose-200 selection:text-rose-900">
      
      {/* 1. Global Components */}
      <MusicPlayer />
      
      {/* Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-rose-400 origin-left z-50"
        style={{ scaleX: scrollYProgress }} 
      />

      {/* 2. HERO SECTION */}
      <section className="relative h-screen flex flex-col items-center justify-center text-center p-6 overflow-hidden">
        
        <FloatingHearts />

        {/* Background Gradients */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-rose-200/30 rounded-full blur-[100px]" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-100/30 rounded-full blur-[100px]" />
        </div>

        {/* Content Hero dengan efek Parallax */}
        <motion.div style={{ y, opacity }}>
          <HeroSection />
        </motion.div>
      </section>

      {/* 3. GALLERY SECTION */}
      <section className="py-20 px-4 md:px-8 max-w-4xl mx-auto space-y-32 relative z-10">
        {memories.map((item, index) => (
          <MemoryCard key={item.id} data={item} index={index} />
        ))}
      </section>

      {/* 4. CLOSING SECTION */}
      <ClosingSection />
      
      <footer className="py-8 text-center text-rose-300/60 font-body text-xs">
        Made with ❤️ for Valentine's Day
      </footer>
    </main>
  );
}

export default App;