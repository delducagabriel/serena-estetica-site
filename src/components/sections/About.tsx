import { Check } from "lucide-react";
import { business } from "@/data/business";

export function About() {
  return (
    <section id="sobre" className="bg-secondary/30 py-24">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div className="relative">
          <div className="absolute -inset-4 -z-10 rounded-3xl border border-gold/30" aria-hidden />
          <img
            src={business.professional.photo}
            alt={`Retrato de ${business.professional.name}, profissional responsável pela clínica`}
            loading="lazy"
            className="h-[520px] w-full rounded-2xl object-cover shadow-sm"
          />
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-gold">Sobre</p>
          <h2 className="mt-3 font-serif text-3xl text-foreground sm:text-4xl">
            Uma clínica pensada em cada detalhe
          </h2>
          <p className="mt-5 leading-relaxed text-muted-foreground">
            Nossa missão é oferecer uma experiência estética que respeita a individualidade de cada
            pessoa. Combinamos técnica, ciência e uma escuta genuína para entregar resultados sutis,
            seguros e duradouros.
          </p>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            À frente da clínica,{" "}
            <span className="font-medium text-foreground">{business.professional.name}</span> —{" "}
            {business.professional.registry}. Ambiente, protocolos e produtos selecionados para
            transformar cada visita em um momento de cuidado.
          </p>

          <ul className="mt-8 space-y-3">
            {business.professional.credentials.map((cred) => (
              <li key={cred} className="flex items-start gap-3 text-sm text-foreground/80">
                <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-gold/15 text-gold">
                  <Check className="h-3 w-3" aria-hidden />
                </span>
                {cred}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
