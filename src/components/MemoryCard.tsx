import { motion } from 'framer-motion';
import { Calendar } from 'lucide-react';

// Definisikan tipe data props agar aman
interface MemoryData {
  id: number;
  date: string;
  title: string;
  description: string;
  image: string;
  color: string;
  rotate: string;
}

interface MemoryCardProps {
  data: MemoryData;
  index: number;
}

const MemoryCard = ({ data, index }: MemoryCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      className={`relative group mx-auto max-w-sm md:max-w-md ${data.rotate}`}
    >
      {/* Washi Tape Effect (Selotip) */}
      <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-32 h-8 bg-rose-200/80 rotate-1 z-20 opacity-80 backdrop-blur-sm" style={{ clipPath: 'polygon(5% 0, 100% 0, 95% 100%, 0% 100%)' }}></div>

      <div className={`${data.color} p-4 pb-12 rounded-sm shadow-xl transform transition-transform duration-500 group-hover:scale-[1.02] group-hover:rotate-0 border border-white/50`}>
        {/* Foto */}
        <div className="overflow-hidden rounded-sm border-2 border-white mb-4 shadow-inner aspect-[4/5]">
          <img 
            src={data.image} 
            alt={data.title} 
            className="w-full h-full object-cover filter sepia-[0.2] group-hover:sepia-0 transition-all duration-700" 
          />
        </div>

        {/* Caption Tulisan Tangan */}
        <div className="text-center relative">
          <div className="flex justify-center items-center gap-2 text-rose-400 text-xs font-bold uppercase tracking-widest mb-2 opacity-70">
            <Calendar size={12} /> {data.date}
          </div>
          <h3 className="font-hand text-3xl text-gray-800 mb-2">{data.title}</h3>
          <p className="font-body text-sm text-gray-600 leading-relaxed px-2 opacity-90">
            {data.description}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default MemoryCard;