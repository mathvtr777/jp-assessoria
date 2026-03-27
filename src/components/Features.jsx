import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Activity, Dumbbell, Flame, CheckCircle2, ChevronRight, MousePointer2 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// Shuffler Component
const DiagnosticsShuffler = () => {
  const [items, setItems] = useState([
    { id: 1, title: 'Hipertrofia', desc: 'Máximo volume muscular', color: 'text-primary' },
    { id: 2, title: 'Emagrecimento', desc: 'Perda de gordura acelerada', color: 'text-accent' },
    { id: 3, title: 'Performance', desc: 'Força e resistência atlética', color: 'text-white' }
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setItems(prev => {
        const newItems = [...prev];
        const last = newItems.pop();
        newItems.unshift(last);
        return newItems;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-surface rounded-[2rem] p-8 border border-white/5 shadow-2xl relative overflow-hidden flex flex-col justify-between h-80">
      <div>
        <div className="flex items-center gap-2 mb-6">
          <Activity size={20} className="text-primary" />
          <h3 className="font-heading tracking-widest text-xl text-white">OBJETIVOS</h3>
        </div>
        <p className="font-body text-sm text-textMuted leading-relaxed">
          Treino periodizado e focado na sua meta anatômica, garantindo resultados reais.
        </p>
      </div>

      <div className="relative h-24 mt-4 perspective-[1000px]">
        {items.map((item, index) => {
          const isTop = index === 0;
          return (
            <div 
              key={item.id}
              className={`absolute left-0 w-full p-4 rounded-2xl border border-white/10 flex items-center justify-between transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)]
                ${isTop ? 'bg-surface-2 opacity-100 z-30 translate-y-0 scale-100' : 
                  index === 1 ? 'bg-background opacity-60 z-20 translate-y-4 scale-95' : 
                  'bg-background opacity-0 z-10 translate-y-8 scale-90'}`}
              style={{ top: 0 }}
            >
              <div>
                <span className={`font-heading text-lg tracking-wider ${item.color}`}>{item.title}</span>
                <p className="font-body text-xs text-textMuted mt-1">{item.desc}</p>
              </div>
              <ChevronRight size={16} className={item.color} />
            </div>
          )
        })}
      </div>
    </div>
  );
};

// Typewriter Component
const TelemetryTypewriter = () => {
  const messages = [
    "Analisando execução dos movimentos...",
    "Corrigindo postura via análise de vídeo...",
    "Prevenindo lesão articular...",
    "Maximizando recrutamento muscular..."
  ];
  
  const [currentMsgIndex, setCurrentMsgIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [blink, setBlink] = useState(true);

  useEffect(() => {
    const cursorInterval = setInterval(() => setBlink(b => !b), 500);
    return () => clearInterval(cursorInterval);
  }, []);

  useEffect(() => {
    const fullText = messages[currentMsgIndex];
    let typingSpeed = isDeleting ? 30 : 60;
    
    if (!isDeleting && text === fullText) {
      setTimeout(() => setIsDeleting(true), 2000);
      return;
    } else if (isDeleting && text === "") {
      setIsDeleting(false);
      setCurrentMsgIndex((prev) => (prev + 1) % messages.length);
      return;
    }
    
    const timeout = setTimeout(() => {
      setText(prev => 
        isDeleting ? prev.substring(0, prev.length - 1) : fullText.substring(0, prev.length + 1)
      );
    }, typingSpeed);
    
    return () => clearTimeout(timeout);
  }, [text, isDeleting, currentMsgIndex, messages]);

  return (
    <div className="bg-surface rounded-[2rem] p-8 border border-white/5 shadow-2xl relative overflow-hidden flex flex-col justify-between h-80">
      <div className="absolute top-0 right-0 p-6 flex items-center gap-2">
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
        </span>
        <span className="font-mono text-[10px] uppercase text-primary tracking-widest">Live Feed</span>
      </div>

      <div>
        <div className="flex items-center gap-2 mb-6">
          <Dumbbell size={20} className="text-white" />
          <h3 className="font-heading tracking-widest text-xl text-white">EXECUÇÃO</h3>
        </div>
        <p className="font-body text-sm text-textMuted leading-relaxed">
          Acabe com a insegurança. Vídeos didáticos da execução para maximizar resultados.
        </p>
      </div>

      <div className="mt-auto bg-background p-4 rounded-xl border border-white/5">
        <p className="font-mono text-sm text-white/90 min-h-[40px]">
          &gt; {text}<span className={`text-accent ${blink ? 'opacity-100' : 'opacity-0'}`}>_</span>
        </p>
      </div>
    </div>
  );
};

// Scheduler Component
const ProtocolScheduler = () => {
  const days = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];
  const activeDays = [1, 2, 4, 5]; // Segunda, Terça, Quinta, Sexta
  
  const container = useRef();
  const cursorRef = useRef();

  useEffect(() => {
    let ctx = gsap.context(() => {
      // Loop the cursor animation sequence
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 1 });
      
      tl.to(cursorRef.current, { x: 85, y: -25, duration: 1, ease: 'power2.inOut' }) // Mover para T
        .to(cursorRef.current, { scale: 0.8, duration: 0.1, yoyo: true, repeat: 1 }) // Clique
        .to('.cell-2', { backgroundColor: '#FF7A00', color: '#000', duration: 0.2 }, '-=0.1')
        .to(cursorRef.current, { x: 195, y: 35, duration: 1, ease: 'power2.inOut', delay: 0.5 }) // Mover para Save
        .to(cursorRef.current, { scale: 0.8, duration: 0.1, yoyo: true, repeat: 1 }) // Clique
        .to('.btn-save', { backgroundColor: '#F5C518', color: '#000', duration: 0.2 }, '-=0.1')
        .to(cursorRef.current, { opacity: 0, duration: 0.5, delay: 0.5 })
        .to('.cell-2', { backgroundColor: 'transparent', color: '#888', duration: 0 }, '+=0')
        .to('.btn-save', { backgroundColor: 'transparent', color: '#888', duration: 0 }, '+=0')
        .set(cursorRef.current, { x: 0, y: 0, opacity: 1 });

    }, container);
    
    return () => ctx.revert();
  }, []);

  return (
    <div ref={container} className="bg-surface rounded-[2rem] p-8 border border-white/5 shadow-2xl relative overflow-hidden flex flex-col justify-between h-80">
      <div>
        <div className="flex items-center gap-2 mb-6">
          <Flame size={20} className="text-accent" />
          <h3 className="font-heading tracking-widest text-xl text-white">MÉTODO FIT</h3>
        </div>
        <p className="font-body text-sm text-textMuted leading-relaxed">
          Tudo na palma da mão pelo app mFit. Seu plano, sua evolução diária.
        </p>
      </div>

      <div className="mt-8 relative">
        <div className="grid grid-cols-7 gap-1">
          {days.map((day, i) => (
            <div 
              key={i} 
              className={`cell-${i} flex items-center justify-center h-10 rounded-lg text-xs font-mono border border-white/5
                ${activeDays.includes(i) && i !== 2 ? 'bg-primary text-black' : 'text-textMuted bg-background'}
              `}
            >
              {day}
            </div>
          ))}
        </div>
        
        <div className="flex justify-end mt-4">
          <div className="btn-save px-4 py-1.5 rounded-full border border-white/10 text-xs font-mono text-textMuted transition-colors">
            SALVAR TREINO
          </div>
        </div>

        {/* Animated SVG Cursor */}
        <div ref={cursorRef} className="absolute left-2 bottom-6 z-20" style={{ filter: 'drop-shadow(0 4px 4px rgba(0,0,0,0.5))' }}>
          <MousePointer2 size={24} className="text-white fill-white/20" />
        </div>
      </div>
    </div>
  );
};

export default function Features() {
  const container = useRef();

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from('.feature-card', {
        scrollTrigger: {
          trigger: container.current,
          start: "top 75%",
        },
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out"
      });
    }, container);
    return () => ctx.revert();
  }, []);

  return (
    <section id="metodo" ref={container} className="py-24 px-6 md:px-16 bg-background relative z-10">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <h2 className="font-heading text-4xl md:text-5xl text-white mb-4">METODOLOGIA <span className="text-primary">CERTA</span></h2>
          <p className="font-body text-textMuted max-w-xl text-lg">
            O problema não é falta de motivação, é falta de um método que funcione para você.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="feature-card"><DiagnosticsShuffler /></div>
          <div className="feature-card"><TelemetryTypewriter /></div>
          <div className="feature-card"><ProtocolScheduler /></div>
        </div>
      </div>
    </section>
  );
}
