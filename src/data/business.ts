export const business = {
  name: "Serena Estética",
  tagline: "Beleza que nasce do cuidado.",
  shortDescription:
    "Uma clínica dedicada a realçar sua beleza natural com procedimentos seguros, resultados sutis e um atendimento verdadeiramente humano.",
  address: "Rua Halfeld, 500 — Sala 302, Centro, Juiz de Fora — MG, 36010-000",
  addressParts: {
    streetAddress: "Rua Halfeld, 500 — Sala 302",
    neighborhood: "Centro",
    locality: "Juiz de Fora",
    region: "MG",
    postalCode: "36010-000",
    country: "BR",
    latitude: -21.7642,
    longitude: -43.3496,
  },
  areaServed: ["Juiz de Fora", "Zona da Mata Mineira", "Matias Barbosa", "Bicas"],
  phone: "(32) 9 91234-5678",
  email: "contato@serenaestetica.com.br",
  instagram: "@serenaestetica",
  // Número no formato internacional para wa.me (55 + DDD + número, apenas dígitos)
  whatsappUrl: "https://wa.me/5532998765432",
  social: {
    instagram: "https://instagram.com/serenaestetica",
    facebook: "https://facebook.com/serenaestetica",
    tiktok: "https://tiktok.com/@serenaestetica",
    youtube: "https://youtube.com/@serenaestetica",
    whatsapp: "https://wa.me/5532998765432",
  },
  professional: {
    name: "Dra. Marina Vieira",
    registry: "CRBM/MG 12.345",
    credentials: [
      "Biomédica esteta — Universidade Federal de Juiz de Fora",
      "Especialização em Estética Avançada e Injetáveis",
      "Membro da Associação Brasileira de Biomedicina Estética",
    ],
    // Unsplash — uso livre sob a licença Unsplash (comercial e editorial),
    // sem necessidade de atribuição. Foto de Content Pixie.
    photo:
      "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=900&q=80",
  },
  hours: [
    { day: "Segunda a Sexta", hours: "09:00 – 20:00" },
    { day: "Sábado", hours: "09:00 – 14:00" },
    { day: "Domingo", hours: "Fechado" },
  ],
  legal:
    "Aviso: Resultados podem variar de pessoa para pessoa. Consulte sempre um profissional habilitado.",
};
