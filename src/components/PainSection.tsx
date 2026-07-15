import { XCircle, HelpCircle } from "lucide-react";

export default function PainSection() {
  const PAINS = [
    {
      id: "pain-1",
      title: "Riffs sujos e embolados",
      description: "Você tenta tocar aquele riff clássico rápido, mas o som das cordas soltas vibra junto e vira uma bagunça de ruído distorcido e sem clareza."
    },
    {
      id: "pain-2",
      title: "Mão direita lenta e rígida",
      description: "Sua palhetada trava ao tentar alternar cordas rapidamente. Você sente fadiga muscular e cansaço no braço em menos de 1 minuto de música."
    },
    {
      id: "pain-3",
      title: "Eterno 'guitarrista de acordes'",
      description: "Você está preso no básico dos acordes abertos e batidas simples. Sente inveja ao ver outros guitarristas assumindo o comando com riffs pesados e cheios de atitude."
    },
    {
      id: "pain-4",
      title: "Sensação de estar estagnado sozinho",
      description: "Você assiste a dezenas de tutoriais soltos e desorganizados no YouTube, mas não sabe o que praticar na sequência correta para evoluir de verdade."
    }
  ];

  return (
    <section className="py-24 px-4 bg-black relative border-b border-white/5" id="pains">
      {/* Subtle amber smoke gradient */}
      <div className="absolute top-[20%] left-[50%] -translate-x-1/2 w-[70%] h-[40%] bg-amber-950/10 rounded-full blur-[130px] pointer-events-none"></div>

      <div className="max-w-5xl mx-auto w-full relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-neutral-400 text-[10px] font-extrabold tracking-widest uppercase bg-neutral-950/90 border border-white/10 py-1.5 px-4 rounded font-display">
            SITUAÇÃO ATUAL
          </span>
          <h2 className="text-2xl md:text-4xl font-display font-black italic tracking-tighter text-white uppercase mt-4 leading-none">
            VOCÊ JÁ SE SENTIU <span className="text-amber-400">TRAVADO</span> AO TENTAR MANDAR AQUELES RIFFS LENDÁRIOS?
          </h2>
          <p className="text-neutral-400 text-sm md:text-base mt-4 font-light max-w-2xl mx-auto">
            Se identificar com qualquer uma das frustrações abaixo é o sinal claro de que você está usando a abordagem técnica errada.
          </p>
        </div>

        {/* Pain Cards - styled with Immersive UI guidelines (glass, metallic-border, hover glows) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="pains-grid">
          {PAINS.map((p) => (
            <div
              key={p.id}
              id={`pain-card-${p.id}`}
              className="bg-neutral-950/70 border border-white/5 p-6 md:p-8 rounded-2xl flex gap-4 hover:border-amber-500/40 hover:shadow-2xl hover:shadow-amber-950/10 transition-all duration-300 glass metallic-border group"
            >
              <div className="text-amber-400 shrink-0 mt-1">
                <XCircle className="w-6 h-6 fill-amber-950/20 group-hover:scale-110 transition-transform duration-200" />
              </div>
              <div className="space-y-2">
                <h3 className="text-base md:text-lg font-display font-black italic text-neutral-100 uppercase tracking-tight">
                  {p.title}
                </h3>
                <p className="text-neutral-400 text-xs md:text-sm leading-relaxed font-light">
                  {p.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Empathetic Bottom Note with elegant glass design */}
        <div className="mt-12 bg-neutral-950/90 border border-amber-500/20 p-6 rounded-2xl text-center max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-4 glass metallic-border">
          <div className="p-2.5 rounded-xl bg-amber-955/60 border border-amber-500/20 text-amber-400 shrink-0">
            <HelpCircle className="w-5 h-5" />
          </div>
          <p className="text-xs md:text-sm text-neutral-300 font-sans leading-relaxed text-left font-light">
            A verdade é que <strong className="text-white font-semibold">a culpa não é sua</strong>. A internet está cheia de tutoriais de improvisação complexa, mas quase ninguém foca na anatomia cirúrgica da palhetada pesada. É exatamente isso que vamos corrigir agora.
          </p>
        </div>

      </div>
    </section>
  );
}
