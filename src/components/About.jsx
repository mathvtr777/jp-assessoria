import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, Target, Zap } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const containerRef = useRef(null);
  const imageRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Image reveal
      gsap.fromTo(imageRef.current, 
        { scale: 1.1, filter: 'grayscale(100%) blur(10px)', opacity: 0 },
        { 
          scale: 1, 
          filter: 'grayscale(0%) blur(0px)', 
          opacity: 1,
          duration: 1.5,
          ease: "power2.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 70%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Content fade up
      gsap.fromTo(contentRef.current.children,
        { y: 50, opacity: 0 },
        { 
          y: 0, 
          opacity: 1,
          duration: 0.8,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 60%",
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const stats = [
    { icon: <Award size={24} />, title: "ESPECIALISTA", desc: "Hipertrofia & Ciência" },
    { icon: <Target size={24} />, title: "FOCO", desc: "Emagrecimento Real" },
    { icon: <Zap size={24} />, title: "MÉTODO", desc: "100% Individualizado" }
  ];

  return (
    <section id="sobre" ref={containerRef} className="py-24 px-6 md:px-16 bg-[#0E0E0E] relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 blur-[120px] -z-10" />
      
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
        {/* Professional Photo */}
        <div className="lg:w-1/2 relative">
          <div className="relative z-10 rounded-[3rem] overflow-hidden border border-white/10 aspect-[4/5] md:aspect-[3/4]">
            <img 
              ref={imageRef}
              src="https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=2574&auto=format&fit=crop" 
              alt="João Pinheiro - Personal Trainer" 
              className="w-full h-full object-cover"
            />
          </div>
          {/* Accent Box */}
          <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/20 backdrop-blur-3xl rounded-3xl -z-10 border border-primary/20" />
        </div>

        {/* Content */}
        <div ref={contentRef} className="lg:w-1/2">
          <span className="font-mono text-primary text-xs uppercase tracking-[0.3em] font-bold mb-4 block">Professional Authority</span>
          <h2 className="font-heading text-5xl md:text-7xl text-white mb-8 leading-none tracking-tighter uppercase">
            João <span className="text-primary italic">Pinheiro</span>
          </h2>
          
          <div className="space-y-6 mb-12">
            <p className="font-body text-muted text-lg md:text-xl leading-relaxed">
              O treinador que caminha com você rumo aos resultados reais. Minha missão é traduzir a ciência do esporte em protocolos práticos que se adaptam à sua rotina, garantindo hipertrofia e emagrecimento definitivo.
            </p>
            <p className="font-body text-muted leading-relaxed">
              Com foco total na biomecânica e na periodização de elite, entrego muito mais que um treino: entrego a liberdade de transformar seu corpo com consciência e estratégia.
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {stats.map((s, i) => (
              <div key={i} className="group">
                <div className="text-primary mb-3 bg-primary/10 w-fit p-3 rounded-2xl group-hover:bg-primary group-hover:text-black transition-all duration-500">
                  {s.icon}
                </div>
                <h4 className="text-white font-heading text-xl mb-1 uppercase">{s.title}</h4>
                <p className="text-muted text-xs font-mono uppercase tracking-widest">{s.desc}</p>
              </div>
            ))}
          </div>

          {/* Signature/CTA */}
          <div className="mt-16 flex items-center gap-6">
            <div className="h-[1px] w-12 bg-primary/30" />
            <p className="font-serif italic text-white/50 text-xl tracking-tight">JP Assessoria Esportiva</p>
          </div>
        </div>
      </div>
    </section>
  );
}
