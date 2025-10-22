export default function About() {
  return (
    <section className="py-16 sm:py-20 bg-[#0A0A0A] relative">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="order-2 md:order-1">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-6 tracking-tight">
                NOSSA HISTÓRIA
              </h2>

              <div className="space-y-4 text-neutral-300 text-sm sm:text-base leading-relaxed">
                <p>
                  A <span className="text-white font-bold">Twenty Two</span> nasceu das ruas,
                  do movimento e da paixão por peças autênticas que contam histórias.
                </p>

                <p>
                  Somos mais que uma loja de streetwear. Somos um ponto de encontro
                  para quem vive a cultura urbana de verdade, que valoriza cada detalhe
                  e busca qualidade em marcas icônicas como <span className="text-white">Asics</span>,
                  <span className="text-white"> Nike</span> e <span className="text-white">Polo</span>.
                </p>

                <p>
                  Cada peça que selecionamos passa pelo nosso crivo de autenticidade e estilo.
                  Trabalhamos com importação direta para trazer o que há de melhor no
                  streetwear internacional até você.
                </p>

                <p className="text-[#D3D3D3] font-medium pt-2">
                  Porque nas ruas, o estilo não é opcional - é identidade.
                </p>
              </div>
            </div>

            <div className="order-1 md:order-2">
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <img
                  src="/images/WhatsApp Image 2025-09-19 at 21.17.28 (1).jpeg"
                  alt="Twenty Two Store"
                  className="w-full aspect-square object-cover border border-neutral-800 shadow-2xl"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 sm:p-6">
                  <p className="text-white text-xs sm:text-sm font-light tracking-wider">
                    AUTENTICIDADE EM CADA PEÇA
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
