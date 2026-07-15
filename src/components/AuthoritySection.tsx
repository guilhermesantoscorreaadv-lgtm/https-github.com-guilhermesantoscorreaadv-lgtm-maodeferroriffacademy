import { Award, Guitar, Users, Volume2 } from "lucide-react";

const teacherImage = new URL("../assets/images/regenerated_image_1783897280615.jpg", import.meta.url).href;

export default function AuthoritySection() {
  return (
    <section className="py-24 px-4 bg-black border-b border-white/5" id="authority">
      <div className="max-w-5xl mx-auto w-full">
        
        {/* Section title */}
        <div className="text-center mb-16">
          <span className="text-amber-400 text-[10px] font-extrabold tracking-widest uppercase bg-neutral-950/90 border border-white/10 py-1.5 px-4 rounded font-display amber-glow">
            Quem vai te guiar
          </span>
          <h2 className="text-2xl md:text-4xl font-display font-black italic tracking-tighter text-white uppercase mt-4">
            CONHEÇA SEU PROFESSOR
          </h2>
          <div className="w-16 h-1 bg-amber-500 mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
          
          {/* Visual block with Immersive glass wrapper */}
          <div className="md:col-span-5 relative" id="teacher-stats-wrapper">
            {/* Background glowing frame */}
            <div className="absolute inset-0 bg-amber-500/10 rounded-2xl filter blur-xl"></div>
            
            <div className="relative bg-neutral-950/70 border border-white/5 p-6 rounded-2xl space-y-6 glass metallic-border">
              
              {/* Profile Image with premium rock layout */}
              <div className="aspect-square rounded-xl overflow-hidden border border-white/10 relative bg-neutral-950">
                <img
                  src={teacherImage}
                  alt="André Garcia com Guitarra"
                  className="w-full h-full object-cover filter contrast-110 brightness-95 transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent"></div>
                <div className="absolute bottom-4 left-4">
                  <span className="text-white font-display font-black italic text-lg uppercase tracking-tight">André Garcia</span>
                  <p className="text-amber-400 text-[10px] font-bold uppercase tracking-widest font-mono">Riff Master & Guitarrista</p>
                </div>
              </div>

              {/* Stats highlights */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-neutral-950/90 border border-white/5 p-3.5 rounded-xl text-center glass metallic-border">
                  <span className="block text-2xl font-black text-amber-400 font-mono">10+</span>
                  <span className="text-[9px] text-neutral-400 font-bold uppercase tracking-widest">Anos de Estrada</span>
                </div>
                <div className="bg-neutral-950/90 border border-white/5 p-3.5 rounded-xl text-center glass metallic-border">
                  <span className="block text-2xl font-black text-white font-mono">1.4K+</span>
                  <span className="text-[9px] text-neutral-400 font-bold uppercase tracking-widest">Alunos Online</span>
                </div>
              </div>

            </div>
          </div>

          {/* Biography and credentials */}
          <div className="md:col-span-7 space-y-6" id="teacher-bio-text">
            <h3 className="text-xl md:text-2xl font-display font-black italic text-neutral-100 uppercase tracking-tight leading-snug">
              "Minha missão é encurtar seus anos de treino de forma prática, direta e limpa."
            </h3>

            <div className="space-y-4 text-neutral-300 text-sm md:text-base leading-relaxed font-light">
              <p>
                Olá, eu sou o <strong>André Garcia</strong>. Há mais de 10 anos eu vivo o rock na pele, atuando ativamente como guitarrista base e vocalista de bandas de rock e heavy metal. Sei exatamente o que funciona no palco, no ensaio e na gravação de estúdio.
              </p>
              <p>
                Durante minha caminhada, percebi que a grande maioria dos guitarristas passa meses ou anos tentando tocar riffs clássicos e modernos, mas desiste no meio do caminho porque seus riffs soam sujos, fracos e sem dinâmica.
              </p>
              <p>
                Foi por isso que criei a <strong>Riff Academy</strong> e o método <strong>Mão de Ferro</strong>: um treinamento focado na precisão anatômica e rítmica da mão de palhetada. Sem enrolações teóricas de conservatório, apenas técnicas brutas que entregam aquele som pesado, cortante e limpo que você tanto busca.
              </p>
            </div>

            {/* List of values */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-white/10">
              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-neutral-900 border border-white/10 text-amber-400">
                  <Guitar className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs md:text-sm font-display font-bold text-neutral-100 uppercase">Foco Prático</h4>
                  <p className="text-xs text-neutral-400 font-light mt-0.5">Didática focada em execução pura de riffs reais.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-neutral-900 border border-white/10 text-amber-400">
                  <Volume2 className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs md:text-sm font-display font-bold text-neutral-100 uppercase">Timbre Sob Controle</h4>
                  <p className="text-xs text-neutral-400 font-light mt-0.5">Técnicas de abafamento e controle absoluto de ruído.</p>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
