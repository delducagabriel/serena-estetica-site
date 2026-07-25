export type Testimonial = {
  id: string;
  name: string;
  rating: number;
  text: string;
};

export const testimonials: Testimonial[] = [
  {
    id: "a",
    name: "Mariana Alves",
    rating: 5,
    text: "Ambiente impecável e atendimento acolhedor. Saí com a pele renovada e me sentindo cuidada em cada detalhe.",
  },
  {
    id: "b",
    name: "Camila Rezende",
    rating: 5,
    text: "Resultados sutis e naturais, exatamente como eu queria. Encontrei uma clínica de confiança para me acompanhar.",
  },
  {
    id: "c",
    name: "Juliana Martins",
    rating: 5,
    text: "Profissionais atenciosas e transparentes. Recomendo para quem busca sofisticação e responsabilidade.",
  },
  {
    id: "d",
    name: "Beatriz Nogueira",
    rating: 5,
    text: "Do primeiro contato ao pós-procedimento, tudo foi cuidadoso. Voltarei sem dúvidas.",
  },
];
