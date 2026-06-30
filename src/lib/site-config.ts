export const siteConfig = {
  name: "Juliana Corrêa",
  role: "Podologista",
  tagline: "Cuidado profissional para a saúde dos seus pés",
  description:
    "Clínica de podologia da Juliana Corrêa. Tratamentos para unha encravada, calosidades, micose, spa dos pés e reflexologia em ambiente higienizado e acolhedor.",
  whatsapp: {
    raw: "351912869231",
    display: "+351 912 869 231",
  },
  hours: {
    weekdays: "Segunda a Sábado",
    range: "08:00 — 18:00",
  },
} as const;

export const services = [
  {
    slug: "unha-encravada",
    title: "Unha encravada",
    description:
      "Tratamento indolor para alívio imediato e correção da curvatura da unha, evitando recidivas.",
    icon: "Sparkles",
  },
  {
    slug: "calosidades",
    title: "Calosidades & calos",
    description:
      "Remoção segura de calos, calosidades e fissuras com técnicas profissionais e hidratação profunda.",
    icon: "HandHeart",
  },
  {
    slug: "micose",
    title: "Micose das unhas",
    description:
      "Avaliação e tratamento da onicomicose com protocolos eficazes para devolver a saúde às unhas.",
    icon: "ShieldCheck",
  },
  {
    slug: "spa-dos-pes",
    title: "Spa dos pés",
    description:
      "Esfoliação, hidratação e massagem relaxante. Uma experiência sensorial para renovar seus pés.",
    icon: "Flower2",
  },
  {
    slug: "reflexologia",
    title: "Reflexologia",
    description:
      "Estímulo de pontos específicos dos pés para promover equilíbrio, bem-estar e alívio de tensões.",
    icon: "Footprints",
  },
] as const;
