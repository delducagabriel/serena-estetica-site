import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Hero } from "@/components/sections/Hero";
import { Trust } from "@/components/sections/Trust";
import { Treatments } from "@/components/sections/Treatments";
import { About } from "@/components/sections/About";
import { Testimonials } from "@/components/sections/Testimonials";
import { Booking } from "@/components/sections/Booking";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { business } from "@/data/business";

const title = "Serena Estética — Estética avançada em Juiz de Fora";
const description =
  "Serena Estética em Juiz de Fora: clínica dedicada a resultados naturais, com tratamentos faciais, corporais e injetáveis conduzidos por profissionais certificados.";
const siteUrl = "https://serenaestetica.com.br";
const heroImage =
  "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=2000&q=80";

// Schema.org LocalBusiness / BeautySalon — melhora os rich results nas buscas.
// Todos os dados vêm de src/data/business.ts para manter uma única fonte de verdade.
const addr = business.addressParts;
const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "BeautySalon",
  "@id": `${siteUrl}/#business`,
  name: business.name,
  slogan: business.tagline,
  description,
  url: siteUrl,
  image: heroImage,
  logo: heroImage,
  telephone: `+55${business.phone.replace(/\D/g, "")}`,
  email: business.email,
  priceRange: "$$",
  currenciesAccepted: "BRL",
  paymentAccepted: "Cash, Credit Card, Debit Card, Pix",
  address: {
    "@type": "PostalAddress",
    streetAddress: addr.streetAddress,
    addressLocality: addr.locality,
    addressRegion: addr.region,
    postalCode: addr.postalCode,
    addressCountry: addr.country,
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: addr.latitude,
    longitude: addr.longitude,
  },
  areaServed: business.areaServed.map((name) => ({ "@type": "City", name })),
  founder: {
    "@type": "Person",
    name: business.professional.name,
    jobTitle: "Biomédica esteta",
    identifier: business.professional.registry,
  },
  sameAs: [
    business.social.instagram,
    business.social.facebook,
    business.social.tiktok,
    business.social.youtube,
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "20:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "09:00",
      closes: "14:00",
    },
  ],
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "customer service",
      telephone: `+55${business.phone.replace(/\D/g, "")}`,
      email: business.email,
      areaServed: "BR",
      availableLanguage: ["Portuguese"],
    },
  ],
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: siteUrl },
      { property: "og:image", content: heroImage },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: heroImage },
    ],
    links: [{ rel: "canonical", href: siteUrl }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(localBusinessJsonLd),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <Trust />
        <Treatments />
        <About />
        <Testimonials />
        <Booking />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
