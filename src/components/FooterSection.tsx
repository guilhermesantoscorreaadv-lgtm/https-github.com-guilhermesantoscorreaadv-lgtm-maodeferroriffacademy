import { Mail, HelpCircle, ShieldCheck } from "lucide-react";

export default function FooterSection() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black text-neutral-500 text-xs py-16 px-4 border-t border-white/5" id="site-footer">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Top block */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-white/5">
          
          {/* Logo / Title */}
          <div className="text-center md:text-left">
            <h4 className="text-sm font-display font-black italic text-white uppercase tracking-widest">
              MÃO DE FERRO <span className="text-amber-400 font-black">| RIFF ACADEMY</span>
            </h4>
            <p className="text-[10px] text-neutral-400 mt-1 font-light">O método definitivo para destravar suas bases de guitarra com peso e limpeza.</p>
          </div>

          {/* Links */}
          <div className="flex flex-wrap justify-center gap-6 text-xs text-neutral-400 font-bold uppercase tracking-wider font-display">
            <a href="#lessons" className="hover:text-amber-400 transition-colors">Aulas</a>
            <a href="#bonuses" className="hover:text-amber-400 transition-colors">Bônus</a>
            <a href="#pricing" className="hover:text-amber-400 transition-colors">Garantir Vaga</a>
            <a href="#faq" className="hover:text-amber-400 transition-colors">FAQ</a>
          </div>

          {/* Support Contacts */}
          <div className="flex items-center gap-2 text-neutral-400 text-xs font-mono">
            <Mail className="w-4 h-4 text-amber-400 shrink-0" />
            <span>
              Suporte:{" "}
              <a
                href="mailto:andregarciacontact@gmail.com"
                className="text-white hover:text-amber-400 cursor-pointer font-bold transition-colors"
              >
                andregarciacontact@gmail.com
              </a>
            </span>
          </div>

        </div>

        {/* Legal terms boilerplate warnings (essential for Ads platforms like Google/Facebook Ads) */}
        <div className="space-y-4 text-[10px] text-neutral-600 leading-relaxed font-sans font-light">
          <p>
            <strong>Aviso de Isenção de Responsabilidade:</strong> As técnicas e exercícios ensinados no curso "Mão de Ferro" exigem prática dedicada. Os resultados individuais podem variar de acordo com o nível prévio de habilidade do aluno e o tempo dedicado diariamente aos treinos. O suporte personalizado do Fórum de Dúvidas é fornecido diretamente pelo professor André Garcia ou sua equipe de instrutores autorizados, com tempo de resposta habitual de até 48 horas úteis.
          </p>
          <p>
            <strong>Facebook Disclaimer:</strong> Este site não faz parte do site do Facebook ou da Meta Platforms Inc. Além disso, este site NÃO é endossado pelo Facebook de nenhuma maneira. FACEBOOK é uma marca registrada da Meta Platforms, Inc.
          </p>
          <p className="text-center pt-4 text-neutral-500 font-light">
            © {currentYear} Mão de Ferro — Riff Academy. Desenvolvido por André Garcia. Todos os direitos reservados.
          </p>
        </div>

      </div>
    </footer>
  );
}
