import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Philosophy() {
  const container = useRef();
  const textRef = useRef();

  useEffect(() => {
    let ctx = gsap.context(() => {
      // Split text reveal effect (word-by-word fade up)
      const words = textRef.current.querySelectorAll('.philosophy-word');
      
      gsap.from(words, {
        scrollTrigger: {
          trigger: container.current,
          start: "top 60%",
        },
        y: 20,
        opacity: 0,
        duration: 0.8,
        stagger: 0.05,
        ease: "power2.out"
      });
    }, container);

    return () => ctx.revert();
  }, []);

  const manifesto1 = "A maioria dos treinadores foca em: apenas contar repetições e entregar planilhas prontas sem alma.".split(' ');
  const manifesto2 = "João Pinheiro foca em: metodologia científica individualizada, análise biomecânica e performance real.".split(' ');

  return (
    <section id="filosofia" ref={container} className="relative py-32 px-6 md:px-16 bg-dark overflow-hidden flex flex-col items-center text-center">
      {/* Background Texture Overlay */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
        <img 
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2940&auto=format&fit=crop" 
          alt="Gym texture" 
          className="w-full h-full object-cover grayscale"
        />
      </div>

      <div className="relative z-10 max-w-5xl" ref={textRef}>
        <div className="mb-12">
          <p className="font-body text-muted text-lg md:text-xl uppercase tracking-[0.2em] mb-4">O Manifesto</p>
          <div className="flex flex-wrap justify-center gap-x-2">
            {manifesto1.map((word, i) => (
              <span key={i} className="philosophy-word inline-block font-body text-white/40 text-2xl md:text-3xl leading-relaxed">
                {word}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-12">
          <div className="flex flex-wrap justify-center gap-x-2">
            {manifesto2.map((word, i) => {
              const isHighlight = ["científica", "individualizada,", "biomecânica", "performance"].includes(word.toLowerCase().replace(/[^a-z]/g, ''));
              return (
                <span 
                  key={i} 
                  className={`philosophy-word inline-block font-drama italic font-bold text-4xl md:text-7xl leading-tight
                    ${isHighlight ? 'text-primary' : 'text-white'}
                  `}
                >
                  {word}
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
