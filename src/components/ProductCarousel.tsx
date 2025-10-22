import { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function ProductCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);

  const products = [
    {
      id: 1,
      image: '/images/WhatsApp Image 2025-09-19 at 21.17.28 (1).jpeg',
      name: 'Asics Sneakers',
      description: 'Tênis Asics premium de alta qualidade'
    },
    {
      id: 2,
      image: '/images/WhatsApp Image 2025-09-19 at 21.17.29 (2).jpeg',
      name: 'Polo Tokyo',
      description: 'Camisa Polo Ralph Lauren edição Tokyo'
    },
    {
      id: 3,
      image: '/images/WhatsApp Image 2025-09-19 at 21.17.29.jpeg',
      name: 'Nike Tracksuit',
      description: 'Conjunto Nike completo com moletom e calça'
    },
    {
      id: 4,
      image: '/images/WhatsApp Image 2025-09-19 at 21.17.28.jpeg',
      name: 'Asics White',
      description: 'Tênis Asics branco clássico'
    },
  ];

  const nextSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === products.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? products.length - 1 : prevIndex - 1
    );
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (touchStart - touchEnd > 75) {
      nextSlide();
    }

    if (touchStart - touchEnd < -75) {
      prevSlide();
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') prevSlide();
      if (e.key === 'ArrowRight') nextSlide();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="relative w-full max-w-5xl mx-auto">
      <div
        ref={carouselRef}
        className="relative aspect-square md:aspect-video overflow-hidden bg-black border border-neutral-800"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className="flex transition-transform duration-500 ease-out h-full"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {products.map((product) => (
            <div key={product.id} className="min-w-full h-full relative">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-contain"
                loading="lazy"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-4 sm:p-6">
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-1 sm:mb-2">
                  {product.name}
                </h3>
                <p className="text-neutral-300 text-xs sm:text-sm">
                  {product.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={prevSlide}
        className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white p-2 sm:p-3 transition-all duration-300 border border-white/20 hover:border-white/40"
        aria-label="Previous slide"
      >
        <ChevronLeft size={20} className="sm:w-7 sm:h-7" />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white p-2 sm:p-3 transition-all duration-300 border border-white/20 hover:border-white/40"
        aria-label="Next slide"
      >
        <ChevronRight size={20} className="sm:w-7 sm:h-7" />
      </button>

      <div className="flex justify-center gap-2 sm:gap-3 mt-4 sm:mt-6">
        {products.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`h-2 sm:h-3 rounded-full transition-all duration-300 ${
              index === currentIndex
                ? 'bg-white w-6 sm:w-8'
                : 'bg-neutral-600 hover:bg-neutral-400 w-2 sm:w-3'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
