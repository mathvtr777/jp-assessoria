import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Vsl() {
  const containerRef = useRef(null);
  const videoWrapperRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      // Vídeo scale-in animation
      gsap.fromTo(
        videoWrapperRef.current,
        { scale: 0.95, opacity: 0, y: 40 },
        {
          scale: 1,
          opacity: 1,
          y: 0,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 70%",
          }
        }
      );
      
      // Text fade up stagger
      gsap.fromTo(
        ".vsl-text",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "power2.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 75%",
          }
        }
      );
    }, containerRef);
    
    return () => ctx.revert();
  }, []);

  return (
    <section id="depoimentos" ref={containerRef} className="py-24 px-6 md:px-16 bg-background relative overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl aspect-video bg-primary/10 blur-[150px] rounded-full pointer-events-none z-0" />
      
      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <span className="vsl-text font-mono text-primary text-sm uppercase tracking-[0.3em] font-bold mb-4 block">
            // Resultados Comprovados
          </span>
          <h2 className="vsl-text font-heading text-5xl md:text-7xl text-white uppercase leading-none tracking-tight">
            Clientes Que <span className="text-primary italic font-drama">Aprovam</span>
          </h2>
          <p className="vsl-text font-body text-muted text-lg mt-6 max-w-2xl mx-auto leading-relaxed">
            Descubra o que quem já vivenciou o protocolo tem a dizer sobre a transformação real de corpo e performance com a mentoria direcionada de ponta.
          </p>
        </div>

        {/* Video Player Wrapper */}
        <div ref={videoWrapperRef} className="relative w-full aspect-[9/16] sm:aspect-video rounded-[2rem] md:rounded-[3rem] overflow-hidden border border-white/10 shadow-[0_0_50px_rgba(255,122,0,0.15)] bg-[#050505] flex items-center justify-center group">
          <video 
            src="/JP%20ASSESSORIA.mp4" 
            controls
            playsInline
            controlsList="nodownload"
            className="w-full h-full object-contain"
          >
             <p className="text-white">Seu navegador não suporta a tag de vídeo.</p>
          </video>
        </div>
      </div>
    </section>
  );
}
