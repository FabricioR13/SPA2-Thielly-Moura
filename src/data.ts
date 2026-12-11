export type Service = {
  id: string;
  name: string;
  price: string;
  duration: string;
  description: string;
  includes: string[];
  image: string;
  featured?: boolean;
};

export const headSpaServices: Service[] = [
  {
    id: "headspa-simples",
    name: "Head Spa Simples",
    price: "R$ 200",
    duration: "1 h",
    description:
      "O começo perfeito para desacelerar: terapia capilar com massagem craniana e facial.",
    includes: [
      "Terapia Head Spa (massagem craniana)",
      "Lavagem e hidratação dos cabelos",
      "Produtos selecionados",
      "Massagem facial",
    ],
    image:
      "https://images.pexels.com/photos/23349910/pexels-photo-23349910.jpeg?auto=compress&cs=tinysrgb&w=900&h=1100&dpr=2",
  },
  {
    id: "headspa-plus",
    name: "Head Spa Plus",
    price: "R$ 250",
    duration: "1 h 20 min",
    description:
      "O ritual mais pedido: começa com escalda pés e envolve corpo, mente e cabelos.",
    includes: [
      "Escalda pés relaxante",
      "Terapia Head Spa (massagem craniana)",
      "Lavagem e hidratação dos cabelos",
      "Produtos selecionados",
      "Massagem facial",
    ],
    image:
      "https://images.pexels.com/photos/23349902/pexels-photo-23349902.jpeg?auto=compress&cs=tinysrgb&w=900&h=1100&dpr=2",
    featured: true,
  },
  {
    id: "headspa-premium",
    name: "Head Spa Premium",
    price: "R$ 300",
    duration: "1 h 45 min",
    description:
      "A experiência completa, com máscara facial e cuidados de pele para renovar por inteiro.",
    includes: [
      "Escalda pés relaxante",
      "Terapia Head Spa (massagem craniana)",
      "Lavagem e hidratação dos cabelos",
      "Massagem facial",
      "Máscara facial",
    ],
    image:
      "https://images.pexels.com/photos/23349908/pexels-photo-23349908.jpeg?auto=compress&cs=tinysrgb&w=900&h=1100&dpr=2",
  },
];

export type Massage = {
  name: string;
  description: string;
  results: string[];
  icon: "relax" | "therapeutic" | "drainage" | "modeling" | "post";
};

export const massages: Massage[] = [
  {
    name: "Massagem Relaxante",
    description:
      "Reduz o estresse, alivia tensões e proporciona relaxamento profundo para corpo e mente.",
    results: ["Mais leveza", "Mais calma", "Mais você"],
    icon: "relax",
  },
  {
    name: "Massagem Terapêutica",
    description:
      "Alivia dores musculares, melhora a circulação e devolve mobilidade e bem-estar.",
    results: ["Alívio", "Equilíbrio", "Qualidade de vida"],
    icon: "therapeutic",
  },
  {
    name: "Drenagem Linfática",
    description:
      "Reduz inchaços, melhora a circulação e promove leveza e sensação de bem-estar.",
    results: ["Desincha", "Detox", "Leveza"],
    icon: "drainage",
  },
  {
    name: "Massagem Modeladora",
    description:
      "Trabalha o corpo com manobras intensas, auxiliando no contorno e na firmeza da pele.",
    results: ["Contorno", "Firmeza", "Circulação"],
    icon: "modeling",
  },
  {
    name: "Pós-operatório",
    description:
      "Acompanhamento cuidadoso após cirurgias, reduzindo inchaços e auxiliando na recuperação.",
    results: ["Recuperação", "Conforto", "Cuidado"],
    icon: "post",
  },
];

export type Pack = {
  name: string;
  price: string;
  perSession: string;
  duration: string;
  description: string;
  highlight?: boolean;
};

export const packs: Pack[] = [
  {
    name: "Pacote de Massagem — 5 sessões",
    price: "R$ 650",
    perSession: "R$ 130 por sessão",
    duration: "1 h cada sessão",
    description:
      "Massagem corporal: terapêutica, relaxante, drenagem, modeladora ou pós-operatório.",
  },
  {
    name: "Pacote de Massagem — 10 sessões",
    price: "R$ 1.100",
    perSession: "R$ 110 por sessão",
    duration: "1 h cada sessão",
    description:
      "Massagem corporal: terapêutica, drenagem, modeladora ou pós-operatório. Economia de R$ 400.",
    highlight: true,
  },
];

export const comboAniversariante = {
  title: "Combo Aniversariante",
  duration: "2 h de atendimento",
  items: [
    "Head Spa Premium completo",
    "Massagem relaxante corporal completa",
    "Mimo especial surpresa",
    "Uma bebida a sua escolha",
  ],
  price: "Valor sob consulta",
};

export const benefits = [
  {
    icon: "lotus",
    title: "Alívio do estresse",
    text: "e da tensão acumulada no dia a dia",
  },
  {
    icon: "drop",
    title: "Melhora da circulação",
    text: "e da retenção de líquidos",
  },
  {
    icon: "hands",
    title: "Alívio de dores",
    text: "e desconfortos musculares",
  },
  {
    icon: "mind",
    title: "Equilíbrio físico",
    text: "e mental, com mais qualidade de sono",
  },
] as const;

export const marqueeItems = [
  "Head Spa",
  "Massagem Relaxante",
  "Massagem Terapêutica",
  "Drenagem Linfática",
  "Massagem Modeladora",
  "Escalda Pés",
  "Massagem Facial",
  "Pós-operatório",
  "Pacotes e Experiências",
];

export const processSteps = [
  {
    number: "01",
    title: "Escolha o seu ritual",
    text: "Navegue pelos serviços, veja duração e valores e escolha o que mais combina com o seu momento.",
  },
  {
    number: "02",
    title: "Envie uma mensagem",
    text: "Fale com a Thielly pelo WhatsApp ou agende direto pelo link de agendamento online.",
  },
  {
    number: "03",
    title: "Confirme o horário",
    text: "Você recebe a confirmação da data e todas as orientações para o seu atendimento.",
  },
  {
    number: "04",
    title: "Apenas relaxe",
    text: "Chegue com 10 minutos de antecedência e deixe o resto por conta do cuidado.",
  },
];

export const testimonials = [
  {
    name: "Marina A.",
    service: "Head Spa Premium",
    text: "Simplesmente a melhor experiência que já vivi. Saí de lá outra pessoa: leve, descansada e com o cabelo lindo. O ambiente é impecável e o acolhimento é de outro nível.",
  },
  {
    name: "Carolina S.",
    service: "Massagem Relaxante",
    text: "Cheguei com muitas dores no pescoço e nas costas. Depois de uma sessão, o alívio foi imediato. A Thielly tem mãos mágicas e uma atenção que faz toda a diferença.",
  },
  {
    name: "Jéssica R.",
    service: "Drenagem Linfática",
    text: "Faço drenagem semanalmente e a diferença no corpo é visível: menos inchaço, mais disposição. Profissional extremamente capacitada e pontual.",
  },
  {
    name: "Patrícia M.",
    service: "Pacote 10 sessões",
    text: "Fechei o pacote e foi o melhor investimento em mim mesma. Cada sessão é um momento só meu, com ambiente limpo, cheiroso e relaxante. Recomendo de olhos fechados.",
  },
  {
    name: "Aline V.",
    service: "Combo Aniversariante",
    text: "Presenteei a minha mãe no aniversário dela e foi inesquecível. Ela amou o mimo surpresa e a massagem. Virei cliente fiel do SPA Thielly Moura!",
  },
];

export const faqs = [
  {
    q: "O que é Head Spa?",
    a: "É uma terapia capilar de origem japonesa que combina lavagem, massagem craniana, cervical e facial com produtos selecionados. Alivia o estresse, melhora a circulação do couro cabeludo, estimula o relaxamento profundo e ainda deixa os cabelos nutridos e brilhantes.",
  },
  {
    q: "Como faço para agendar meu horário?",
    a: "É muito simples: você pode enviar uma mensagem pelo WhatsApp, chamar no Instagram ou usar o link de agendamento online. Trabalhamos somente com horário marcado, garantindo exclusividade e atenção total durante o seu atendimento.",
  },
  {
    q: "Preciso lavar o cabelo antes de ir?",
    a: "Não! A lavagem faz parte do ritual do Head Spa e é realizada no espaço com produtos selecionados. Basta chegar com 10 minutos de antecedência e aproveitar o momento.",
  },
  {
    q: "Qual a diferença entre o Head Spa Simples, Plus e Premium?",
    a: "O Simples (1 h) inclui terapia head spa, lavagem, hidratação e massagem facial. O Plus (1 h 20 min) adiciona o escalda pés. Já o Premium (1 h 45 min) traz escalda pés, máscara facial e todos os cuidados do ritual completo.",
  },
  {
    q: "Posso acrescentar uma massagem ao meu Head Spa?",
    a: "Sim! Você pode acrescentar uma massagem relaxante completa ao seu Head Spa por apenas R$ 100. Também combinamos técnicas conforme a sua necessidade — fale com a gente antes do atendimento.",
  },
  {
    q: "Como funcionam os pacotes de massagem?",
    a: "Os pacotes de 5 sessões (R$ 650) e 10 sessões (R$ 1.100) são válidos para massagem corporal: terapêutica, relaxante, drenagem, modeladora ou pós-operatório. As sessões têm 1 hora cada e podem ser agendadas conforme a sua rotina.",
  },
  {
    q: "Quais as formas de pagamento?",
    a: "Aceitamos PIX, cartão de crédito e débito. Os pacotes podem ser pagos à vista ou divididos — as condições são combinadas no momento do agendamento pelo WhatsApp.",
  },
  {
    q: "Onde fica o espaço e tem estacionamento?",
    a: "Estamos no Centro de Sapucaia do Sul - RS, na R. Prof. Francisco Brochado da Rocha, 222 — Sala 203. A localização é de fácil acesso, com opções de estacionamento na região. Enviamos a localização exata pelo WhatsApp.",
  },
];

export const stats = [
  { value: 7, suffix: "+", label: "Anos de experiência" },
  { value: 2000, suffix: "+", label: "Atendimentos realizados" },
  { value: 5, suffix: "", label: "Técnicas de massagem" },
  { value: 100, suffix: "%", label: "Horário marcado" },
];
