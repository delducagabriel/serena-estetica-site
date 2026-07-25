import { Award, ShieldCheck, Leaf, HeartHandshake, type LucideIcon } from "lucide-react";

export type Differential = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export const differentials: Differential[] = [
  {
    icon: Award,
    title: "Profissionais certificados",
    description: "Equipe habilitada e em constante atualização.",
  },
  {
    icon: ShieldCheck,
    title: "Ambiente seguro",
    description: "Protocolos rigorosos de higiene e biossegurança.",
  },
  {
    icon: Leaf,
    title: "Produtos premium",
    description: "Ativos de alta performance e marcas reconhecidas.",
  },
  {
    icon: HeartHandshake,
    title: "Atendimento personalizado",
    description: "Cada plano é desenhado para você e seus objetivos.",
  },
];
