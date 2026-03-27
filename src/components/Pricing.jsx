import React from 'react';
import { CheckCircle2, ChevronRight, MapPin } from 'lucide-react';

const PricingCard = ({ title, months, price, active, features, link, ctaText = "Quero Contratar" }) => (
  <div className={`relative group p-8 rounded-[2.5rem] border transition-all duration-500 hover:scale-[1.02] flex flex-col h-full
    ${active 
      ? 'bg-primary border-primary shadow-[0_0_40px_rgba(255,122,0,0.2)]' 
      : 'bg-surface border-white/5 hover:border-white/10'}
  `}>
    {active && (
      <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-accent text-background text-[10px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-full z-10">
        RECOMENDADO
      </div>
    )}

    <div className="mb-8">
      <h3 className={`font-heading text-3xl mb-1 ${active ? 'text-black' : 'text-white'}`}>{title}</h3>
      <p className={`font-mono text-[10px] uppercase tracking-widest ${active ? 'text-black/60' : 'text-muted'}`}>{months}</p>
    </div>

    <div className="mb-8">
      <span className={`text-sm font-medium ${active ? 'text-black/60' : 'text-muted'}`}>R$</span>
      <span className={`text-6xl font-heading ml-1 ${active ? 'text-black' : 'text-white'}`}>{price}</span>
      <span className={`text-sm font-medium ${active ? 'text-black/60' : 'text-muted'}`}>,00</span>
    </div>

    <ul className="space-y-4 mb-10 flex-grow">
      {features.map((f, i) => (
        <li key={i} className={`flex items-start gap-3 text-sm font-medium ${active ? 'text-black/80' : 'text-textMuted'}`}>
          <CheckCircle2 size={18} className={active ? 'text-black' : 'text-primary'} />
          {f}
        </li>
      ))}
    </ul>

    <a 
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className={`magnetic-button w-full py-4 rounded-full font-bold text-center transition-all flex items-center justify-center gap-2
        ${active 
          ? 'bg-accent text-black shadow-lg' 
          : 'bg-white/5 text-white hover:bg-white/10 border border-white/5'}
      `}
    >
      {ctaText}
      <ChevronRight size={18} />
    </a>
  </div>
);

export default function Pricing() {
  const commonFeatures = [
    "Suporte via WhatsApp",
    "Treino personalizado",
    "Plano Nutricional de Brinde",
    "Atualização Mensal"
  ];

  const onlinePlans = [
    {
      title: "BIMESTRAL",
      months: "8 semanas (2 meses)",
      price: "400",
      features: commonFeatures,
      link: "https://wa.me/5511945552989?text=Ol%C3%A1!%20Tenho%20interesse%20no%20plano%20bimestral"
    },
    {
      title: "QUADRIMESTRAL",
      months: "16 semanas (4 meses)",
      price: "760",
      active: true,
      features: commonFeatures,
      link: "https://wa.me/5511945552989?text=Ol%C3%A1!%20Tenho%20interesse%20no%20plano%20quadrimestral"
    },
    {
      title: "SEMESTRAL",
      months: "24 semanas (6 meses)",
      price: "1080",
      features: commonFeatures,
      link: "https://wa.me/5511945552989?text=Ol%C3%A1!%20Tenho%20interesse%20no%20plano%20semestral"
    },
    {
      title: "08 MESES",
      months: "32 semanas",
      price: "1360",
      features: commonFeatures,
      link: "https://wa.me/5511945552989?text=Ol%C3%A1!%20Tenho%20interesse%20no%20plano%20de%208%20meses"
    },
    {
      title: "10 MESES",
      months: "40 semanas",
      price: "1600",
      features: commonFeatures,
      link: "https://wa.me/5511945552989?text=Ol%C3%A1!%20Tenho%20interesse%20no%20plano%20de%2010%20meses"
    },
    {
      title: "ANUAL",
      months: "48 semanas (12 meses)",
      price: "1800",
      features: commonFeatures,
      link: "https://wa.me/5511945552989?text=Ol%C3%A1!%20Tenho%20interesse%20no%20plano%20anual"
    }
  ];

  return (
    <section id="planos" className="py-24 px-6 md:px-16 bg-background relative z-10">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl md:text-6xl text-white mb-6 uppercase tracking-tighter">
            Acompanhamento <span className="text-primary italic">Online</span>
          </h2>
          <p className="font-body text-textMuted max-w-2xl mx-auto text-lg leading-relaxed">
            Escolha o período ideal para sua transformação. Metodologia personalizada com suporte contínuo.
          </p>
        </div>

        {/* Online Plans Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          {onlinePlans.map((p, i) => <PricingCard key={i} {...p} />)}
        </div>

        {/* Personal Trainer Special Section */}
        <div className="mb-24">
          <div className="bg-surface rounded-[3.5rem] border border-white/5 overflow-hidden flex flex-col lg:flex-row shadow-2xl">
            <div className="lg:w-1/2 p-12 flex flex-col justify-center">
              <div className="flex items-center gap-2 mb-6 text-accent">
                <MapPin size={24} />
                <span className="font-mono text-xs uppercase tracking-widest font-bold">Atendimento Presencial</span>
              </div>
              <h3 className="font-heading text-4xl md:text-6xl text-white mb-6 leading-none">
                PERSONAL <span className="text-primary">TRAINER</span>
              </h3>
              <p className="font-body text-textMuted text-lg mb-8 leading-relaxed max-w-md">
                Experiência exclusiva com acompanhamento presencial para quem busca o máximo de performance e correção técnica em tempo real.
              </p>
              
              <ul className="space-y-4 mb-10">
                {["Atendimento Presencial Individual", "Suporte via WhatsApp", "Treino personalizado", "Plano Nutricional de Brinde", "Atualização Mensal"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-white/80">
                    <CheckCircle2 size={20} className="text-primary" />
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>
              
              <a 
                href="https://wa.me/5511945552989?text=Olá!%20Tenho%20interesse%20no%20acompanhamento%20presencial%20de%20personal."
                target="_blank"
                rel="noopener noreferrer"
                className="magnetic-button bg-accent text-black font-bold px-10 py-5 rounded-full hover:scale-[1.03] transition-transform text-center flex items-center justify-center gap-3 w-fit"
              >
                Verificar Horários Disponíveis
                <ChevronRight size={20} />
              </a>
            </div>
            
            <div className="lg:w-1/2 relative min-h-[400px]">
              <img 
                src="https://images.unsplash.com/photo-1541534741688-6078c64b52d2?q=80&w=2670&auto=format&fit=crop" 
                alt="Personal training session" 
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r lg:bg-gradient-to-l from-transparent to-surface pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Digital Products (PDFs) */}
        <div className="bg-surface-2 p-12 rounded-[3.5rem] border border-white/10 flex flex-col md:flex-row items-center justify-between gap-12 group hover:border-primary/20 transition-all duration-700">
          <div className="max-w-md">
            <span className="bg-primary/20 text-primary font-mono text-[10px] px-3 py-1 rounded-full uppercase tracking-widest block w-fit mb-4">MÉTODO AUTÔNOMO</span>
            <h3 className="font-heading text-4xl text-white mb-4 leading-tight tracking-tight">COMBO COMPLETO DE <span className="text-accent italic">DIETAS + TREINOS</span></h3>
            <p className="font-body text-textMuted leading-relaxed">
              O PDF definitivo para quem quer resultados treinando sozinho. 50 treinos + guias alimentares de alta performance.
            </p>
          </div>
          <div className="flex flex-col items-center">
             <div className="mb-6 flex flex-col items-center">
                <span className="text-muted text-xs line-through tracking-wider">De R$ 240,00</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-white text-xl font-bold">R$</span>
                  <span className="text-white text-7xl font-heading tracking-tighter">140</span>
                </div>
             </div>
             <a 
              href="https://wa.me/5511945552989?text=Quero%20o%20combo%20completo%20de%20treino%20%2B%20alimenta%C3%A7%C3%A3o"
              target="_blank"
              rel="noopener noreferrer"
              className="magnetic-button bg-primary text-black font-bold px-12 py-5 rounded-full hover:scale-105 transition-all shadow-xl"
             >
                Eu quero o Combo
             </a>
          </div>
        </div>
      </div>
    </section>
  );
}
