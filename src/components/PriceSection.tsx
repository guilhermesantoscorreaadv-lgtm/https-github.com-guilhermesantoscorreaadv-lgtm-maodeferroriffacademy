import { useEffect, useState } from "react";
import { Check, ShieldCheck, CreditCard, Lock, Sparkles, Award } from "lucide-react";
import CountdownTimer from "./CountdownTimer";

interface PriceSectionProps {
  onCheckoutClick: () => void;
}

export default function PriceSection({ onCheckoutClick }: PriceSectionProps) {
  const [spotsLeft, setSpotsLeft] = useState(14);

  useEffect(() => {
    // Simulate a slow live decay of seats from 14 to 8 to trigger social proof and real-time urgency!
    // But store it or keep it between 8 and 14 so it doesn't drop to 0 instantly.
    const interval = setInterval(() => {
      setSpotsLeft((current) => {
        if (current <= 6) return 6; // Keep at least 6 spots left for continued motivation
        const decayChance = Math.random() > 0.7; // 30% chance to drop a spot every 30 seconds
        return decayChance ? current - 1 : current;
      });
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const VALUE_STACKS = [
    { name: "Curso Completo Mão de Ferro (4 Aulas Práticas)", value: "R$ 97,00" },
    { name: "Bônus 1: Fórum de Dúvidas Direto com André Garcia", value: "R$ 197,00" },
    { name: "Bônus 2: Módulo Secreto de Harmônico Artificial", value: "R$ 97,00" },
    { name: "Material de Apoio em PDF + Backing Tracks", value: "R$ 47,00" }
  ];

  return (
    <section className="py-24 px-4 rock-gradient relative border-b border-white/5" id="pricing">
      
      {/* Decorative center glowing laser spot */}
      <div className="absolute top-[30%] left-[50%] -translate-x-1/2 w-[70%] h-[40%] bg-amber-950/10 rounded-full blur-[130px] pointer-events-none"></div>

      <div className="max-w-4xl mx-auto w-full relative z-10">
        
        {/* Title */}
        <div className="text-center mb-16">
          <span className="text-amber-400 text-[10px] font-extrabold tracking-widest uppercase bg-neutral-950/90 border border-white/10 py-1.5 px-4 rounded font-display amber-glow">
            Inscrições Abertas — Tempo Limitado
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-black italic tracking-tighter text-white uppercase mt-4">
            GARANTA SUA VAGA AGORA
          </h2>
          <p className="text-neutral-400 text-sm md:text-base mt-3 max-w-xl mx-auto font-light">
            Não perca tempo tentando avançar sozinho. Comece a tocar com peso, clareza e autoridade hoje mesmo por menos do que o preço de uma pizza.
          </p>
          <div className="w-16 h-1 bg-amber-500 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Master Offer Card Box (glass, metallic-border, glowing accent) */}
        <div className="bg-neutral-950/80 border-2 border-amber-500 rounded-3xl overflow-hidden shadow-2xl amber-glow grid grid-cols-1 md:grid-cols-12 max-w-3xl mx-auto glass metallic-border">
          
          {/* Left Column: Stack details */}
          <div className="md:col-span-7 p-6 md:p-8 bg-transparent space-y-6">
            <h3 className="text-base md:text-lg font-display font-black italic text-neutral-100 uppercase tracking-tight pb-3 border-b border-white/5">
              O que está incluso no pacote:
            </h3>

            <ul className="space-y-4" id="pricing-stack-items">
              {VALUE_STACKS.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-amber-950 text-amber-400 border border-amber-500/20 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <div className="flex-1 flex justify-between gap-2 text-xs md:text-sm">
                    <span className="text-neutral-300 font-sans font-light">{item.name}</span>
                    <span className="text-neutral-500 font-mono line-through shrink-0">{item.value}</span>
                  </div>
                </li>
              ))}
            </ul>

            {/* Sum details */}
            <div className="border-t border-white/10 pt-4 text-xs space-y-1">
              <div className="flex justify-between text-neutral-400">
                <span>Valor Total Somado:</span>
                <span className="font-mono line-through">R$ 438,00</span>
              </div>
              <div className="flex justify-between text-emerald-400 font-bold">
                <span>Desconto Exclusivo:</span>
                <span>R$ 388,10 (88% OFF)</span>
              </div>
            </div>

            {/* Seats countdown left */}
            <div className="bg-amber-950/20 border border-amber-500/20 rounded-xl p-4 space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="text-amber-400 font-extrabold uppercase tracking-wide flex items-center gap-1.5 font-display">
                  <Sparkles className="w-3.5 h-3.5 fill-amber-400 animate-pulse" />
                  Vagas de Bônus Restantes:
                </span>
                <span className="text-white font-mono font-bold">{spotsLeft} / 50</span>
              </div>
              {/* Progress bar */}
              <div className="w-full bg-neutral-900 h-2 rounded-full overflow-hidden border border-white/5">
                <div
                  className="bg-gradient-to-r from-amber-500 to-yellow-400 h-full rounded-full transition-all duration-1000"
                  style={{ width: `${(spotsLeft / 50) * 100}%` }}
                ></div>
              </div>
              <p className="text-[10px] text-neutral-400 font-sans leading-relaxed">
                *O bônus de Harmônicos Artificiais será encerrado assim que o indicador atingir 0.
              </p>
            </div>
          </div>

          {/* Right Column: Dynamic Price Callout & CTA */}
          <div className="md:col-span-5 p-6 md:p-8 bg-neutral-950/40 border-t md:border-t-0 md:border-l border-white/10 flex flex-col justify-center text-center">
            
            <span className="text-neutral-400 text-[10px] font-bold uppercase tracking-widest font-display">Apenas Hoje</span>
            
            {/* Price section */}
            <div className="my-4">
              <span className="text-neutral-400 text-xs line-through block font-light">De R$ 97,00 por</span>
              <div className="flex items-baseline justify-center mt-1">
                <span className="text-neutral-300 text-sm font-sans mr-1 font-bold">R$</span>
                <span className="text-white text-5xl font-black font-mono tracking-tighter">49,90</span>
              </div>
              <span className="text-[10px] text-neutral-400 block mt-1 uppercase font-semibold font-display tracking-wider">Pagamento único • Acesso Vitalício</span>
            </div>

            {/* Countdown placeholder inside column */}
            <div className="border-t border-b border-white/5 py-4 my-4">
              <span className="text-[10px] text-amber-400 font-black uppercase tracking-widest block mb-2 font-display">
                O PREÇO SOBE EM:
              </span>
              <CountdownTimer className="scale-90" />
            </div>

            {/* Primary checkout CTA button */}
            <button
              onClick={onCheckoutClick}
              className="w-full bg-amber-500 hover:bg-amber-400 text-black font-black text-sm md:text-base py-4 rounded-xl uppercase tracking-wider amber-glow transform hover:scale-103 active:scale-97 transition-all duration-200 cursor-pointer animate-pulse-slow font-display"
              id="checkout-price-cta"
            >
              Inscrever-se Agora
            </button>

            {/* Secure tags */}
            <div className="flex items-center justify-center gap-4 mt-4 text-[10px] text-neutral-400 font-sans font-medium">
              <div className="flex items-center gap-1">
                <Lock className="w-3 h-3 text-emerald-500" />
                <span>Compra segura</span>
              </div>
              <div className="flex items-center gap-1">
                <CreditCard className="w-3 h-3 text-neutral-400" />
                <span>Pix ou Cartão</span>
              </div>
            </div>

          </div>

        </div>

        {/* High trust badges below card (glass + metallic-border) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto mt-16 text-center" id="trust-badges">
          <div className="p-4 bg-neutral-950/70 border border-white/5 rounded-xl flex flex-col items-center gap-2 glass metallic-border">
            <ShieldCheck className="w-6 h-6 text-amber-400" />
            <h4 className="text-xs font-display font-bold text-neutral-100 uppercase tracking-tight">Privacidade Protegida</h4>
            <p className="text-[10px] text-neutral-400 font-light">Seus dados pessoais estão 100% seguros.</p>
          </div>

          <div className="p-4 bg-neutral-950/70 border border-white/5 rounded-xl flex flex-col items-center gap-2 glass metallic-border">
            <Lock className="w-6 h-6 text-amber-400" />
            <h4 className="text-xs font-display font-bold text-neutral-100 uppercase tracking-tight">Ambiente Seguro</h4>
            <p className="text-[10px] text-neutral-400 font-light">Processamento criptografado via SSL.</p>
          </div>

          <div className="p-4 bg-neutral-950/70 border border-white/5 rounded-xl flex flex-col items-center gap-2 glass metallic-border">
            <Award className="w-6 h-6 text-amber-400" />
            <h4 className="text-xs font-display font-bold text-neutral-100 uppercase tracking-tight">Acesso Imediato</h4>
            <p className="text-[10px] text-neutral-400 font-light">Login automático enviado por e-mail.</p>
          </div>

          <div className="p-4 bg-neutral-950/70 border border-white/5 rounded-xl flex flex-col items-center gap-2 glass metallic-border">
            <ShieldCheck className="w-6 h-6 text-amber-400" />
            <h4 className="text-xs font-display font-bold text-neutral-100 uppercase tracking-tight">Garantia Absoluta</h4>
            <p className="text-[10px] text-neutral-400 font-light">7 dias para testar ou dinheiro de volta.</p>
          </div>
        </div>

      </div>
    </section>
  );
}
