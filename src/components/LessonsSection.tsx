import { Clock, BookOpen, Music } from "lucide-react";
import { LESSONS } from "../data";

export default function LessonsSection() {
  return (
    <section className="py-24 px-4 bg-black border-b border-white/5" id="lessons">
      <div className="max-w-5xl mx-auto w-full">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-amber-400 text-[10px] font-extrabold tracking-widest uppercase bg-neutral-950/90 border border-white/10 py-1.5 px-4 rounded font-display amber-glow">
            Cronograma Completo
          </span>
          <h2 className="text-2xl md:text-4xl font-display font-black italic tracking-tighter text-white uppercase mt-4">
            O QUE VOCÊ VAI APRENDER
          </h2>
          <p className="text-neutral-400 text-sm md:text-base mt-3 max-w-xl mx-auto font-light">
            Um plano de estudo cirúrgico dividido em 4 etapas lógicas para transformar a sua pegada física e sonoridade de ponta a ponta.
          </p>
          <div className="w-16 h-1 bg-amber-500 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Lessons List Grid */}
        <div className="space-y-6 max-w-4xl mx-auto" id="lessons-list">
          {LESSONS.map((l) => (
            <div
              key={l.id}
              id={`lesson-card-${l.id}`}
              className="bg-neutral-950/70 border border-white/5 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row gap-6 hover:border-amber-500/40 hover:shadow-2xl hover:shadow-amber-950/10 transition-all duration-300 relative group overflow-hidden glass metallic-border"
            >
              {/* Corner highlight */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 rounded-full blur-xl group-hover:bg-amber-500/10 transition-colors pointer-events-none"></div>

              {/* Lesson Number Header */}
              <div className="flex items-center md:flex-col justify-between md:justify-start shrink-0 text-left md:text-center md:w-32 border-b md:border-b-0 md:border-r border-white/10 pb-4 md:pb-0 md:pr-6">
                <div>
                  <span className="text-amber-400 text-[10px] md:text-xs font-extrabold tracking-widest uppercase block font-display">Módulo</span>
                  <span className="text-3xl md:text-5xl font-black text-neutral-100 font-mono tracking-tighter block mt-1">
                    0{l.number}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 md:mt-4 bg-neutral-900 px-3 py-1 rounded-full border border-white/5 text-neutral-400">
                  <Clock className="w-3.5 h-3.5 text-amber-400" />
                  <span className="text-[10px] md:text-xs font-bold font-mono text-neutral-300">{l.duration}</span>
                </div>
              </div>

              {/* Lesson Info */}
              <div className="flex-1 space-y-4">
                <div>
                  <h3 className="text-lg md:text-xl font-display font-black italic text-white uppercase tracking-tight group-hover:text-amber-400 transition-colors">
                    {l.title}
                  </h3>
                  <p className="text-neutral-400 text-xs md:text-sm mt-1 leading-relaxed font-light">
                    {l.description}
                  </p>
                </div>

                {/* Big Benefit Callout */}
                <div className="bg-amber-950/20 border-l-2 border-amber-500 p-3 md:p-4 rounded-r-xl">
                  <span className="text-[10px] md:text-xs font-extrabold text-amber-400 uppercase tracking-wider block mb-1 font-display">
                    Benefício Prático
                  </span>
                  <p className="text-neutral-200 text-xs md:text-sm leading-relaxed font-sans font-medium">
                    {l.benefit}
                  </p>
                </div>

                {/* Skills/Techniques Tags */}
                <div>
                  <span className="text-[10px] text-neutral-400 font-bold uppercase tracking-wider block mb-2 font-display">
                    Técnicas detalhadas na aula:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {l.skills.map((skill, index) => (
                      <span
                        key={index}
                        className="bg-neutral-900 border border-white/5 text-[10px] md:text-xs text-neutral-300 py-1 px-2.5 rounded font-mono"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
