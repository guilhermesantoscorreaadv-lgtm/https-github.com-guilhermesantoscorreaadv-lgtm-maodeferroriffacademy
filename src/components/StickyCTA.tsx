import { useEffect, useState } from "react";
import { Flame } from "lucide-react";

interface StickyCTAProps {
  targetId: string;
}

export default function StickyCTA({ targetId }: StickyCTAProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show sticky CTA after scrolling down 500px
      if (window.scrollY > 500) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollToTarget = () => {
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  if (!isVisible) return null;

  return (
    <div
      id="sticky-cta-bar"
      className="fixed bottom-0 inset-x-0 z-50 bg-neutral-950/80 border-t border-amber-500/30 backdrop-blur-md py-3 px-4 shadow-2xl md:py-4 transition-all duration-300 animate-slide-up glass metallic-border"
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
        {/* Course Info */}
        <div className="flex items-center gap-2 md:gap-3">
          <div className="w-8 h-8 rounded-full bg-amber-950/60 border border-amber-500/20 flex items-center justify-center text-amber-400 shrink-0 animate-pulse">
            <Flame className="w-4 h-4 fill-amber-400" />
          </div>
          <div>
            <h4 className="text-xs md:text-sm font-display font-black italic text-white tracking-tight uppercase">
              Mão de Ferro <span className="text-amber-400 font-black">Riff Academy</span>
            </h4>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="text-[10px] md:text-xs text-neutral-400 line-through font-light">R$ 97,00</span>
              <span className="text-xs md:text-sm text-amber-400 font-extrabold font-mono">R$ 49,90</span>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={handleScrollToTarget}
          className="bg-amber-500 hover:bg-amber-400 text-black font-display font-black text-xs md:text-sm py-2 px-4 md:py-2.5 md:px-6 rounded uppercase tracking-widest amber-glow active:scale-95 transition-all duration-200 cursor-pointer shrink-0"
        >
          Garantir Vaga <span className="hidden sm:inline">com Bônus</span>
        </button>
      </div>
    </div>
  );
}
