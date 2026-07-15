import React, { useState } from "react";
import { X, Lock, CreditCard, QrCode, CheckCircle, ShieldCheck, Copy, ArrowRight, Check } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CheckoutModal({ isOpen, onClose }: CheckoutModalProps) {
  const [step, setStep] = useState<"form" | "paying" | "success">("form");
  const [paymentMethod, setPaymentMethod] = useState<"pix" | "card">("pix");
  
  // Form fields
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [copied, setCopied] = useState(false);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    
    setStep("paying");
  };

  const handleMockPay = () => {
    setStep("success");
  };

  const handleCopyPix = () => {
    setCopied(true);
    navigator.clipboard.writeText("00020101021226830014br.gov.bcb.pix2561api.mercadopago.com/v1/payments/riffacademy1990");
    setTimeout(() => setCopied(false), 2000);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md" id="checkout-modal-overlay">
        
        {/* Backdrop clickable to close */}
        <div className="absolute inset-0 cursor-default" onClick={onClose}></div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3 }}
          className="relative w-full max-w-lg bg-neutral-950/90 border border-white/5 rounded-2xl overflow-hidden shadow-2xl amber-glow z-10 glass metallic-border"
          id="checkout-modal-content"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-neutral-400 hover:text-white transition-colors p-1 rounded-full hover:bg-neutral-900 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Header */}
          <div className="bg-neutral-950/80 px-6 py-4 border-b border-white/5 flex items-center gap-3">
            <div className="p-2 bg-amber-950/60 border border-amber-500/20 rounded-lg text-amber-400 shrink-0">
              <Lock className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-display font-black italic text-white uppercase tracking-widest">Checkout Seguro</h3>
              <p className="text-[10px] text-neutral-400 uppercase font-light">Seus dados estão protegidos com criptografia SSL</p>
            </div>
          </div>

          {/* Modal steps */}
          <div className="p-6 md:p-8 space-y-6">

            {step === "form" && (
              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div className="text-center pb-2">
                  <span className="text-[10px] text-amber-400 font-extrabold tracking-widest uppercase bg-neutral-950/90 border border-white/10 py-1 px-3.5 rounded font-display amber-glow">Garanta sua Vaga</span>
                  <h4 className="text-lg font-display font-black italic text-white uppercase tracking-tight mt-3">Mão de Ferro — Riff Academy</h4>
                  <p className="text-xs text-neutral-400 mt-1 font-light">Preencha seus dados para receber o login imediato por e-mail.</p>
                </div>

                {/* Input Name */}
                <div className="space-y-1.5 text-left">
                  <label className="text-[10px] text-neutral-300 font-bold uppercase tracking-widest block font-display">Nome Completo</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Seu nome completo"
                    className="w-full bg-neutral-900 border border-white/5 text-sm rounded-xl px-4 py-3 text-white focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all font-sans font-light"
                  />
                </div>

                {/* Input Email */}
                <div className="space-y-1.5 text-left">
                  <label className="text-[10px] text-neutral-300 font-bold uppercase tracking-widest block font-display">E-mail para entrega do curso</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Ex: joao@email.com"
                    className="w-full bg-neutral-900 border border-white/5 text-sm rounded-xl px-4 py-3 text-white focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all font-sans font-light"
                  />
                  <span className="text-[10px] text-neutral-500 block font-light">Dica: Revise se digitou corretamente para evitar problemas de entrega.</span>
                </div>

                {/* Payment Method Selector */}
                <div className="space-y-1.5 text-left">
                  <label className="text-[10px] text-neutral-300 font-bold uppercase tracking-widest block font-display">Forma de Pagamento</label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod("pix")}
                      className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl border text-xs md:text-sm font-bold uppercase tracking-wider transition-all cursor-pointer ${
                        paymentMethod === "pix"
                          ? "bg-neutral-900 border-amber-500 text-white shadow-md amber-glow"
                          : "bg-neutral-950/50 border-white/5 text-neutral-400 hover:text-white"
                      }`}
                    >
                      <QrCode className="w-4 h-4 text-amber-400" />
                      <span>Pix (Liberado na Hora)</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentMethod("card")}
                      className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl border text-xs md:text-sm font-bold uppercase tracking-wider transition-all cursor-pointer ${
                        paymentMethod === "card"
                          ? "bg-neutral-900 border-amber-500 text-white shadow-md amber-glow"
                          : "bg-neutral-950/50 border-white/5 text-neutral-400 hover:text-white"
                      }`}
                    >
                      <CreditCard className="w-4 h-4 text-amber-400" />
                      <span>Cartão</span>
                    </button>
                  </div>
                </div>

                {/* Price tag */}
                <div className="bg-neutral-950/70 rounded-xl p-4 flex items-center justify-between border border-white/5">
                  <span className="text-xs text-neutral-300 uppercase font-semibold font-display">Valor Total:</span>
                  <div className="text-right">
                    <span className="text-[10px] text-neutral-500 line-through block font-light">R$ 97,00</span>
                    <span className="text-sm font-black text-amber-400 font-mono">R$ 49,90</span>
                  </div>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full bg-amber-500 hover:bg-amber-400 text-black font-display font-black text-sm md:text-base py-3.5 rounded-xl uppercase tracking-wider amber-glow active:scale-98 transition-all duration-200 cursor-pointer flex items-center justify-center gap-2"
                >
                  <span>Avançar para Pagamento</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}

            {step === "paying" && (
              <div className="space-y-6 text-center">
                {paymentMethod === "pix" ? (
                  <div className="space-y-4">
                    <span className="text-xs text-amber-400 font-extrabold uppercase tracking-widest font-display">Código Pix Gerado</span>
                    <h4 className="text-lg font-display font-black italic text-white uppercase tracking-tight">Escaneie o QR Code</h4>
                    
                    {/* Fake QR Code */}
                    <div className="w-44 h-44 bg-white p-3 rounded-2xl mx-auto border border-neutral-200 flex items-center justify-center shadow-lg shadow-black/40">
                      <img
                        src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=riffacademy-mao-de-ferro-simulated-payment-link-49-90"
                        alt="Pix QR Code"
                        className="w-full h-full object-contain"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    <p className="text-xs text-neutral-400 max-w-sm mx-auto font-light">
                      Escaneie com o app do seu banco. O acesso é liberado no seu e-mail <strong className="text-white">({email})</strong> em menos de 1 minuto após o pagamento.
                    </p>

                    {/* Copiar código pix */}
                    <div className="flex gap-2 max-w-sm mx-auto">
                      <input
                        type="text"
                        readOnly
                        value="00020101021226830014br.gov.bcb.pix25..."
                        className="flex-1 bg-neutral-900 border border-white/5 text-neutral-400 text-xs rounded-xl px-3 py-2 focus:outline-none"
                      />
                      <button
                        onClick={handleCopyPix}
                        className="bg-neutral-800 hover:bg-neutral-700 text-white font-bold text-xs py-2 px-4 rounded-xl flex items-center gap-1.5 cursor-pointer active:scale-95 transition-all"
                      >
                        {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                        <span>{copied ? "Copiado!" : "Copiar"}</span>
                      </button>
                    </div>

                    <div className="border-t border-white/5 pt-6 flex flex-col gap-2">
                      <button
                        onClick={handleMockPay}
                        className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-display font-black text-sm py-3 rounded-xl uppercase tracking-wider cursor-pointer active:scale-95 transition-all"
                      >
                        Simular Confirmação de Pix (Demo)
                      </button>
                      <button
                        onClick={() => setStep("form")}
                        className="text-xs text-neutral-400 hover:text-white transition-colors uppercase font-semibold py-1 font-display"
                      >
                        Voltar para os Dados
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4 text-left">
                    <div className="text-center space-y-1 mb-4">
                      <span className="text-xs text-amber-400 font-extrabold uppercase tracking-widest font-display">Informações do Cartão</span>
                      <h4 className="text-lg font-display font-black italic text-white uppercase tracking-tight">Dados do Cartão de Crédito</h4>
                    </div>

                    <div className="space-y-3">
                      {/* Card Number */}
                      <div className="space-y-1">
                        <label className="text-[10px] text-neutral-400 font-bold uppercase tracking-widest block font-display">Número do Cartão</label>
                        <input
                          type="text"
                          required
                          placeholder="4444 4444 4444 4444"
                          className="w-full bg-neutral-900 border border-white/5 text-xs rounded-xl px-4 py-3 text-white focus:outline-none focus:border-amber-500 transition-all font-mono"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        {/* Expiry */}
                        <div className="space-y-1">
                          <label className="text-[10px] text-neutral-400 font-bold uppercase tracking-widest block font-display">Validade</label>
                          <input
                            type="text"
                            required
                            placeholder="MM/AA"
                            className="w-full bg-neutral-900 border border-white/5 text-xs rounded-xl px-4 py-3 text-white focus:outline-none focus:border-amber-500 transition-all font-mono"
                          />
                        </div>
                        {/* CVV */}
                        <div className="space-y-1">
                          <label className="text-[10px] text-neutral-400 font-bold uppercase tracking-widest block font-display">CVC / CVV</label>
                          <input
                            type="text"
                            required
                            placeholder="123"
                            className="w-full bg-neutral-900 border border-white/5 text-xs rounded-xl px-4 py-3 text-white focus:outline-none focus:border-amber-500 transition-all font-mono"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="pt-6 border-t border-white/5 space-y-3">
                      <button
                        onClick={handleMockPay}
                        className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-display font-black text-sm py-3.5 rounded-xl uppercase tracking-wider cursor-pointer active:scale-95 transition-all flex items-center justify-center gap-2"
                      >
                        <span>Pagar R$ 49,90</span>
                      </button>
                      <button
                        onClick={() => setStep("form")}
                        className="w-full text-center text-xs text-neutral-400 hover:text-white transition-colors uppercase font-semibold py-1 block font-display"
                      >
                        Voltar para os Dados
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {step === "success" && (
              <div className="space-y-6 text-center py-4" id="checkout-success-state">
                <div className="w-16 h-16 rounded-full bg-emerald-950 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mx-auto animate-bounce">
                  <CheckCircle className="w-10 h-10" />
                </div>

                <div className="space-y-2">
                  <span className="text-xs text-emerald-400 font-extrabold uppercase tracking-widest font-display">Inscrição Confirmada!</span>
                  <h4 className="text-2xl font-display font-black italic text-white uppercase tracking-tight">BEM-VINDO À RIFF ACADEMY</h4>
                  <p className="text-xs text-neutral-300 max-w-sm mx-auto font-light">
                    Parabéns, <strong>{name}</strong>! Seu pagamento de R$ 49,90 foi aprovado com sucesso.
                  </p>
                </div>

                {/* Delivery Box information */}
                <div className="bg-neutral-900 border border-white/5 rounded-2xl p-5 text-left space-y-3">
                  <h5 className="text-xs font-display font-bold text-white uppercase flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    <span>Como Acessar as Aulas:</span>
                  </h5>
                  <ol className="text-xs text-neutral-400 space-y-2 list-decimal list-inside font-light">
                    <li>Enviamos seus dados de acesso imediatos para <strong className="text-white">{email}</strong>.</li>
                    <li>Verifique sua Caixa de Entrada ou aba de Promoções/Spam.</li>
                    <li>Utilize a senha provisória incluída no e-mail para fazer o primeiro login.</li>
                    <li>Seu acesso ao Fórum de Dúvidas já está liberado.</li>
                  </ol>
                </div>

                <button
                  onClick={onClose}
                  className="w-full bg-neutral-900 border border-white/5 hover:bg-neutral-850 text-white font-bold text-sm py-3 rounded-xl uppercase tracking-wider cursor-pointer active:scale-95 transition-all font-display"
                >
                  Fechar Checkout
                </button>
              </div>
            )}

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
