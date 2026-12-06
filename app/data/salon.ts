export interface TransformationItem {
  id: string;
  category:
    | "Acobreado"
    | "Strawberry Blonde"
    | "Ruivo Natural"
    | "Ruivo Intenso"
    | "Correção de Cor";
  toneName: string;
  beforeState: string;
  story: string;
  highlight: string;
  videoUrl: string;
  coverUrl: string;
  fallbackVariant: "acobreado" | "strawberry" | "intenso" | "natural";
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
  specialistVideoUrl: "/videos/apresentacao-sara.mp4",
  whatsappNumber: "558592311943",
  whatsappDisplay: "+55 85 9231-1943",
  instagramHandle: "@saraholandaruivos",
  instagramUrl:
    "https://www.instagram.com/saraholandaruivos?fqnt=MWoxY2U2NmIxMTFnMA==",
  addressLine: "Rua Prof. Dias da Rocha, 751 — Meireles",
  cityState: "Fortaleza — CE",
  mapsUrl: "https://share.google/MD6U1Syti2hPJW0is",
  openingHours: "Terça a sábado, das 8h30 às 19h",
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
    id: "transformacao-1",
    category: "Acobreado",
    toneName: "Ruivo Acobreado Luminoso",
    beforeState: "Antes: Castanho escuro com opacidade",
    story:
      "Após diagnóstico e preparação profunda dos fios, alcançamos um cobre quente que acendeu o rosto e trouxe brilho espelhado sem perder a maciez.",
    highlight: "Visagismo + Proteção de Fibra",
    videoUrl: "/videos/transformacao-1.mp4",
    coverUrl: "/images/transformacoes/capa-1.jpg",
    fallbackVariant: "acobreado",
  },
  {
    id: "transformacao-2",
    category: "Strawberry Blonde",
    toneName: "Strawberry Blonde Solar",
    beforeState: "Antes: Loiro oxidado e sem dimensão",
    story:
      "Para quem deseja a leveza do loiro com o charme dourado-rosado do ruivo. Delicado, iluminado e com transição natural na raiz.",
    highlight: "Fórmula Dourado-Cobre",
    videoUrl: "/videos/transformacao-2.mp4",
    coverUrl: "/images/transformacoes/capa-2.jpg",
    fallbackVariant: "strawberry",
  },
  {
    id: "transformacao-3",
    category: "Ruivo Intenso",
    toneName: "Ruivo Intenso & Marcante",
    beforeState: "Antes: Ruivo desbotado e manchado",
    story:
      "Profundidade, presença e intensidade na medida certa. Uniformizamos da raiz às pontas devolvendo cor rica, movimento e elegância.",
    highlight: "Correção & Saturação de Cor",
    videoUrl: "/videos/transformacao-3.mp4",
    coverUrl: "/images/transformacoes/capa-3.jpg",
    fallbackVariant: "intenso",
  },
  {
    id: "transformacao-4",
    category: "Ruivo Natural",
    toneName: "Acobreado Natural Elegante",
    beforeState: "Antes: Cabelo virgem buscando mudança sutil",
    story:
      "Um ruivo construído para parecer ter nascido com a cliente: fundo equilibrado, reflexos quentes suaves e manutenção descomplicada.",
    highlight: "Efeito Natural Sob Medida",
    videoUrl: "/videos/transformacao-4.mp4",
    coverUrl: "/images/transformacoes/capa-4.jpg",
    fallbackVariant: "natural",
  },
  {
    id: "transformacao-5",
    category: "Correção de Cor",
    toneName: "Uniformização & Brilho Cobre",
    beforeState: "Antes: Manchas entre raiz e comprimento",
    story:
      "Equilibramos o fundo de clareamento para eliminar faixas marcadas, devolvendo cor contínua, toque sedoso e reflexo vivo sob a luz natural.",
    highlight: "Correção de Raiz às Pontas",
    videoUrl: "/videos/transformacao-5.mp4",
    coverUrl: "/images/transformacoes/capa-5.jpg",
    fallbackVariant: "acobreado",
  },
  {
    id: "transformacao-6",
    category: "Acobreado",
    toneName: "Cobre Dourado Acetinado",
    beforeState: "Antes: Fios ressecados e sem vida",
    story:
      "Combinação de pigmento acobreado quente com tratamento reconstrutor simultâneo, garantindo movimento leve e brilho de espelho.",
    highlight: "Cor + Tratamento Lipídico",
    videoUrl: "/videos/transformacao-6.mp4",
    coverUrl: "/images/transformacoes/capa-6.jpg",
    fallbackVariant: "acobreado",
  },
  {
    id: "transformacao-7",
    category: "Ruivo Natural",
    toneName: "Ruivo Canela Sofisticado",
    beforeState: "Antes: Castanho médio buscando iluminação",
    story:
      "Nuance quente e elegante para peles neutras e quentes, com reflexos sutis que valorizam o olhar sem exigir retoques agressivos.",
    highlight: "Harmonia de Subtom",
    videoUrl: "/videos/transformacao-7.mp4",
    coverUrl: "/images/transformacoes/capa-7.jpg",
    fallbackVariant: "natural",
  },
  {
    id: "transformacao-8",
    category: "Strawberry Blonde",
    toneName: "Acobreado Claro Rosado",
    beforeState: "Antes: Mechas antigas sem definição",
    story:
      "Suavizamos a transição das mechas com uma mistura solar rosé-cobre que trouxe delicadeza, luminosidade facial e pontas seladas.",
    highlight: "Transição Suave de Mechas",
    videoUrl: "/videos/transformacao-8.mp4",
    coverUrl: "/images/transformacoes/capa-8.jpg",
    fallbackVariant: "strawberry",
  },
  {
    id: "transformacao-9",
    category: "Ruivo Intenso",
    toneName: "Cobre Profundo Editorial",
    beforeState: "Antes: Cor apagada após lavagens",
    story:
      "Fórmula de alta fixação para quem ama ruivos marcantes com durabilidade superior, cutículas alinhadas e contraste luxuoso.",
    highlight: "Alta Fixação de Pigmento",
    videoUrl: "/videos/transformacao-9.mp4",
    coverUrl: "/images/transformacoes/capa-9.jpg",
    fallbackVariant: "intenso",
  },
  {
    id: "transformacao-10",
    category: "Correção de Cor",
    toneName: "Transição Segura para o Ruivo",
    beforeState: "Antes: Histórico de coloração escura",
    story:
      "Planejamento estratégico respeitando a resistência dos fios até alcançar um ruivo acobreado vibrante, saudável e cheio de balanço.",
    highlight: "Segurança Capilar Total",
    videoUrl: "/videos/transformacao-10.mp4",
    coverUrl: "/images/transformacoes/capa-10.jpg",
    fallbackVariant: "acobreado",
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

export interface SalonPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
}

export const SALON_PHOTOS: SalonPhoto[] = [
  {
    id: "s1",
    src: "/s1.jpeg",
    alt: "Espaço do atelier Sara Holanda — ambiente acolhedor e elegante",
    caption: "Atelier & Cuidado • Luz natural e acolhimento",
  },
  {
    id: "s2",
    src: "/s2.jpeg",
    alt: "Detalhes do salão especialista em ruivos — conforto e estrutura",
    caption: "Ambiente Acolhedor & Exclusivo",
  },
  {
    id: "s3",
    src: "/s3.jpeg",
    alt: "Área de atendimento personalizado no salão Sara Holanda",
    caption: "Conforto, luz natural e atenção exclusiva",
  },
  {
    id: "s4",
    src: "/s4.jpeg",
    alt: "Interior sofisticado do salão preparado para receber clientes",
    caption: "Um momento pensado para você",
  },
];
