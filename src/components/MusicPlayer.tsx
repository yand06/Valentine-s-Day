import { useState, useEffect, useRef } from 'react';
import { Music, Pause } from 'lucide-react';
import { personalData } from '../data/content';

const MusicPlayer = () => {
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Inisialisasi Audio
    audioRef.current = new Audio(personalData.hero.musicUrl);
    audioRef.current.loop = true; // Agar lagu berulang terus
    audioRef.current.volume = 0.5; // Volume 50% biar pas

    // Cleanup saat komponen dihapus
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  // Fungsi untuk handle Play/Pause
  const togglePlay = () => {
    if (!audioRef.current) return;

    if (playing) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch((error) => {
        console.log("Error playing audio:", error);
      });
    }
    setPlaying(!playing);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Tombol Kontrol */}
      <button 
        onClick={togglePlay}
        className={`relative p-4 rounded-full shadow-2xl border border-rose-200 text-rose-500 transition-all duration-300 flex items-center gap-2 group cursor-pointer ${
          playing ? "bg-rose-100 scale-100 animate-pulse-slow" : "bg-white hover:scale-110 animate-bounce"
        }`}
      >
        {playing ? (
          <>
            <Pause size={20} fill="currentColor" />
            <span className="text-xs font-bold max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 whitespace-nowrap">
              Playing Our Song...
            </span>
          </>
        ) : (
          <>
            <Music size={20} />
            <span className="text-xs font-bold max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 whitespace-nowrap">
              Click to Play ♫
            </span>
          </>
        )}
      </button>
    </div>
  );
};

export default MusicPlayer;