import { Play, ShieldCheck, Zap, ArrowRight } from "lucide-react";
import { motion } from "motion/react";

interface HeroSectionProps {
  onCtaClick: () => void;
  generatedImagePath: string;
}

export default function HeroSection({ onCtaClick, generatedImagePath }: HeroSectionProps) {
  return (
    <section className="relative min-h-screen flex flex-col justify-center rock-gradient overflow-hidden pt-24 pb-20 px-4 md:px-8 border-b border-white/10" id="hero-section">
      
      {/* Immersive background decoration (Text outline and glow) */}
      <div className="absolute top-[-5%] left-[-10%] w-[60%] h-[60%] bg-amber-950/20 rounded-full blur-[130px] pointer-events-none"></div>
      <div className="absolute bottom-[10%] right-[-10%] w-[50%] h-[50%] bg-amber-900/10 rounded-full blur-[130px] pointer-events-none"></div>
      
      {/* Giant Background Text Outline for the Rock Atmosphere */}
      <div className="absolute top-20 right-10 select-none pointer-events-none hidden lg:block overflow-hidden max-w-full">
        <span className="text-[180px] font-black tracking-tighter text-outline rotate-12 block opacity-40">
          GUITAR
        </span>
      </div>
      <div className="absolute bottom-20 left-10 select-none pointer-events-none hidden lg:block overflow-hidden max-w-full">
        <span className="text-[160px] font-black tracking-tighter text-outline -rotate-6 block opacity-25">
          RIFFS
        </span>
      </div>

      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center relative z-10">
        
        {/* Text copy */}
        <div className="lg:col-span-7 flex flex-col justify-center space-y-6 text-center lg:text-left">
          
          {/* Tagline / Alert */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-amber-950/70 border border-amber-500/30 px-4 py-1.5 rounded-full mx-auto lg:mx-0 w-fit text-xs md:text-sm font-semibold tracking-wide text-amber-400 amber-glow"
          >
            <Zap className="w-3.5 h-3.5 fill-amber-400" />
            <span className="font-display uppercase tracking-widest text-[11px] md:text-xs">OFERTA DE LANÇAMENTO — POR APENAS 72 HORAS</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-display font-black italic tracking-tighter text-white leading-[0.95] uppercase"
          >
            Destrave seus <br className="hidden md:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-500 drop-shadow-sm font-black">
              Riffs de Guitarra
            </span> <br />
            com Peso e Limpeza
          </motion.h1>

          {/* Sub-headline */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-neutral-300 text-base md:text-lg max-w-xl mx-auto lg:mx-0 font-sans leading-relaxed font-light"
          >
            Saia do básico de uma vez por todas e trave menos na mão direita com o método definitivo focado em pegada pesada, precisão física e clareza de som.
          </motion.p>

          {/* Bullets above the fold as premium metallic glass cards */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-left max-w-lg mx-auto lg:mx-0 text-xs md:text-sm"
          >
            <div className="flex items-center gap-3 bg-white/5 border border-white/5 rounded-xl px-4 py-2.5 glass metallic-border">
              <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
              <span className="text-neutral-200">Acesso vitalício imediato</span>
            </div>
            <div className="flex items-center gap-3 bg-white/5 border border-white/5 rounded-xl px-4 py-2.5 glass metallic-border">
              <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
              <span className="text-neutral-200">Suporte direto com André Garcia</span>
            </div>
            <div className="flex items-center gap-3 bg-white/5 border border-white/5 rounded-xl px-4 py-2.5 glass metallic-border">
              <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
              <span className="text-neutral-200">Material em PDF + Backing Tracks</span>
            </div>
            <div className="flex items-center gap-3 bg-white/5 border border-white/5 rounded-xl px-4 py-2.5 glass metallic-border">
              <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
              <span className="text-neutral-200">Risco Zero: 7 dias de garantia</span>
            </div>
          </motion.div>

          {/* Call To Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start pt-4"
          >
            <button
              onClick={onCtaClick}
              className="group w-full sm:w-auto bg-amber-500 hover:bg-amber-400 text-black font-black text-base py-4 px-8 rounded-xl uppercase tracking-wider amber-glow transform hover:scale-103 active:scale-97 transition-all duration-200 cursor-pointer flex items-center justify-center gap-2"
              id="hero-cta-button"
            >
              <span>Quero Meu Acesso Agora</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>

            <a
              href="#lessons"
              className="text-neutral-400 hover:text-white font-semibold text-xs tracking-widest transition-colors py-2 flex items-center gap-2 uppercase tracking-wider font-display"
            >
              Ver Cronograma de Aulas
            </a>
          </motion.div>

          {/* Social Proof badge */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex items-center justify-center lg:justify-start gap-4 pt-4 text-xs text-neutral-400"
          >
            <div className="flex -space-x-2">
              <img className="w-7 h-7 rounded-full border-2 border-neutral-950 object-cover" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=60&h=60" alt="aluno" referrerPolicy="no-referrer" />
              <img className="w-7 h-7 rounded-full border-2 border-neutral-950 object-cover" src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=60&h=60" alt="aluno" referrerPolicy="no-referrer" />
              <img className="w-7 h-7 rounded-full border-2 border-neutral-950 object-cover" src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=60&h=60" alt="aluno" referrerPolicy="no-referrer" />
            </div>
            <div className="text-left">
              <span className="font-bold text-white block">Mais de 1.400 alunos</span>
              <span>destravados na Riff Academy.</span>
            </div>
          </motion.div>

        </div>

        {/* Media Block (Image/Video mock with premium metallic glass frame) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="lg:col-span-5 relative w-full aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/5] max-w-md mx-auto lg:max-w-none rounded-2xl overflow-hidden border border-white/10 shadow-2xl hover:border-amber-500/30 hover:shadow-amber-500/10 transition-all duration-300 group glass metallic-border amber-glow"
          id="hero-media-container"
        >
          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/40 to-transparent z-10"></div>
          
          {/* Hero background image */}
          <img
            src={generatedImagePath}
            alt="André Garcia - Guitarrista Mão de Ferro"
            className="w-full h-full object-cover object-[center_35%] transform scale-101 group-hover:scale-104 transition-transform duration-700"
            referrerPolicy="no-referrer"
          />

          {/* Badge overlays on image */}
          <div className="absolute bottom-4 inset-x-4 z-20 text-center">
            <span className="text-amber-400 font-black text-xs md:text-sm uppercase tracking-widest drop-shadow-lg bg-black/80 backdrop-blur-md border border-amber-500/20 px-4 py-2 rounded-xl inline-block amber-glow">
              FAÇA RIFFS COMO UM PEDREIRO!
            </span>
          </div>

          <div className="absolute top-4 right-4 z-20 bg-neutral-950/80 backdrop-blur-md border border-white/10 py-1 px-3 rounded flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></div>
            <span className="text-[9px] text-neutral-300 font-bold tracking-widest uppercase font-mono">LANÇAMENTO</span>
          </div>

        </motion.div>

      </div>
    </section>
  );
}
