export type Product = {
  id: number;
  nome: string;
  cat: "andaimes" | "escoras" | "containers";
  imgKey: "andaime" | "escora" | "container";
  badge: string;
  desc: string;
  feats: string[];
};

export const imageMap: Record<Product["imgKey"], string> = {
  andaime: "/images/andaimes.jpeg",
  escora: "/images/escoramento-metalico.jpeg",
  container: "/images/container.jpeg",
};

export const produtos: Product[] = [
  {
    id: 1,
    nome: "Andaime Tubular com Rodas",
    cat: "andaimes",
    imgKey: "andaime",
    badge: "Mais Alugado",
    desc: "Andaime tubular galvanizado com rodas tracionadas. Mobilidade total no canteiro de obras.",
    feats: [
      "Tubos em aço galvanizado",
      "Rodas com trava de segurança",
      "Capacidade de 200kg/m²",
      "Guarda-corpo incluso",
      "Locação diária, semanal ou mensal",
      "Entrega e retirada inclusa",
    ],
  },
  {
    id: 2,
    nome: "Andaime Fachadeiro",
    cat: "andaimes",
    imgKey: "andaime",
    badge: "",
    desc: "Andaime fachadeiro para trabalhos em altura. Ideal para pintura, revestimento e manutenção de fachadas.",
    feats: [
      "Estrutura modular",
      "Plataforma antiderrapante",
      "Guarda-corpo incluso",
      "Normas NR-18 atendidas",
      "Entrega e montagem",
    ],
  },
  {
    id: 3,
    nome: "Andaime Roseta",
    cat: "andaimes",
    imgKey: "andaime",
    badge: "Novidade",
    desc: "Sistema avançado com encaixe por roseta. Alta flexibilidade e rapidez na montagem.",
    feats: [
      "Encaixe por pino cônico",
      "Montagem sem parafusos",
      "Alta flexibilidade",
      "Resistência superior",
      "Para obras complexas",
    ],
  },
  {
    id: 4,
    nome: "Escoramento Metálico de Laje",
    cat: "escoras",
    imgKey: "escora",
    badge: "Mais Alugado",
    desc: "Sistema completo de escoramento para lajes e vigas durante a cura do concreto. Alta capacidade de carga.",
    feats: [
      "Escoras telescópicas reguláveis",
      "Vigas de distribuição em aço",
      "Carga até 2.000 kg por escora",
      "Longarinas e painéis compensados",
      "Normas ABNT atendidas",
      "Montagem técnica inclusa",
    ],
  },
  {
    id: 5,
    nome: "Escora Metálica Regulável",
    cat: "escoras",
    imgKey: "escora",
    badge: "",
    desc: "Escoras metálicas individuais com regulagem de altura. Perfeitas para reformas e obras menores.",
    feats: [
      "Regulagem de 2,4m a 4,0m",
      "Aço carbono tratado",
      "Rosca de regulagem precisa",
      "Sapata e garfo inclusos",
      "Fácil instalação",
    ],
  },
  {
    id: 6,
    nome: "Kit Escoramento Completo",
    cat: "escoras",
    imgKey: "escora",
    badge: "",
    desc: "Kit completo com escoras, vigas, longarinas e pranchões para escoramento de grandes lajes.",
    feats: [
      "Escoras + vigas + longarinas",
      "Pranchões de compensado",
      "Para lajes até 300m²",
      "Projeto técnico disponível",
      "Entrega e suporte incluso",
    ],
  },
  {
    id: 7,
    nome: "Container Escritório de Obras",
    cat: "containers",
    imgKey: "container",
    badge: "Mais Alugado",
    desc: "Container adaptado para escritório no canteiro de obras. Com instalação elétrica, vidros e climatização.",
    feats: [
      "Fachada envidraçada deslizante",
      "Instalação elétrica completa",
      "Piso elevado com carpete",
      "Climatização (ar-condicionado)",
      "6m ou 12m disponíveis",
      "Entrega e instalação inclusa",
    ],
  },
  {
    id: 8,
    nome: "Container Almoxarifado",
    cat: "containers",
    imgKey: "container",
    badge: "",
    desc: "Container para armazenamento seguro de ferramentas, materiais e equipamentos no canteiro.",
    feats: [
      "Porta dupla reforçada",
      "Piso de madeira compensado",
      "Ventilação lateral",
      "Fechadura de segurança",
      "Impermeável",
      "Diversas metragens",
    ],
  },
  {
    id: 9,
    nome: "Container Vestiário/Banheiro",
    cat: "containers",
    imgKey: "container",
    badge: "",
    desc: "Container sanitário adaptado com vestiário e banheiros para trabalhadores da obra.",
    feats: [
      "Instalação hidráulica completa",
      "Chuveiros elétricos",
      "Vasos e lavatórios",
      "Atende normas NR-18",
      "Entrega e instalação inclusa",
    ],
  },
];
