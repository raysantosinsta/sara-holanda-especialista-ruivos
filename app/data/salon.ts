export interface TransformationItem {
  id: string;
  category: "Acobreado" | "Strawberry Blonde" | "Ruivo Natural" | "Ruivo Intenso" | "Correção de Cor";
  toneName: string;
  beforeState: string;
  story: string;
  highlight: string;
  image: string;
  alt: string;
}

export interface SpecialtyItem {
  id: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  idealFor: string;
  swatchColor: string;
  whatsappText: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const SALON_CONFIG = {
  brandName: "Sara Holanda",
  brandSubtitle: "Especialista em Ruivos",
  heroVideoUrl: "/videos/hero-ruivo.mp4",
  /** Substitua pelo número oficial com DDI + DDD (ex: 5511999999999) */
  whatsappNumber: "5500999999999",
  whatsappDisplay: "(00) 99999-9999",
  instagramHandle: "@saraholanda.ruivos",
  instagramUrl: "https://instagram.com/",
  addressLine: "Rua Exemplo, 240 — Bairro Nobre",
  cityState: "Sua Cidade — UF",
  mapsUrl: "https://maps.google.com/",
  openingHours: "Terça a Sábado • 09h às 19h (atendimento com hora marcada)",
  defaultWhatsappMessage:
    "Olá, Sara! Vim pelo seu site e quero agendar uma avaliação para fazer meu ruivo. Posso te contar como está meu cabelo hoje?",
};

export function buildWhatsAppUrl(customMessage?: string): string {
  const text = encodeURIComponent(
    customMessage ?? SALON_CONFIG.defaultWhatsappMessage
  );
  return `https://wa.me/${SALON_CONFIG.whatsappNumber}?text=${text}`;
}

export const METHOD_PILLARS = [
  {
    number: "01",
    title: "Fórmula sob medida para sua pele",
    description:
      "Nada de mistura genérica. Analisamos seu subtom de pele, contraste natural e estilo para criar uma nuance única — do acobreado suave ao ruivo intenso.",
  },
  {
    number: "02",
    title: "Brilho e maciez desde o primeiro dia",
    description:
      "Tratamentos de proteção antes, durante e depois da coloração para que seus fios saiam encorpados, sedosos e com luminosidade de editorial.",
  },
  {
    number: "03",
    title: "Segurança mesmo com histórico químico",
    description:
      "Já tem tintura escura, mechas ou um ruivo que não deu certo? Avaliamos a estrutura do fio para construir a transição com responsabilidade total.",
  },
];

export const TRANSFORMATIONS: TransformationItem[] = [
  {
    id: "acobreado-luminoso",
    category: "Acobreado",
    toneName: "Ruivo Acobreado Luminoso",
    beforeState: "Antes: Castanho escuro com opacidade",
    story:
      "Após diagnóstico e preparação profunda dos fios, alcançamos um cobre quente que acendeu o rosto e trouxe brilho espelhado sem perder a maciez.",
    highlight: "Visagismo + Proteção de Fibra",
    image: "/images/transformacao-acobreado.png",
    alt: "Cabelo ruivo acobreado luminoso com ondas soltas e brilho espelhado",
  },
  {
    id: "strawberry-blonde",
    category: "Strawberry Blonde",
    toneName: "Strawberry Blonde Solar",
    beforeState: "Antes: Loiro oxidado e sem dimensão",
    story:
      "Para quem deseja a leveza do loiro com o charme dourado-rosado do ruivo. Delicado, iluminado e com transição natural na raiz.",
    highlight: "Fórmula Dourado-Cobre",
    image: "/images/transformacao-strawberry.png",
    alt: "Cabelo strawberry blonde com reflexos dourados e rosados sob luz natural",
  },
  {
    id: "ruivo-intenso",
    category: "Ruivo Intenso",
    toneName: "Ruivo Intenso & Marcante",
    beforeState: "Antes: Ruivo desbotado e manchado",
    story:
      "Profundidade, presença e intensidade na medida certa. Uniformizamos da raiz às pontas devolvendo cor rica, movimento e elegância.",
    highlight: "Correção & Saturação de Cor",
    image: "/images/transformacao-intenso.png",
    alt: "Cabelo ruivo intenso profundo com acabamento saudável e luminoso",
  },
  {
    id: "ruivo-natural",
    category: "Ruivo Natural",
    toneName: "Acobreado Natural Elegante",
    beforeState: "Antes: Cabelo virgem buscando mudança sutil",
    story:
      "Um ruivo construído para parecer ter nascido com a cliente: fundo equilibrado, reflexos quentes suaves e manutenção descomplicada.",
    highlight: "Efeito Natural Sob Medida",
    image: "/images/hero-ruivo.png",
    alt: "Mulher com cabelo ruivo acobreado natural e pele iluminada",
  },
];

export const SPECIALTIES: SpecialtyItem[] = [
  {
    id: "acobreado",
    number: "01",
    title: "Ruivo Acobreado",
    tagline: "O clássico luminoso que nunca passa despercebido.",
    description:
      "Vibrante, quente e sofisticado, com reflexos dourados e cobres que refletem a luz a cada movimento e iluminam o rosto instantaneamente.",
    idealFor: "Ideal para quem quer presença elegante e brilho vibrante.",
    swatchColor: "#B65336",
    whatsappText:
      "Olá, Sara! Me apaixonei pelo Ruivo Acobreado e gostaria de avaliar se esse tom combina comigo.",
  },
  {
    id: "natural",
    number: "02",
    title: "Ruivo Natural",
    tagline: "A beleza de quem parece ter nascido ruiva.",
    description:
      "Nuances suaves e orgânicas, com fundo equilibrado e acabamento refinado para quem deseja uma mudança marcante sem perder a naturalidade.",
    idealFor: "Ideal para quem busca sofisticação discreta e leve.",
    swatchColor: "#C8734B",
    whatsappText:
      "Olá, Sara! Quero saber mais sobre o Ruivo Natural e agendar uma avaliação do meu cabelo.",
  },
  {
    id: "strawberry",
    number: "03",
    title: "Strawberry Blonde",
    tagline: "Equilíbrio entre o loiro iluminado e o ruivo delicado.",
    description:
      "Fusão sutil de dourado solar com toque cobre-rosado. Uma assinatura leve, feminina e perfeita para transições suaves.",
    idealFor: "Ideal para loiros naturais, clareados ou peles claras.",
    swatchColor: "#D9926E",
    whatsappText:
      "Olá, Sara! Gostaria de fazer uma avaliação para o tom Strawberry Blonde.",
  },
  {
    id: "intenso",
    number: "04",
    title: "Ruivo Intenso",
    tagline: "Personalidade, profundidade e magnetismo.",
    description:
      "Tons mais ricos, fechados e intensos para mulheres que desejam impacto visual marcante com acabamento luxuoso e zero aspecto opaco.",
    idealFor: "Ideal para quem ama contraste forte e cor profunda.",
    swatchColor: "#8C2F2B",
    whatsappText:
      "Olá, Sara! Tenho interesse no Ruivo Intenso e gostaria de agendar uma avaliação.",
  },
  {
    id: "correcao",
    number: "05",
    title: "Correção de Cor",
    tagline: "Resgatamos a harmonia do seu cabelo.",
    description:
      "Remoção de manchas, uniformização entre raiz e pontas e transição segura de cabelos pretos, castanhos ou loiros para o ruivo dos sonhos.",
    idealFor: "Ideal para quem já pintou antes e quer acertar de vez.",
    swatchColor: "#A94E36",
    whatsappText:
      "Olá, Sara! Preciso de uma Correção de Cor para chegar no ruivo ideal com segurança.",
  },
  {
    id: "manutencao",
    number: "06",
    title: "Manutenção & Brilho",
    tagline: "Um ruivo bonito exige continuidade inteligente.",
    description:
      "Retoque de raiz preciso, banho de brilho personalizado e reposição lipídica para manter seu ruivo vivo, sedoso e uniforme por muito mais tempo.",
    idealFor: "Ideal para quem já é ruiva e quer cor sempre impecável.",
    swatchColor: "#6B272D",
    whatsappText:
      "Olá, Sara! Já sou ruiva e quero agendar minha manutenção e banho de brilho.",
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "Eu tinha pavor de estragar meu cabelo saindo do castanho escuro. A Sara analisou cada detalhe com calma e o resultado ficou muito mais bonito e saudável do que eu imaginava. Nunca recebi tantos elogios!",
    author: "Camila M.",
    service: "Transição para Ruivo Acobreado",
  },
  {
    quote:
      "Já tinha tentado ficar ruiva duas vezes em outros lugares e sempre desbotava manchado. Com ela meu acobreado ficou uniforme, com um brilho surreal e combinando perfeitamente com a minha pele.",
    author: "Larissa R.",
    service: "Correção de Cor & Visagismo",
  },
  {
    quote:
      "O atendimento é sem pressa, acolhedor e você sente que está nas mãos de quem realmente entende do assunto. Hoje não troco meu strawberry blonde por nada.",
    author: "Beatriz S.",
    service: "Strawberry Blonde",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Preciso descolorir o cabelo para ficar ruiva?",
    answer:
      "Nem sempre. Tudo depende da cor atual dos seus fios, se há coloração escura acumulada e do tom de ruivo desejado. Na avaliação, analisamos seu histórico e definimos o caminho mais seguro para alcançar a cor sem comprometer a saúde capilar.",
  },
  {
    question: "O ruivo desbota muito rápido?",
    answer:
      "O ruivo é uma cor vibrante que pede técnica certa desde a primeira aplicação. Quando o fundo é preparado corretamente, a fórmula tem o equilíbrio ideal de pigmentos e você recebe a orientação certa para casa, a cor desbota de forma uniforme, elegante e dura muito mais.",
  },
  {
    question: "Tenho cabelo com tintura escura, progressiva ou mechas. Posso fazer?",
    answer:
      "Na maioria dos casos, sim — com planejamento. Avaliamos a elasticidade, resistência e histórico químico dos seus fios (e realizamos teste de mecha quando necessário) para garantir uma transformação bonita e segura.",
  },
  {
    question: "Como funciona a avaliação pelo WhatsApp?",
    answer:
      "É simples e acolhedora: você clica no botão do WhatsApp, envia fotos atuais do seu cabelo na luz natural e uma referência do ruivo que deseja. A partir disso, orientamos as possibilidades, tempo de atendimento e horários disponíveis.",
  },
];
