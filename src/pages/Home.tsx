import { Instagram, Send, X, Loader2 } from 'lucide-react';
import { useState } from 'react';
import { sendPhoneCapture } from '../services/sheetmonkey';

interface HomeProps {
  onNavigate: () => void;
}

export default function Home({ onNavigate }: HomeProps) {
  const [phone, setPhone] = useState('');
  const [showPopup, setShowPopup] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const formatPhoneNumber = (value: string) => {
    const numbers = value.replace(/\D/g, '');

    if (numbers.length <= 2) {
      return numbers;
    } else if (numbers.length <= 7) {
      return `(${numbers.slice(0, 2)}) ${numbers.slice(2)}`;
    } else if (numbers.length <= 11) {
      return `(${numbers.slice(0, 2)}) ${numbers.slice(2, 7)}-${numbers.slice(7)}`;
    }
    return `(${numbers.slice(0, 2)}) ${numbers.slice(2, 7)}-${numbers.slice(7, 11)}`;
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhoneNumber(e.target.value);
    setPhone(formatted);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    if (phone.replace(/\D/g, '').length >= 10) {
      setIsSubmitting(true);

      try {
        const result = await sendPhoneCapture(phone);

        if (result.success) {
          setShowPopup(true);
          setPhone('');

          setTimeout(() => {
            setShowPopup(false);
          }, 3000);
        } else {
          setSubmitError('Erro ao enviar. Tente novamente.');
        }
      } catch (error) {
        console.error('Erro ao enviar telefone:', error);
        setSubmitError('Erro ao enviar. Tente novamente.');
      } finally {
        setIsSubmitting(false);
      }
    }
  };
  return (
    <div className="relative min-h-screen overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('/images/backgroundimg.jpeg')`,
        }}
      />

      <div className="absolute inset-0 bg-black/50" />

      <header className="fixed top-0 left-0 right-0 z-50 bg-black/30 backdrop-blur-md border-b border-white/10">
        <div className="container mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between">
          <img
            src="/images/logo.png"
            alt="Twenty Two"
            className="h-10 w-10 sm:h-12 sm:w-12 object-contain"
          />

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
        <img
          src="/images/logo.png"
          alt="Twenty Two Logo"
          className="w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 lg:w-72 lg:h-72 object-contain mb-8 sm:mb-12 drop-shadow-2xl"
        />

        <div className="w-full max-w-md mx-auto mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl md:text-4xl text-white tracking-wider uppercase drop-shadow-lg leading-tight" style={{ fontFamily: 'Oswald, sans-serif', fontWeight: 300 }}>
            As ruas vestem twenty two
          </h1>
        </div>

        <form onSubmit={handleSubmit} className="w-full max-w-md mx-auto">
          <div className="relative">
            <input
              type="tel"
              value={phone}
              onChange={handlePhoneChange}
              placeholder="Digite seu telefone"
              maxLength={15}
              disabled={isSubmitting}
              className="w-full pl-6 pr-14 sm:pl-8 sm:pr-16 py-3 sm:py-4 bg-transparent text-white text-base sm:text-lg font-medium text-center placeholder:text-white/60 border-2 border-white rounded-lg focus:border-white focus:outline-none transition-all duration-300 disabled:opacity-50"
              style={{ fontFamily: 'Work Sans, sans-serif' }}
              required
            />
            <button
              type="submit"
              disabled={isSubmitting}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-2 sm:p-2.5 text-white hover:text-white/80 transition-colors rounded-md disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label="Enviar"
            >
              {isSubmitting ? (
                <Loader2 size={20} className="sm:w-6 sm:h-6 animate-spin" />
              ) : (
                <Send size={20} className="sm:w-6 sm:h-6" />
              )}
            </button>
          </div>
          {submitError && (
            <div className="mt-2 p-2 bg-red-500/20 border border-red-500/50 text-red-200 text-sm rounded text-center">
              {submitError}
            </div>
          )}
        </form>
      </div>

      {showPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/60 backdrop-blur-sm">
          <div className="relative bg-white rounded-lg shadow-2xl max-w-md w-full p-6 sm:p-8 animate-fade-in">
            <button
              onClick={() => setShowPopup(false)}
              className="absolute top-4 right-4 text-neutral-600 hover:text-black transition-colors"
              aria-label="Fechar"
            >
              <X size={24} />
            </button>

            <div className="text-center">
              <div className="mb-4 flex justify-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                  <Send size={32} className="text-green-600" />
                </div>
              </div>

              <h2 className="text-2xl font-bold text-black mb-3" style={{ fontFamily: 'Oswald, sans-serif' }}>
                Sucesso!
              </h2>

              <p className="text-neutral-700 text-base" style={{ fontFamily: 'Work Sans, sans-serif' }}>
                Você será notificado sobre as novidades da Twenty Two Imports!
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
