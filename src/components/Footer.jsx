import React from 'react';
import { Instagram, Youtube, Phone } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-20 bg-dark rounded-t-[4rem] px-6 md:px-16 pt-24 pb-12 border-t border-white/5 relative z-10">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="md:col-span-2">
            <h2 className="font-heading text-4xl text-white mb-6">JP<span className="text-primary italic">ASSESSORIA</span></h2>
            <p className="font-body text-muted max-w-sm mb-8 leading-relaxed">
              O treinador que caminha com você rumo aos resultados reais. Ciência, estratégia e performance em um só lugar.
            </p>
            <div className="flex gap-4">
              <a href="https://www.instagram.com/joaopinheiropersonal" target="_blank" className="p-3 bg-surface rounded-full border border-white/5 hover:bg-primary hover:text-black transition-all duration-300">
                <Instagram size={20} />
              </a>
              <a href="#" className="p-3 bg-surface rounded-full border border-white/5 hover:bg-primary hover:text-black transition-all duration-300">
                <Youtube size={20} />
              </a>
              <a href="https://wa.me/5511945552989" className="p-3 bg-surface rounded-full border border-white/5 hover:bg-primary hover:text-black transition-all duration-300">
                <Phone size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-heading text-lg text-white mb-6 uppercase tracking-widest">Navegação</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-muted hover:text-primary transition-colors">Início</a></li>
              <li><a href="#metodo" className="text-muted hover:text-primary transition-colors">Metodologia</a></li>
              <li><a href="#filosofia" className="text-muted hover:text-primary transition-colors">Manifesto</a></li>
              <li><a href="#planos" className="text-muted hover:text-primary transition-colors">Planos</a></li>
            </ul>
          </div>

          <div>
             <div className="p-6 bg-surface rounded-3xl border border-white/5">
                <div className="flex items-center gap-2 mb-4">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                  </span>
                  <span className="font-mono text-[10px] uppercase text-green-500 tracking-tighter">System Operational</span>
                </div>
                <p className="font-mono text-[10px] text-muted leading-tight">
                  Status: ATENDENDO NO BRASIL E EXTERIOR VAGAS PARA PERSONAL DISPONÍVEIS SOB CONSULTA.
                </p>
             </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="font-body text-xs text-white/30 truncate">
            &copy; {currentYear} JP ASSESSORIA. TODOS OS DIREITOS RESERVADOS.
          </p>
          <div className="flex gap-8 text-[10px] font-mono text-white/20 uppercase tracking-widest">
            <span className="hover:text-white transition-colors cursor-pointer">Privacy Protocol</span>
            <span className="hover:text-white transition-colors cursor-pointer">Terms of Service</span>
            <span className="text-muted">Desenvolvido por GL Sites</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
