import { Lesson, Bonus, Testimonial, FAQItem } from "./types";

export const LESSONS: Lesson[] = [
  {
    id: "lesson-1",
    number: 1,
    title: "A Base do Aço — Palm Mute & Mão Direita",
    duration: "22 min",
    description: "Domine o abafamento de cordas definitivo das bandas de heavy metal e rock clássico.",
    benefit: "Aprenda a criar aquela base pesada, limpa e percussiva, eliminando ruídos indesejados nas cordas soltas.",
    skills: ["Técnica de Palm Mute", "Apoio de Pulso", "Ataque de Palheta", "Controle de Ruído"]
  },
  {
    id: "lesson-2",
    number: 2,
    title: "Fúria Alternada — Sincronia & Velocidade",
    duration: "25 min",
    description: "Sincronize perfeitamente a palhetada alternada entre a mão esquerda e a mão direita.",
    benefit: "Aumente drasticamente a velocidade de execução dos seus riffs com precisão cirúrgica e zero fadiga muscular.",
    skills: ["Palhetada Alternada", "Sincronismo de Mãos", "Economia de Movimento", "Exercícios de Velocidade"]
  },
  {
    id: "lesson-3",
    number: 3,
    title: "Acelerando a Distorção — Power Chords Dinâmicos",
    duration: "20 min",
    description: "Aprenda transições velozes e seguras usando power chords pelo braço inteiro.",
    benefit: "Crie bases enérgicas, mude de acordes instantaneamente sem titubear e dê volume massivo para o som da sua guitarra.",
    skills: ["Power Chords Rápidos", "Slides de Conexão", "Variações de Quinta", "Rítmica Avançada"]
  },
  {
    id: "lesson-4",
    number: 4,
    title: "Atitude e Expressão — Ornamentos & Riffs Marcantes",
    duration: "28 min",
    description: "Adicione alma ao seu toque usando slides, bends certeiros e vibratos pesados.",
    benefit: "Transforme riffs simples em melodias inesquecíveis que grudam na cabeça de quem ouve, com pura atitude Rock 'n' Roll.",
    skills: ["Bends e Vibratos", "Slides Agressivos", "Fraseado de Guitarra Solo/Base", "Articulação de Riffs"]
  }
];

export const BONUSES: Bonus[] = [
  {
    id: "bonus-forum",
    title: "Fórum de Dúvidas Direto com André Garcia",
    value: "R$ 197,00",
    description: "Esqueça cursos onde você assiste às aulas e fica abandonado. No nosso fórum exclusivo, você posta suas dúvidas e o próprio André Garcia responde diretamente, analisando seu progresso."
  },
  {
    id: "bonus-harmonics",
    title: "Módulo Secreto: Harmônicos Artificiais (Pinch Harmonics)",
    value: "R$ 97,00",
    description: "A técnica lendária para fazer sua guitarra 'gritar'. Domine o posicionamento do dedão e o ataque exato da palheta para arrancar agudos furiosos no meio dos seus riffs.",
    badge: "Apenas para os 50 primeiros compradores"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    name: "Rodrigo Mendonça",
    role: "Aluno Mão de Ferro",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150&h=150",
    text: "Eu tentava tocar riffs do Metallica mas o som saía todo sujo e embolado. Com a primeira aula sobre Palm Mute do André, eu entendi o erro bobo de postura que cometia há anos. Em 2 semanas meu som mudou da água para o vinho. Vale muito a pena!",
    rating: 5
  },
  {
    id: "test-2",
    name: "Thiago Soares",
    role: "Aluno Mão de Ferro",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150",
    text: "O bônus de Harmônico Artificial sozinho vale mais do que os R$ 49,90 cobrados. O André é muito direto ao ponto, não fica de enrolação teórica chata. Eu finalmente entendi o macete físico do dedão para tirar aquele 'grito' da guitarra!",
    rating: 5
  },
  {
    id: "test-3",
    name: "Lucas Fonseca",
    role: "Aluno Mão de Ferro",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=150&h=150",
    text: "Achei que o fórum era conversa fiada, mas o próprio André me respondeu na plataforma. Gravei um vídeo curto pelo celular mostrando meu treino, ele apontou onde eu estava tensionando a mão direita e destravou minha palhetada. Excelente suporte!",
    rating: 5
  }
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: "faq-1",
    question: "O preço de R$ 49,90 é mensal ou pagamento único?",
    answer: "É pagamento ÚNICO! Você paga apenas R$ 49,90 uma vez e tem acesso vitalício completo a todo o conteúdo, materiais de apoio e ao bônus do Fórum de Dúvidas, sem nenhuma mensalidade ou taxa recorrente oculta."
  },
  {
    id: "faq-2",
    question: "Eu sou iniciante na guitarra. Consigo acompanhar as aulas?",
    answer: "Sim, perfeitamente! As aulas começam desde os fundamentos anatômicos da mão direita e postura, indo passo a passo até os riffs mais enérgicos. Se você já consegue fazer acordes simples ou ler tablaturas básicas, você vai evoluir incrivelmente rápido."
  },
  {
    id: "faq-3",
    question: "Como vou receber o acesso ao curso?",
    answer: "Imediatamente após a aprovação do pagamento. Você receberá um e-mail automático com seus dados de login e link de acesso à nossa plataforma exclusiva de membros. Pagamentos via Pix ou Cartão de Crédito liberam o acesso em menos de 2 minutos."
  },
  {
    id: "faq-4",
    question: "Como funciona o fórum de dúvidas direto com o professor?",
    answer: "Abaixo de cada uma das aulas na nossa plataforma existe uma seção dedicada de comentários e perguntas. Você pode digitar sua dúvida ou até colar links de vídeos seus tocando para que o André Garcia analise sua postura e execução, dando um feedback personalizado."
  },
  {
    id: "faq-5",
    question: "E se eu não gostar das aulas? Existe alguma garantia?",
    answer: "Sim, risco zero! Nós oferecemos uma Garantia Incondicional de 7 dias. Se por qualquer motivo você achar que o curso não é para você, basta solicitar o reembolso na plataforma de pagamento ou nos enviar um e-mail dentro desse prazo e devolveremos 100% do seu dinheiro de volta."
  }
];
