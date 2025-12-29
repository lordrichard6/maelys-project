import Link from "next/link";
import { ArrowRight, Star, Sparkles, Instagram, MapPin } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen font-sans bg-[url('/bg-gradient.svg')] bg-cover bg-fixed">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="bg-primary/10 p-2 rounded-full">
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-600">
              Maëlys Luís
            </span>
          </div>
          <a
            href="https://www.instagram.com/maelysluis19/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium hover:text-primary transition-colors flex items-center gap-2"
          >
            <Instagram className="w-4 h-4" />
            <span className="hidden sm:inline">Siga-me</span>
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Blobs */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>

        {/* Hero Image Background (Overlay) */}
        <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none">
          {/* Unsplash: Woman Spa Portrait */}
          <img
            src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=2670"
            alt="Background Texture"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="container mx-auto text-center relative z-10 max-w-4xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/50 border border-white/40 mb-8 backdrop-blur-sm animate-fade-in-up">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-foreground/80">Estética Profissional em Gavião</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight animate-fade-in-up animation-delay-100">
            Realce a Sua <br />
            <span className="text-primary bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-600">
              Beleza Natural
            </span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed animate-fade-in-up animation-delay-200">
            Cuidado, elegância e dedicação em cada detalhe.
            Especialista em Unhas de Gel e Depilação para que se sinta confiante todos os dias.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-up animation-delay-300">
            <a
              href="https://www.instagram.com/maelysluis19/"
              target="_blank"
              className="px-8 py-4 bg-primary text-white rounded-full font-medium hover:bg-primary/90 transition-all hover:scale-105 shadow-lg shadow-primary/25 flex items-center gap-2"
            >
              Agendar Marcação <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#services"
              className="px-8 py-4 bg-white/50 backdrop-blur-sm border border-white/60 rounded-full font-medium hover:bg-white/80 transition-all"
            >
              Ver Serviços
            </a>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-white/30 backdrop-blur-sm relative">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Os Meus Serviços</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Tratamentos personalizados pensados para o seu bem-estar e autoestima.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Service Card 1: Unhas de Gel */}
            <div className="glass-card overflow-hidden hover:translate-y-[-5px] transition-transform duration-300 group">
              <div className="h-48 overflow-hidden relative">
                {/* Unsplash: Gel Nails Close Up */}
                <img
                  src="https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&q=80&w=800"
                  alt="Unhas de Gel"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>
              <div className="p-8">
                <div className="mb-4 flex items-center gap-3">
                  <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center text-purple-600">
                    <Star className="w-5 h-5" />
                  </div>
                  <h3 className="text-2xl font-bold">Unhas de Gel</h3>
                </div>
                <p className="text-muted-foreground mb-6">
                  Manicure duradoura com acabamento perfeito. Design personalizado ao seu gosto, desde o clássico ao moderno artística.
                </p>
                <ul className="space-y-2 mb-6 text-sm text-foreground/80">
                  <li className="flex items-center gap-2">✓ Durabilidade superior</li>
                  <li className="flex items-center gap-2">✓ Nail Art personalizada</li>
                  <li className="flex items-center gap-2">✓ Manutenção cuidada</li>
                </ul>
              </div>
            </div>

            {/* Service Card 2: Depilação */}
            <div className="glass-card overflow-hidden hover:translate-y-[-5px] transition-transform duration-300 group">
              <div className="h-48 overflow-hidden relative">
                {/* Unsplash: Spa Aesthetics / Legs Waxing vibe */}
                <img
                  src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=800"
                  alt="Depilação e Cuidados"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>
              <div className="p-8">
                <div className="mb-4 flex items-center gap-3">
                  <div className="w-10 h-10 bg-pink-100 rounded-xl flex items-center justify-center text-pink-600">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <h3 className="text-2xl font-bold">Depilação</h3>
                </div>
                <p className="text-muted-foreground mb-6">
                  Serviço profissional de depilação para uma pele suave e sedosa. Técnicas que garantem conforto e eficácia.
                </p>
                <ul className="space-y-2 mb-6 text-sm text-foreground/80">
                  <li className="flex items-center gap-2">✓ Pele suave por mais tempo</li>
                  <li className="flex items-center gap-2">✓ Produtos de alta qualidade</li>
                  <li className="flex items-center gap-2">✓ Higiene rigorosa</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer / Contact */}
      <footer className="py-20 bg-white/60 relative overflow-hidden text-center z-10">
        <div className="container mx-auto px-6 text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-bold mb-8">Pronta para transformar o seu look?</h2>
          <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            Agende já a sua visita e dedique um momento a si mesma.
          </p>

          <div className="flex flex-col items-center gap-6">
            <a
              href="https://www.instagram.com/maelysluis19/"
              target="_blank"
              className="inline-flex items-center gap-2 px-10 py-4 bg-primary text-white rounded-full font-bold text-lg hover:bg-primary/90 transition-all hover:scale-105 shadow-xl shadow-purple-500/20"
            >
              <Instagram className="w-5 h-5" /> Agendar no Instagram
            </a>

            <div className="flex items-center gap-2 text-muted-foreground mt-8">
              <MapPin className="w-4 h-4" />
              <span>Gavião, Portugal</span>
            </div>
          </div>

          <div className="mt-20 pt-8 border-t border-black/5 text-sm text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} Maëlys Luís. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>

    </div>
  );
}
