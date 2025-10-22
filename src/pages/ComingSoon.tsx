import { Instagram, ArrowLeft } from 'lucide-react';

interface ComingSoonProps {
  onNavigateBack?: () => void;
}

export default function ComingSoon({ onNavigateBack }: ComingSoonProps) {
  const handleWhatsAppClick = () => {
    const phoneNumber = '5511933358701';
    const message = 'Olá! Quero ser notificado quando saírem as novidades da Twenty Two';
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('/images/background.jpg')`,
        }}
      />

      <div className="absolute inset-0 bg-black/60" />

      <header className="fixed top-0 left-0 right-0 z-50 bg-black/30 backdrop-blur-md border-b border-white/10">
        <div className="container mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            {onNavigateBack && (
              <button
                onClick={onNavigateBack}
                className="text-white hover:text-neutral-300 transition-colors"
                aria-label="Voltar"
              >
                <ArrowLeft size={24} className="sm:w-6 sm:h-6" />
              </button>
            )}
            <img
              src="/images/logo.png"
              alt="Twenty Two"
              className="h-10 w-10 sm:h-12 sm:w-12 object-contain"
            />
          </div>

          <a
            href="https://www.instagram.com/twentytwo_imports/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:text-neutral-300 transition-colors"
            aria-label="Instagram"
          >
            <Instagram size={24} className="sm:w-6 sm:h-6" />
          </a>
        </div>
      </header>

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 text-center">
        <div className="max-w-2xl mx-auto space-y-8 sm:space-y-12">
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extralight text-white tracking-wider uppercase">
            Em breve...
          </h1>

          <p className="text-xl sm:text-2xl md:text-3xl text-neutral-200 font-light tracking-wide">
            Quer ficar sabendo do que vem por aí?
          </p>

          <button
            onClick={handleWhatsAppClick}
            className="px-8 sm:px-12 py-3 sm:py-4 bg-white text-black text-base sm:text-lg font-medium uppercase tracking-wider hover:bg-neutral-200 transition-all duration-300 transform hover:scale-105 shadow-2xl"
          >
            Quero ser notificado
          </button>
        </div>
      </div>
    </div>
  );
}
