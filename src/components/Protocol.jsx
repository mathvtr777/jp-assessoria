import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Protocol() {
  const container = useRef();

  useEffect(() => {
    let ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.protocol-card');
      
      cards.forEach((card, i) => {
        if (i === cards.length - 1) return; // Last card doesn't need to pin

        ScrollTrigger.create({
          trigger: card,
          start: "top top",
          pin: true,
          pinSpacing: false,
          endTrigger: container.current,
          end: "bottom bottom",
          scrub: true,
          onUpdate: (self) => {
            // Scale and blur effect on previous card
            gsap.to(card, {
              scale: 0.95 - (self.progress * 0.05),
              filter: `blur(${self.progress * 10}px)`,
              opacity: 1 - (self.progress * 0.5),
              duration: 0.1,
              overwrite: 'auto'
            });
          }
        });
      });
    }, container);

    return () => ctx.revert();
  }, []);

  const protocols = [
    {
      id: "01",
      subtitle: "TREINO INDIVIDUALIZADO",
      title: "TREINO PERSONALIZADO E PERIODIZADOS",
      desc: "Eu elaboro cada etapa do seu programa de acordo com o que há de mais atual em estudos científicos e práticas validadas. Assim, você garante resultados consistentes em hipertrofia, emagrecimento, reabilitação e desempenho - tudo cuidadosamente planejado para se ajustar ao seu ritmo de evolução.",
      animation: (
        <div className="relative w-full aspect-square max-w-[280px] md:max-w-sm mx-auto flex items-center justify-center">
          {/* Decorative Background */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-primary/20 blur-[80px] rounded-full" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-accent/20 blur-[60px] rounded-full mix-blend-overlay" />
          
          {/* Image */}
          <img 
            src="/app-treino.png" 
            alt="Aplicativo de Treino"
            className="relative z-10 w-[140%] md:w-[150%] max-w-none object-contain drop-shadow-2xl animate-float"
          />
        </div>
      )
    },
    {
      id: "02",
      subtitle: "EXECUÇÃO CORRETA",
      title: "EXECUÇÃO CORRETA ATRAVÉS DE VÍDEOS",
      desc: "Acabe com a insegurança na hora de treinar. Eu disponibilizo vídeos didáticos da execução de cada exercício, para maximizar resultados e prevenir lesões.",
      animation: (
        <div className="relative w-full aspect-square max-w-[280px] md:max-w-sm mx-auto flex items-center justify-center">
          {/* Decorative Background */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-primary/20 blur-[80px] rounded-full" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-accent/20 blur-[60px] rounded-full mix-blend-overlay" />
          
          {/* Image */}
          <img 
            src="/02aba.png" 
            alt="Execução Correta em Vídeos"
            className="relative z-10 w-[140%] md:w-[150%] max-w-none object-contain drop-shadow-2xl animate-float"
            style={{ animationDelay: '1s' }}
          />
        </div>
      )
    },
    {
      id: "03",
      subtitle: "SUPORTE CONTÍNUO",
      title: "SUPORTE PRÓXIMO E ATUALIZAÇÕES QUINZENAIS",
      desc: "WhatsApp disponível para tirar dúvidas sobre sua dieta ou treinos. A cada 15 dias entro em contato para pedir atualização do seu físico e avaliar seu progresso, fazendo os devidos ajustes imediatos no seu plano.",
      animation: (
        <div className="relative w-full aspect-square max-w-[280px] md:max-w-sm mx-auto flex items-center justify-center">
          {/* Decorative Background */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-primary/20 blur-[80px] rounded-full" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-accent/20 blur-[60px] rounded-full mix-blend-overlay" />
          
          {/* Image */}
          <img 
            src="/03aba.png" 
            alt="Suporte Próximo e Atualizações"
            className="relative z-10 w-[140%] md:w-[150%] max-w-none object-contain drop-shadow-2xl animate-float"
            style={{ animationDelay: '2s' }}
          />
        </div>
      )
    },
    {
      id: "04",
      subtitle: "DIETA PARA SEU OBJETIVO",
      title: "DIETA PENSADA PARA ALCANÇAR SEU OBJETIVO",
      desc: "Você receberá um plano alimentar para seu objetivo, e assim saberá exatamente o que comer.",
      animation: (
        <div className="relative w-full aspect-square max-w-[280px] md:max-w-sm mx-auto flex items-center justify-center">
          {/* Decorative Background */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-primary/20 blur-[80px] rounded-full" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-accent/20 blur-[60px] rounded-full mix-blend-overlay" />
          
          {/* Image */}
          <img 
            src="/04aba.png" 
            alt="Dieta para alcançar seu objetivo"
            className="relative z-10 w-[140%] md:w-[150%] max-w-none object-contain drop-shadow-2xl animate-float"
            style={{ animationDelay: '3s' }}
          />
        </div>
      )
    }
  ];

  return (
    <section ref={container} className="relative z-20 bg-background">
      {protocols.map((step, i) => (
        <div 
          key={i} 
          className="protocol-card min-h-[100dvh] flex items-center justify-center bg-background px-6 py-20 relative"
        >
          <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="font-mono text-primary text-xl tracking-tighter mb-4 block">// {step.id} - {step.subtitle}</span>
              <h2 className="font-heading text-5xl md:text-7xl text-white mb-6 uppercase leading-tight">{step.title}</h2>
              <p className="font-body text-muted text-lg md:text-xl max-w-md">
                {step.desc}
              </p>
            </div>
            <div className="flex justify-center md:justify-end">
              {step.animation}
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}
