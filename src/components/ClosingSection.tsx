import { motion } from 'framer-motion';
import { Stars, Heart } from 'lucide-react';
import { personalData } from '../data/content';

const ClosingSection = () => {
  return (
    <section className="py-40 px-6 text-center relative z-10">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="bg-white/40 backdrop-blur-lg border border-white/60 p-12 rounded-[3rem] shadow-2xl max-w-2xl mx-auto"
      >
        <Stars className="mx-auto text-amber-400 mb-6" size={32} />
        <h2 className="font-hand text-5xl text-gray-800 mb-6">{personalData.closing.title}</h2>
        <p className="font-body text-gray-600 text-lg leading-relaxed mb-10">
          {personalData.closing.text}
        </p>
        <button 
          className="bg-rose-500 text-white font-body px-8 py-4 rounded-full shadow-lg hover:shadow-rose-300 hover:-translate-y-1 transition-all active:scale-95 flex items-center gap-2 mx-auto cursor-pointer"
          onClick={() => window.open(`https://wa.me/?text=${encodeURIComponent("Aku sayang kamu juga! ❤️")}`, '_blank')}
        >
          <Heart size={18} fill="white" /> {personalData.closing.buttonText}
        </button>
      </motion.div>
    </section>
  );
};

export default ClosingSection;