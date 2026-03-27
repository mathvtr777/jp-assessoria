import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
      <nav 
        className={`pointer-events-auto rounded-[3rem] transition-all duration-500 ease-out flex items-center justify-between px-6 py-3
        ${scrolled ? 'glass-pill bg-background/60 w-full max-w-4xl border-white/10' : 'bg-transparent w-full border-transparent'}
      `}>
        {/* Logo */}
        <div className="flex items-center">
          <span className="font-heading text-xl tracking-wider text-white">JP<span className="text-primary">ASSESSORIA</span></span>
        </div>

        {/* Links (Desktop) */}
        <div className="hidden md:flex items-center gap-8 px-8 py-4">
          <a href="#metodo" className="nav-link text-xs uppercase tracking-widest font-bold text-muted hover:text-primary transition-colors">Método</a>
          <a href="#sobre" className="nav-link text-xs uppercase tracking-widest font-bold text-muted hover:text-primary transition-colors">Sobre</a>
          <a href="#filosofia" className="nav-link text-xs uppercase tracking-widest font-bold text-muted hover:text-primary transition-colors">Filosofia</a>
          <a href="#planos" className="nav-link text-xs uppercase tracking-widest font-bold text-muted hover:text-primary transition-colors">Planos</a>
        </div>

        {/* CTA */}
        <div>
          <a 
            href="https://wa.me/5511945552989?text=Ol%C3%A1!%20Gostaria%20de%20saber%20mais%20sobre%20a%20assessoria" 
            target="_blank" 
            rel="noopener noreferrer"
            className="magnetic-button inline-block bg-accent text-background font-bold px-6 py-2.5 rounded-[2rem] text-sm hover:scale-[1.03]"
            style={{ transitionTimingFunction: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)' }}
          >
            <span className="relative z-10">Começar Agora</span>
          </a>
        </div>
      </nav>
    </div>
  );
}
