import {
  BriefcaseBusiness,
  Code2,
  DatabaseZap,
  GraduationCap,
  LayoutDashboard,
  MapPinned,
  MessageSquareText,
  MonitorSmartphone,
  Rocket,
  Smartphone,
  Sparkles,
  Sprout,
  UsersRound,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

const contactEmail = import.meta.env.VITE_CONTACT_EMAIL || "bolsoni161@gmail.com";

export const profile = {
  name: "Alexandre Hackbardt Bolsoni",
  initials: "AB",
  photoUrl: "/alexandre-bolsoni.jfif",
  role: "Desenvolvedor Full Stack e Mobile",
  location: "Espírito Santo, Brasil",
  contactEmail,
  formEndpoint:
    import.meta.env.VITE_CONTACT_ENDPOINT ||
    import.meta.env.VITE_FORMSPREE_ENDPOINT ||
    `https://formsubmit.co/ajax/${contactEmail}`,
  resumeUrl: import.meta.env.VITE_RESUME_URL || "",
  links: {
    github: import.meta.env.VITE_GITHUB_URL || "https://github.com/AlexandreBolsoni",
    linkedin:
      import.meta.env.VITE_LINKEDIN_URL ||
      "https://br.linkedin.com/in/alexandre-hackbardt-bolsoni",
    sixBlocksVideo:
      import.meta.env.VITE_SIXBLOCKS_VIDEO_URL || "https://www.youtube.com/watch?v=xlVG1yEP2Iw",
    sixBlocksVideoEmbed:
      import.meta.env.VITE_SIXBLOCKS_VIDEO_EMBED_URL ||
      "https://www.youtube.com/embed/xlVG1yEP2Iw?si=NYczqGJRsSRINlH6",
  },
};

export const navigation = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre", href: "#sobre" },
  { label: "Projetos", href: "#projetos" },
  { label: "Trajetória", href: "#trajetoria" },
  { label: "Contato", href: "#contato" },
];

export const heroTechs = ["React", "Node.js", "Flutter", "TypeScript"];

export const impactStats = [
  { value: "6+", label: "projetos destacados" },
  { value: "Web + Mobile", label: "atuação full stack" },
  { value: "UX", label: "pensamento de produto" },
];

export type Project = {
  title: string;
  category: string;
  description: string;
  highlights: string[];
  stack: string[];
  icon: LucideIcon;
  tone: "civic" | "innovation" | "local" | "mobility" | "agro" | "health";
  linkLabel?: string;
  linkUrl?: string;
};

export const projects: Project[] = [
  {
    title: "Nosso Voto",
    category: "Tecnologia cívica / Informação pública / UX",
    description:
      "Plataforma digital voltada à organização e apresentação de informações políticas de forma acessível, visual e objetiva, com foco em neutralidade, clareza e experiência cívica.",
    highlights: [
      "Cards de candidatos e organização de dados públicos",
      "Interface responsiva com hierarquia visual clara",
      "Experiência neutra, orientada ao acesso à informação",
    ],
    stack: ["React", "UX", "Responsividade", "Informação pública"],
    icon: LayoutDashboard,
    tone: "civic",
  },
  {
    title: "SixBlocks",
    category: "Inovação / Empreendedorismo / Liga Jovem Sebrae 2025",
    description:
      "Proposta de solução inovadora criada para o Desafio Liga Jovem Sebrae 2025, reunindo validação de problema, comunicação de produto, trabalho em equipe e pitch.",
    highlights: [
      "Construção de narrativa e apresentação em vídeo",
      "Trabalho em equipe e visão de impacto social",
      "Experiência prática em empreendedorismo",
    ],
    stack: ["Pitch", "Produto", "Inovação", "Impacto social"],
    icon: Rocket,
    tone: "innovation",
    linkLabel: "Assistir apresentação",
    linkUrl: "#video",
  },
  {
    title: "BarberHub",
    category: "Projeto de extensão / Serviços locais / Agendamento online",
    description:
      "Plataforma digital intuitiva para conectar clientes a barbearias locais, facilitar agendamentos online, otimizar a gestão dos profissionais e fortalecer pequenos negócios.",
    highlights: [
      "Fluxo de busca e agendamento de serviços",
      "Interface prática para clientes e profissionais",
      "Projeto privado apresentado sem expor código sensível",
    ],
    stack: ["React", "Node.js", "JavaScript", "CSS"],
    icon: UsersRound,
    tone: "local",
  },
  {
    title: "BusON",
    category: "Mobilidade urbana / Aplicativo colaborativo / Offline-first",
    description:
      "Proposta de aplicativo mobile para acompanhar ônibus de forma colaborativa, especialmente em regiões com sinal instável, com atualizações manuais e envio posterior de informações.",
    highlights: [
      "Colaboração entre passageiros em tempo real",
      "Funcionamento offline com sincronização posterior",
      "Solução para um problema cotidiano de mobilidade",
    ],
    stack: ["Mobile", "Offline-first", "UX", "Colaboração"],
    icon: Smartphone,
    tone: "mobility",
  },
  {
    title: "Irrifes Tensiômetro",
    category: "Agro + tecnologia / Mobile / Dados",
    description:
      "Aplicação voltada ao apoio no manejo de irrigação, conectando dados, interface mobile e praticidade para auxiliar a tomada de decisão no campo.",
    highlights: [
      "Tecnologia aplicada ao acompanhamento da irrigação",
      "Experiência mobile simples para uso prático",
      "Uso de dados para apoiar decisões no campo",
    ],
    stack: ["Flutter", "Dart", "Firebase", "Mobile"],
    icon: Sprout,
    tone: "agro",
  },
  {
    title: "SYNCCLINIC",
    category: "Saúde / Gestão / Agendamento",
    description:
      "Sistema para organizar processos de clínicas, com foco em agendamento de consultas, gestão de informações e melhoria da experiência entre pacientes e profissionais.",
    highlights: [
      "Gestão de agendamentos e informações",
      "Integrações por APIs e organização de processos",
      "Experiência pensada para usuário final",
    ],
    stack: ["APIs", "Gestão", "Saúde", "Agendamento"],
    icon: MessageSquareText,
    tone: "health",
  },
];

export const skillGroups = [
  {
    title: "Frontend",
    description:
      "Interfaces responsivas, componentização, organização visual e atenção à experiência de uso em diferentes telas.",
    items: ["React", "JavaScript", "TypeScript", "HTML", "CSS"],
    icon: MonitorSmartphone,
  },
  {
    title: "Mobile",
    description:
      "Aplicações mobile com Flutter e Dart, foco em fluxos simples, legibilidade e conforto em telas pequenas.",
    items: ["Flutter", "Dart", "Firebase", "Interfaces mobile"],
    icon: Smartphone,
  },
  {
    title: "Backend",
    description:
      "APIs, integrações, autenticação, bancos de dados e estruturação de serviços para sustentar produtos digitais.",
    items: ["Node.js", "APIs REST", "Firebase", "Django REST"],
    icon: DatabaseZap,
  },
  {
    title: "Produto e interface",
    description:
      "Organização de informações, prototipação, design de telas e tomada de decisão orientada ao problema.",
    items: ["UI/UX", "Prototipação", "Design de telas", "Pesquisa"],
    icon: Sparkles,
  },
];

export const timeline = [
  {
    title: "IFES — Sistemas para Internet",
    period: "Formação acadêmica",
    description:
      "Base técnica e prática em desenvolvimento web, lógica de programação, banco de dados, redes, boas práticas de software e trabalho em equipe.",
    icon: GraduationCap,
  },
  {
    title: "R2DA Tecnologia",
    period: "Experiência profissional",
    description:
      "Atuação ligada ao desenvolvimento e contato com tecnologias web e mobile em contexto profissional.",
    icon: BriefcaseBusiness,
  },
  {
    title: "Projetos, extensão e desafios",
    period: "Construção aplicada",
    description:
      "Participação em soluções como BarberHub, SixBlocks, Nosso Voto, BusON, Irrifes e projetos acadêmicos/profissionais com foco em utilidade real.",
    icon: Code2,
  },
];

export const aboutFacts = [
  { label: "Formação", value: "Sistemas para Internet pelo IFES", icon: GraduationCap },
  { label: "Localização", value: profile.location, icon: MapPinned },
  { label: "Interesses", value: "Produto, UX, impacto prático e tecnologia aplicada", icon: Sparkles },
];
