import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const container = useRef();
  
  useEffect(() => {
    let ctx = gsap.context(() => {
      // Split fade up logic for main headline
      gsap.from(".hero-text", {
        y: 60,
        opacity: 0,
        duration: 1.2,
        stagger: 0.15,
        ease: "power3.out",
        delay: 0.2
      });
      
      gsap.from(".hero-cta", {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        delay: 0.8
      });
    }, container);
    
    return () => ctx.revert();
  }, []);

  return (
    <section ref={container} className="relative h-[100dvh] w-full flex flex-col justify-end pb-24 px-6 md:px-16 overflow-hidden">
      {/* Background Image & Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2940&auto=format&fit=crop" 
          alt="Athlete training" 
          className="w-full h-full object-cover object-center"
        />
        {/* Strong Primary to Black Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-primary/20 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl w-full">
        <div className="flex flex-col">
          <h1 className="flex flex-col tracking-tight">
            <span className="hero-text font-heading text-4xl md:text-6xl text-primary md:mb-[-1rem]">TRANSFORME SEU</span>
            <span className="hero-text font-drama italic font-bold text-7xl md:text-[140px] text-white leading-none">corpo.</span>
          </h1>
          
          <p className="hero-text font-body text-white/80 text-lg md:text-xl max-w-lg mt-6 mb-8 font-light">
            Metodologia individualizada e baseada em ciência para hipertrofia e emagrecimento definitivo.
          </p>

          <div className="hero-cta">
            <a 
              href="https://wa.me/5511945552989?text=Ol%C3%A1!%20Quero%20transformar%20meu%20corpo%20com%20sua%20assessoria!"
              target="_blank"
              rel="noopener noreferrer"
              className="magnetic-button inline-flex items-center justify-center bg-accent text-background font-bold text-lg px-8 py-4 rounded-[2rem] hover:scale-[1.03]"
              style={{ transitionTimingFunction: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)' }}
            >
              <span className="relative z-10">Iniciar Transformação</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
