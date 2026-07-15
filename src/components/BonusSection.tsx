import { MessageSquare, ShieldAlert, Sparkles, HelpCircle } from "lucide-react";
import { BONUSES } from "../data";

export default function BonusSection() {
  return (
    <section className="py-24 px-4 bg-black relative border-b border-white/5" id="bonuses">
      {/* Light accent */}
      <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-amber-500/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-5xl mx-auto w-full relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-amber-400 text-[10px] font-extrabold tracking-widest uppercase bg-neutral-950/90 border border-white/10 py-1.5 px-4 rounded font-display amber-glow">
            Bônus Exclusivos
          </span>
          <h2 className="text-2xl md:text-4xl font-display font-black italic tracking-tighter text-white uppercase mt-4">
            VOCÊ VAI LEVAR <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-400">2 BÔNUS</span> INCRÍVEIS TOTALMENTE DE GRAÇA
          </h2>
          <p className="text-neutral-400 text-sm md:text-base mt-3 max-w-2xl mx-auto font-light">
            Além do curso completo, você receberá ferramentas e complementos estratégicos que custariam centenas de reais fora desta página.
          </p>
          <div className="w-16 h-1 bg-amber-500 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Bonus Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto" id="bonuses-grid">
          
          {/* Bonus 1 */}
          <div className="bg-neutral-950/70 border border-white/5 p-6 md:p-8 rounded-2xl flex flex-col justify-between hover:border-amber-500/40 hover:shadow-2xl hover:shadow-amber-950/10 transition-all duration-300 relative group glass metallic-border">
            <div className="space-y-4">
              {/* Header block */}
              <div className="flex items-center justify-between">
                <div className="p-3 bg-neutral-900 border border-white/5 text-amber-400 rounded-xl">
                  <MessageSquare className="w-6 h-6" />
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-neutral-400 block uppercase font-bold">Valor Original</span>
                  <span className="text-xs font-mono text-neutral-400 line-through">R$ 197,00</span>
                </div>
              </div>

              {/* Title & Description */}
              <div className="space-y-2">
                <h3 className="text-lg md:text-xl font-display font-black italic text-white uppercase tracking-tight">
                  {BONUSES[0].title}
                </h3>
                <p className="text-neutral-400 text-xs md:text-sm leading-relaxed font-light">
                  {BONUSES[0].description}
                </p>
              </div>
            </div>

            {/* Price block */}
            <div className="border-t border-white/10 pt-4 mt-6 flex items-center justify-between">
              <span className="text-xs text-neutral-400 font-bold uppercase tracking-wider font-display">Acesso Imediato</span>
              <span className="bg-emerald-950/40 text-emerald-400 border border-emerald-500/30 text-xs md:text-sm font-black uppercase py-1 px-3 rounded-lg tracking-wider">
                100% Grátis
              </span>
            </div>
          </div>

          {/* Bonus 2 (Scarcity highlight with amber glow!) */}
          <div className="bg-neutral-950/70 border border-amber-500/30 p-6 md:p-8 rounded-2xl flex flex-col justify-between hover:border-amber-500/50 hover:shadow-amber-500/20 transition-all duration-300 relative group glass amber-glow metallic-border">
            {/* Scarcity Badge */}
            <div className="absolute top-[-14px] left-6 bg-amber-500 text-black font-extrabold text-[10px] tracking-widest uppercase py-1 px-3.5 rounded shadow-lg flex items-center gap-1 font-display">
              <Sparkles className="w-3 h-3 fill-black" />
              <span>Apenas para os 50 primeiros compradores</span>
            </div>

            <div className="space-y-4 pt-2">
              {/* Header block */}
              <div className="flex items-center justify-between">
                <div className="p-3 bg-neutral-900 border border-white/5 text-amber-400 rounded-xl">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-neutral-400 block uppercase font-bold font-display">Valor Original</span>
                  <span className="text-xs font-mono text-neutral-400 line-through">R$ 97,00</span>
                </div>
              </div>

              {/* Title & Description */}
              <div className="space-y-2">
                <h3 className="text-lg md:text-xl font-display font-black italic text-white uppercase tracking-tight flex items-center gap-2">
                  <span>{BONUSES[1].title}</span>
                </h3>
                <p className="text-neutral-400 text-xs md:text-sm leading-relaxed font-light">
                  {BONUSES[1].description}
                </p>
              </div>
            </div>

            {/* Price block */}
            <div className="border-t border-white/10 pt-4 mt-6 flex items-center justify-between">
              <span className="text-xs text-neutral-400 font-bold uppercase tracking-wider font-display">Módulo Bônus Exclusivo</span>
              <span className="bg-emerald-950/40 text-emerald-400 border border-emerald-500/30 text-xs md:text-sm font-black uppercase py-1 px-3 rounded-lg tracking-wider">
                100% Grátis
              </span>
            </div>
          </div>

        </div>

        {/* Dynamic spot warning */}
        <div className="mt-12 bg-amber-950/10 border border-amber-500/20 p-5 rounded-2xl max-w-xl mx-auto flex items-center gap-4 glass metallic-border">
          <div className="p-2.5 bg-amber-950/50 border border-amber-500/20 text-amber-400 rounded-full shrink-0">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-display font-black italic text-amber-400 uppercase tracking-wide">Aviso de Escassez Crítica</h4>
            <p className="text-xs text-neutral-300 leading-relaxed mt-1 font-light">
              O módulo de Harmônicos Artificiais possui limite devido ao tempo extra demandado para correção individual. Quando completadas as 50 primeiras vagas, este bônus será removido sem aviso prévio.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
