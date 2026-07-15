import { ShieldAlert, Award } from "lucide-react";

export default function WarrantySection() {
  return (
    <section className="py-24 px-4 bg-black border-b border-white/5" id="warranty">
      <div className="max-w-4xl mx-auto w-full bg-neutral-950/70 border border-white/5 p-6 md:p-12 rounded-3xl flex flex-col md:flex-row gap-8 items-center glass metallic-border">
        
        {/* Seal stamp graphic representation */}
        <div className="relative shrink-0" id="warranty-stamp">
          {/* Outer glowing halo */}
          <div className="absolute inset-0 bg-amber-500/10 rounded-full blur-xl animate-pulse"></div>
          
          <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-neutral-900 border-4 border-dashed border-amber-500 flex flex-col items-center justify-center text-center p-2 relative z-10 amber-glow">
            <span className="text-white font-black text-2xl md:text-3xl font-mono tracking-tighter leading-none">7</span>
            <span className="text-[9px] md:text-xs text-amber-400 font-extrabold uppercase tracking-widest mt-0.5 leading-none font-display">Dias de</span>
            <span className="text-[9px] md:text-[10px] text-white font-bold uppercase tracking-widest mt-0.5 leading-none font-display">Garantia</span>
          </div>
        </div>

        {/* Text copy explaining policy */}
        <div className="space-y-4 flex-1 text-center md:text-left" id="warranty-text">
          <span className="text-amber-400 text-[10px] font-extrabold tracking-widest uppercase bg-neutral-950/90 border border-white/10 py-1.5 px-4 rounded font-display amber-glow">
            Risco Zero Absoluto
          </span>
          <h2 className="text-xl md:text-2xl font-display font-black italic text-white uppercase tracking-tight mt-3">
            SUA SATISFAÇÃO GARANTIDA OU 100% DO SEU DINHEIRO DE VOLTA
          </h2>
          <p className="text-neutral-300 text-sm leading-relaxed font-sans font-light">
            Quero que você tome sua decisão de se inscrever com total tranquilidade. Por isso, ofereço uma <strong className="text-white font-semibold">Garantia Incondicional de 7 dias</strong>. 
          </p>
          <p className="text-neutral-400 text-xs md:text-sm leading-relaxed font-sans font-light">
            Inscreva-se agora, assista às aulas, baixe as tablaturas e treine os riffs. Se em até uma semana você achar que o método Mão de Ferro não é para você, basta nos enviar um único e-mail ou solicitar o reembolso direto na plataforma de membros. Nós devolveremos cada centavo do seu dinheiro. Sem perguntas, sem burocracia e continuamos amigos.
          </p>
        </div>

      </div>
    </section>
  );
}
