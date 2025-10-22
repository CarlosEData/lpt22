import { useState, useEffect } from 'react';
import { MessageCircle } from 'lucide-react';

export default function Hero() {
  const [currentBgIndex, setCurrentBgIndex] = useState(0);

  const backgroundImages = [
    '/images/WhatsApp Image 2025-09-19 at 21.17.28.jpeg',
    '/images/WhatsApp Image 2025-09-19 at 21.17.29.jpeg',
    '/images/WhatsApp Image 2025-09-19 at 21.17.28 (1).jpeg',
    '/images/WhatsApp Image 2025-09-19 at 21.17.29 (2).jpeg',
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBgIndex((prev) => (prev + 1) % backgroundImages.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [backgroundImages.length]);

  const handleWhatsAppClick = () => {
    window.open(
      'https://wa.me/5511933358701',
      '_blank'
    );
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {backgroundImages.map((image, index) => (
        <div
          key={index}
          className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${
            index === currentBgIndex ? 'opacity-15' : 'opacity-0'
          }`}
          style={{ backgroundImage: `url('${image}')` }}
        />
      ))}

      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/95 via-[#0A0A0A]/90 to-[#0A0A0A]" />

      <div className="relative z-10 container mx-auto px-4 sm:px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white mb-8 sm:mb-12 tracking-tight leading-tight drop-shadow-2xl">
            AS RUAS VESTEM
            <br />
            <span className="text-[#D3D3D3]">TWENTY TWO</span>
          </h1>

          <button
            onClick={handleWhatsAppClick}
            className="group inline-flex items-center gap-2 sm:gap-3 bg-white text-[#0A0A0A] px-6 sm:px-10 py-3 sm:py-5 text-base sm:text-xl font-bold tracking-wide hover:bg-[#D3D3D3] transition-all duration-300 transform hover:scale-105 shadow-2xl"
          >
            <MessageCircle size={20} className="sm:w-7 sm:h-7 group-hover:rotate-12 transition-transform" />
            ENTRAR EM CONTATO
          </button>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce hidden sm:flex">
        <div className="w-6 h-10 border-2 border-[#D3D3D3] rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-1.5 bg-[#D3D3D3] rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
}
