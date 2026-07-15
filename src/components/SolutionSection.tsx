import { CheckCircle2, Flame, Sparkles, Target, Trophy } from "lucide-react";

export default function SolutionSection() {
  const SOLUTIONS = [
    {
      id: "sol-1",
      icon: <Target className="w-5 h-5 text-amber-400" />,
      title: "Passo a Passo Prático e Linear",
      description: "Aulas sequenciais desenvolvidas para você assistir e aplicar na mesma hora. Sem enrolações nem termos teóricos complicados."
    },
    {
      id: "sol-2",
      icon: <Flame className="w-5 h-5 text-amber-400" />,
      title: "Técnica de Abafamento Blindada",
      description: "Aprenda a travar a vibração das cordas indesejadas usando o apoio milimétrico do pulso, garantindo bases pesadas e cristalinas."
    },
    {
      id: "sol-3",
      icon: <Sparkles className="w-5 h-5 text-amber-400" />,
      title: "Agilidade sem Lesões ou Tensão",
      description: "Destrave a palhetada alternada veloz com o relaxamento muscular correto da mão e pulso, eliminando a dor e a rigidez."
    },
    {
      id: "sol-4",
      icon: <Trophy className="w-5 h-5 text-amber-400" />,
      title: "Repertório de Puro Peso",
      description: "Você não vai ficar fazendo exercícios robóticos sem graça. Cada aula é focada em riffs práticos e enérgicos com cara de música de verdade."
    }
  ];

  return (
    <section className="py-24 px-4 rock-gradient-radial relative border-b border-white/5" id="solution">
      <div className="max-w-5xl mx-auto w-full relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-amber-400 text-[10px] font-extrabold tracking-widest uppercase bg-neutral-950/90 border border-white/10 py-1.5 px-4 rounded font-display amber-glow">
            A Solução Definitiva
          </span>
          <h2 className="text-2xl md:text-4xl font-display font-black italic tracking-tighter text-white uppercase mt-4">
            MÉTODO MÃO DE FERRO — RIFF ACADEMY
          </h2>
          <p className="text-neutral-400 text-sm md:text-base mt-3 max-w-2xl mx-auto font-light">
            Um treinamento cirúrgico desenvolvido para construir uma mão direita firme, limpa e rápida capaz de executar riffs que impressionam.
          </p>
          <div className="w-16 h-1 bg-amber-500 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch" id="solutions-grid">
          {SOLUTIONS.map((sol) => (
            <div
              key={sol.id}
              id={`solution-card-${sol.id}`}
              className="bg-neutral-950/70 border border-white/5 p-6 md:p-8 rounded-2xl flex items-start gap-4 hover:border-amber-500/40 hover:shadow-2xl hover:shadow-amber-950/10 transition-all duration-300 glass metallic-border group"
            >
              <div className="p-3 bg-neutral-900 rounded-xl border border-white/10 text-amber-400 shrink-0 group-hover:scale-105 transition-transform duration-200">
                {sol.icon}
              </div>
              <div className="space-y-2">
                <h3 className="text-base md:text-lg font-display font-black italic text-neutral-100 uppercase tracking-tight">
                  {sol.title}
                </h3>
                <p className="text-neutral-400 text-xs md:text-sm leading-relaxed font-light">
                  {sol.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Core Value Statement Box */}
        <div className="mt-16 bg-neutral-950/90 border border-amber-500/20 p-8 rounded-2xl text-center max-w-3xl mx-auto glass metallic-border">
          <h3 className="text-lg md:text-xl font-display font-black italic text-white uppercase mb-4 tracking-tight">
            O que torna o Mão de Ferro diferente?
          </h3>
          <ul className="text-left text-xs md:text-sm text-neutral-300 space-y-3 max-w-md mx-auto font-light">
            <li className="flex items-center gap-3">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Vídeo-aulas curtas, focadas e de alta definição</span>
            </li>
            <li className="flex items-center gap-3">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Tablaturas em PDF e arquivos Guitar Pro inclusos</span>
            </li>
            <li className="flex items-center gap-3">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Backing tracks exclusivas para você treinar junto</span>
            </li>
            <li className="flex items-center gap-3">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Acesso imediato de qualquer dispositivo</span>
            </li>
          </ul>
        </div>

      </div>
    </section>
  );
}
