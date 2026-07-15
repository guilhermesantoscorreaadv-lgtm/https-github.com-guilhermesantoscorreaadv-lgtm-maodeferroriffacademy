import { useState } from "react";
import { ArrowRight, Flame, Volume2, ShieldCheck, Lock } from "lucide-react";
import { motion } from "motion/react";

// Import modular components
import HeroSection from "./components/HeroSection";
import AuthoritySection from "./components/AuthoritySection";
import PainSection from "./components/PainSection";
import SolutionSection from "./components/SolutionSection";
import LessonsSection from "./components/LessonsSection";
import BonusSection from "./components/BonusSection";
import PriceSection from "./components/PriceSection";
import Testimonials from "./components/Testimonials";
import WarrantySection from "./components/WarrantySection";
import FAQAccordion from "./components/FAQAccordion";
import FooterSection from "./components/FooterSection";
import StickyCTA from "./components/StickyCTA";
import CheckoutModal from "./components/CheckoutModal";
import CountdownTimer from "./components/CountdownTimer";

// Reference generated hero image
const heroImg = new URL("./assets/images/regenerated_image_1783897278744.png", import.meta.url).href;

export default function App() {
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  const openCheckout = () => {
    const checkoutUrl = "https://pay.kiwify.com.br/sGoMOAt";
    const win = window.open(checkoutUrl, "_blank", "noopener,noreferrer");
    if (!win || win.closed || typeof win.closed === "undefined") {
      window.location.href = checkoutUrl;
    }
  };

  const closeCheckout = () => {
    setIsCheckoutOpen(false);
  };

  const scrollToPricing = () => {
    const pricingElement = document.getElementById("pricing");
    if (pricingElement) {
      pricingElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-black text-neutral-200 font-sans selection:bg-red-600 selection:text-white" id="main-sales-funnel">
      
      {/* Visual background textures */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f1f1f_1px,transparent_1px),linear-gradient(to_bottom,#1f1f1f_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20 pointer-events-none"></div>

      {/* 1. Header / Navigation (Logo) */}
      <header className="fixed top-0 inset-x-0 z-40 bg-black/80 backdrop-blur-md border-b border-neutral-900/50 py-4 px-4 md:px-8" id="site-header">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-red-600 to-orange-600 flex items-center justify-center text-white font-black text-sm tracking-tighter uppercase shadow-md shadow-red-600/20">
              MF
            </span>
            <div>
              <span className="text-white font-black uppercase text-sm tracking-wider block">
                Mão de Ferro
              </span>
              <span className="text-[10px] text-red-500 font-extrabold uppercase tracking-widest block leading-none">
                Riff Academy
              </span>
            </div>
          </div>

          <button
            onClick={scrollToPricing}
            className="bg-red-600 hover:bg-red-500 text-white font-bold text-xs py-2 px-4 rounded-lg uppercase tracking-wider transition-all shadow-lg shadow-red-600/10 cursor-pointer"
          >
            Matricule-se
          </button>
        </div>
      </header>

      {/* 1. Hero Section */}
      <HeroSection onCtaClick={openCheckout} generatedImagePath={heroImg} />

      {/* 2. Prova de Autoridade */}
      <AuthoritySection />

      {/* 3. Identificação com a Dor */}
      <PainSection />

      {/* 4. Apresentação da Solução */}
      <SolutionSection />

      {/* 5. O que você vai aprender */}
      <LessonsSection />

      {/* 6. Bônus Exclusivos */}
      <BonusSection />

      {/* 7. Oferta e Preço */}
      <PriceSection onCheckoutClick={openCheckout} />

      {/* 8. Prova Social */}
      <section className="py-20 px-4 bg-neutral-950 border-b border-neutral-900" id="testimonials">
        <div className="max-w-5xl mx-auto w-full">
          <div className="text-center mb-16">
            <span className="text-red-500 text-xs font-extrabold tracking-widest uppercase">Eles Destravaram</span>
            <h2 className="text-2xl md:text-4xl font-sans font-black text-white uppercase mt-2">
              QUEM JÁ FAZ PARTE DA RIFF ACADEMY
            </h2>
            <p className="text-neutral-400 text-sm md:text-base mt-3 max-w-xl mx-auto">
              Veja o resultado real de quem deixou a enrolação de lado e treinou o método Mão de Ferro na prática.
            </p>
            <div className="w-16 h-1 bg-red-600 mx-auto mt-4 rounded-full"></div>
          </div>

          <Testimonials />
        </div>
      </section>

      {/* 9. Garantia */}
      <WarrantySection />

      {/* 10. FAQ */}
      <section className="py-20 px-4 bg-neutral-950 border-b border-neutral-900" id="faq">
        <div className="max-w-5xl mx-auto w-full">
          <div className="text-center mb-16">
            <span className="text-red-500 text-xs font-extrabold tracking-widest uppercase">Dúvidas Frequentes</span>
            <h2 className="text-2xl md:text-4xl font-sans font-black text-white uppercase mt-2">
              PERGUNTAS FREQUENTES
            </h2>
            <p className="text-neutral-400 text-sm md:text-base mt-3 max-w-xl mx-auto">
              Ainda tem alguma dúvida? Encontre aqui as respostas rápidas para as principais dúvidas dos novos alunos.
            </p>
            <div className="w-16 h-1 bg-red-600 mx-auto mt-4 rounded-full"></div>
          </div>

          <FAQAccordion />
        </div>
      </section>

      {/* 11. CTA Final (Repetição da Oferta, Contador e Botão) */}
      <section className="py-20 px-4 bg-gradient-to-t from-black via-neutral-950 to-neutral-900 border-b border-neutral-900 relative" id="final-cta">
        <div className="absolute top-[10%] left-[-10%] w-[40%] h-[40%] bg-red-900/5 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="max-w-4xl mx-auto text-center space-y-8 relative z-10">
          
          <div className="p-3 bg-red-950/40 border border-red-500/20 text-red-500 w-fit mx-auto rounded-full animate-bounce">
            <Volume2 className="w-8 h-8" />
          </div>

          <div className="space-y-4">
            <h2 className="text-3xl md:text-5xl font-sans font-black text-white uppercase leading-tight">
              ÚLTIMA CHANCE DE LEVAR O MÉTODO COM <span className="text-red-500">95% OFF</span>
            </h2>
            <p className="text-neutral-300 text-sm md:text-base max-w-xl mx-auto leading-relaxed">
              O cronômetro está correndo. Não deixe para amanhã a decisão que vai levar o som da sua guitarra para o próximo nível técnico ainda hoje.
            </p>
          </div>

          {/* Large Countdown inside Final CTA block */}
          <div className="bg-neutral-950/80 border border-neutral-850 py-6 px-4 md:px-8 rounded-2xl max-w-lg mx-auto shadow-xl">
            <span className="text-[10px] text-red-400 font-extrabold uppercase tracking-widest block mb-4">
              A OFERTA EXPIRA DEFINITIVAMENTE EM:
            </span>
            <CountdownTimer />
          </div>

          {/* Pricing repeating summary */}
          <div className="text-center">
            <span className="text-neutral-400 text-xs line-through">De R$ 97,00 por apenas</span>
            <div className="text-4xl md:text-5xl font-black text-white mt-1 font-mono">
              R$ 19,90
            </div>
            <span className="text-[10px] text-neutral-500 block uppercase font-bold mt-1">
              Sem mensalidades • Sem taxas extras • Acesso Vitalício
            </span>
          </div>

          {/* Central final CTA Button */}
          <div className="max-w-md mx-auto">
            <button
              onClick={openCheckout}
              className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-extrabold text-base py-4.5 rounded-xl uppercase tracking-wider shadow-2xl shadow-red-600/30 hover:shadow-red-500/40 transform active:scale-98 transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 group"
              id="final-cta-button"
            >
              <span>Garantir Minha Vaga Agora</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Direct tags */}
          <div className="flex items-center justify-center gap-6 text-[10px] text-neutral-500 uppercase tracking-widest font-semibold pt-4">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
              <span>Garantia de 7 Dias</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-emerald-500" />
              <span>Checkout 100% Criptografado</span>
            </div>
          </div>

        </div>
      </section>

      {/* 12. Footer Section */}
      <FooterSection />

      {/* Sticky/Floating CTA bar */}
      <StickyCTA targetId="pricing" />

      {/* Checkout Simulator Modal */}
      <CheckoutModal isOpen={isCheckoutOpen} onClose={closeCheckout} />

    </div>
  );
}
