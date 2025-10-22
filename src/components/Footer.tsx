import { Instagram, MessageCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black border-t border-neutral-800 py-8 sm:py-12">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 sm:gap-8">
          <div className="flex items-center gap-3">
            <img
              src="/images/icone fundo preto.jpg"
              alt="Twenty Two"
              className="h-10 w-10 sm:h-12 sm:w-12 object-contain"
            />
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-[#D3D3D3] tracking-wider">
                TWENTY TWO
              </h3>
              <p className="text-xs text-neutral-500 font-light">
                Autenticidade em cada peça
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <a
              href="https://www.instagram.com/twentytwo_imports/"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 sm:gap-3 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 text-white px-4 sm:px-6 py-2 sm:py-3 text-sm font-bold hover:shadow-lg hover:shadow-pink-500/50 transition-all duration-300 transform hover:scale-105"
            >
              <Instagram size={20} className="sm:w-6 sm:h-6 group-hover:rotate-12 transition-transform" />
              <span className="text-xs sm:text-sm">@twentytwo_imports</span>
            </a>

            <a
              href="https://wa.me/5511933358701"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-[#D3D3D3] hover:text-white transition-colors group"
            >
              <MessageCircle size={18} className="sm:w-5 sm:h-5 group-hover:scale-110 transition-transform" />
              <span className="text-xs sm:text-sm font-medium">(11) 93335-8701</span>
            </a>
          </div>
        </div>

        <div className="mt-6 sm:mt-8 pt-6 sm:pt-8 border-t border-neutral-800 text-center">
          <p className="text-neutral-500 text-xs sm:text-sm font-light">
            © 2025 Twenty Two. As ruas vestem Twenty Two.
          </p>
        </div>
      </div>
    </footer>
  );
}
