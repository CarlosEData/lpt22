import { Instagram } from 'lucide-react';

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#0A0A0A]/95 backdrop-blur-sm border-b border-neutral-800">
      <div className="container mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between">
        <div className="flex items-center gap-2 sm:gap-3">
          <img
            src="/images/icone fundo preto.jpg"
            alt="Twenty Two"
            className="h-10 w-10 sm:h-12 sm:w-12 object-contain"
          />
          <h1 className="text-lg sm:text-xl font-bold text-white tracking-wider">
            TWENTY TWO
          </h1>
        </div>

        <a
          href="https://www.instagram.com/twentytwo_imports/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white hover:text-pink-500 transition-colors"
          aria-label="Instagram"
        >
          <Instagram size={24} className="sm:w-6 sm:h-6" />
        </a>
      </div>
    </header>
  );
}
