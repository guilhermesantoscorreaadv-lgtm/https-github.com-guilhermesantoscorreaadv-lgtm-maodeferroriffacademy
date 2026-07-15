import { Star, Quote } from "lucide-react";
import { TESTIMONIALS } from "../data";

export default function Testimonials() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto" id="testimonials-grid">
      {TESTIMONIALS.map((t) => (
        <div
          key={t.id}
          id={`testimonial-card-${t.id}`}
          className="relative bg-neutral-950/70 border border-white/5 p-6 md:p-8 rounded-2xl flex flex-col justify-between hover:border-amber-500/40 hover:shadow-2xl hover:shadow-amber-950/10 transition-all duration-300 glass metallic-border group"
        >
          {/* Quote Icon Background Decorative */}
          <div className="absolute top-4 right-4 text-neutral-800/30 group-hover:text-amber-950/20 transition-colors">
            <Quote className="w-10 h-10 transform scale-x-[-1]" />
          </div>

          <div>
            {/* Stars */}
            <div className="flex items-center gap-1 mb-4" id={`testimonial-stars-${t.id}`}>
              {[...Array(t.rating)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
              ))}
            </div>

            {/* Quote text */}
            <p className="text-neutral-300 text-sm md:text-base leading-relaxed mb-6 font-sans italic relative z-10 font-light">
              "{t.text}"
            </p>
          </div>

          {/* Profile details */}
          <div className="flex items-center gap-3 border-t border-white/10 pt-4 mt-auto">
            <img
              src={t.avatar}
              alt={t.name}
              className="w-10 h-10 rounded-full object-cover border border-white/10 shrink-0"
              referrerPolicy="no-referrer"
            />
            <div>
              <h4 className="text-sm md:text-base font-display font-bold text-neutral-100">{t.name}</h4>
              <div className="flex items-center gap-2">
                <span className="text-xs text-neutral-400 font-light">{t.role}</span>
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500" title="Compra verificada"></span>
                <span className="text-[10px] text-emerald-400 font-semibold tracking-wider uppercase font-mono">Verificado</span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
