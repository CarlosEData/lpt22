import { useState, FormEvent } from 'react';
import { MessageCircle, Send, Loader2 } from 'lucide-react';
import { sendContactForm } from '../services/sheetmonkey';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    nome: '',
    telefone: '',
    produto: '',
    mensagem: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const result = await sendContactForm(formData);

      if (result.success) {
        const message = `*Nova Mensagem - Twenty Two*%0A%0A*Nome:* ${formData.nome}%0A*Telefone:* ${formData.telefone}%0A*Produto de Interesse:* ${formData.produto}%0A*Mensagem:* ${formData.mensagem}`;

        window.open(
          `https://wa.me/5511933358701?text=${message}`,
          '_blank'
        );

        setFormData({ nome: '', telefone: '', produto: '', mensagem: '' });
      } else {
        setSubmitError('Erro ao enviar dados. Tente novamente.');
      }
    } catch (error) {
      console.error('Erro ao enviar formulário:', error);
      setSubmitError('Erro ao enviar dados. Tente novamente.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="w-full max-w-2xl mx-auto bg-black/50 backdrop-blur-sm border border-neutral-800 p-6 sm:p-8 md:p-10">
      <div className="text-center mb-6 sm:mb-8">
        <div className="inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 bg-white/10 rounded-full mb-3 sm:mb-4">
          <MessageCircle size={24} className="sm:w-8 sm:h-8 text-white" />
        </div>
        <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2">
          ENTRE EM CONTATO
        </h3>
        <p className="text-neutral-400 text-sm sm:text-base">
          Preencha o formulário e fale conosco pelo WhatsApp
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
        <div>
          <label htmlFor="nome" className="block text-sm font-medium text-[#D3D3D3] mb-2">
            Nome *
          </label>
          <input
            type="text"
            id="nome"
            name="nome"
            required
            value={formData.nome}
            onChange={handleChange}
            className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-[#0A0A0A] border border-neutral-700 text-white placeholder-neutral-500 focus:outline-none focus:border-white transition-colors text-sm sm:text-base"
            placeholder="Seu nome completo"
          />
        </div>

        <div>
          <label htmlFor="telefone" className="block text-sm font-medium text-[#D3D3D3] mb-2">
            Telefone *
          </label>
          <input
            type="tel"
            id="telefone"
            name="telefone"
            required
            value={formData.telefone}
            onChange={handleChange}
            className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-[#0A0A0A] border border-neutral-700 text-white placeholder-neutral-500 focus:outline-none focus:border-white transition-colors text-sm sm:text-base"
            placeholder="(11) 99999-9999"
          />
        </div>

        <div>
          <label htmlFor="produto" className="block text-sm font-medium text-[#D3D3D3] mb-2">
            Produto de Interesse *
          </label>
          <select
            id="produto"
            name="produto"
            required
            value={formData.produto}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-[#0A0A0A] border border-neutral-700 text-white focus:outline-none focus:border-white transition-colors"
          >
            <option value="">Selecione um produto</option>
            <option value="Asics Sneakers">Asics Sneakers</option>
            <option value="Polo Tokyo">Polo Tokyo</option>
            <option value="Nike Tracksuit">Nike Tracksuit</option>
            <option value="Asics White">Asics White</option>
            <option value="Outro">Outro</option>
          </select>
        </div>

        <div>
          <label htmlFor="mensagem" className="block text-sm font-medium text-[#D3D3D3] mb-2">
            Mensagem *
          </label>
          <textarea
            id="mensagem"
            name="mensagem"
            required
            rows={4}
            value={formData.mensagem}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-[#0A0A0A] border border-neutral-700 text-white placeholder-neutral-500 focus:outline-none focus:border-white transition-colors resize-none"
            placeholder="Digite sua mensagem..."
          />
        </div>

        {submitError && (
          <div className="p-3 bg-red-500/20 border border-red-500/50 text-red-200 text-sm rounded">
            {submitError}
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full group inline-flex items-center justify-center gap-2 sm:gap-3 bg-white text-[#0A0A0A] px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg font-bold tracking-wide hover:bg-[#D3D3D3] transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
        >
          {isSubmitting ? (
            <>
              <Loader2 size={20} className="sm:w-6 sm:h-6 animate-spin" />
              ENVIANDO...
            </>
          ) : (
            <>
              <Send size={20} className="sm:w-6 sm:h-6 group-hover:translate-x-1 transition-transform" />
              ENVIAR MENSAGEM
            </>
          )}
        </button>
      </form>
    </div>
  );
}
