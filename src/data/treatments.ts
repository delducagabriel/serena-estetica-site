import {
  Sparkles,
  Syringe,
  Droplets,
  Waves,
  Flower2,
  Heart,
  Zap,
  Sun,
  type LucideIcon,
} from "lucide-react";

export type Treatment = {
  id: string;
  name: string;
  description: string;
  price: string;
  icon: LucideIcon;
};

export const treatments: Treatment[] = [
  {
    id: "limpeza-de-pele",
    name: "Limpeza de pele profunda",
    description:
      "Higienização completa com extração, esfoliação e máscara calmante para uma pele renovada.",
    price: "A partir de R$ 220",
    icon: Sparkles,
  },
  {
    id: "harmonizacao-facial",
    name: "Harmonização facial",
    description: "Equilíbrio dos traços com técnicas minimamente invasivas e resultados naturais.",
    price: "A partir de R$ 1.900",
    icon: Flower2,
  },
  {
    id: "peeling-quimico",
    name: "Peeling químico",
    description: "Renovação celular controlada para tratar manchas, textura e sinais do tempo.",
    price: "A partir de R$ 480",
    icon: Droplets,
  },
  {
    id: "drenagem-linfatica",
    name: "Drenagem linfática",
    description: "Massagem terapêutica que reduz o inchaço e estimula o bem-estar do corpo.",
    price: "A partir de R$ 180",
    icon: Waves,
  },
  {
    id: "botox",
    name: "Toxina botulínica",
    description: "Suavização de linhas de expressão preservando a naturalidade do rosto.",
    price: "A partir de R$ 1.200",
    icon: Syringe,
  },
  {
    id: "preenchimento-labial",
    name: "Preenchimento labial",
    description:
      "Volume e hidratação profunda com ácido hialurônico premium para lábios delicados.",
    price: "A partir de R$ 1.500",
    icon: Heart,
  },
  {
    id: "microagulhamento",
    name: "Microagulhamento",
    description: "Estimula colágeno e melhora textura, cicatrizes e viço da pele.",
    price: "A partir de R$ 600",
    icon: Zap,
  },
  {
    id: "depilacao-laser",
    name: "Depilação a laser",
    description: "Tecnologia de ponta para redução pilosa duradoura com máximo conforto.",
    price: "A partir de R$ 250",
    icon: Sun,
  },
];
