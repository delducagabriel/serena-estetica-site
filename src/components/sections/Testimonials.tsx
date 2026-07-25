import { Star, Quote } from "lucide-react";
import { testimonials } from "@/data/testimonials";

export function Testimonials() {
  return (
    <section id="depoimentos" className="py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.22em] text-gold">Depoimentos</p>
          <h2 className="mt-3 font-serif text-3xl text-foreground sm:text-4xl">
            Quem confia em nós
          </h2>
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((t) => (
            <li
              key={t.id}
              className="relative rounded-2xl border border-border bg-card p-6 transition-shadow duration-300 hover:shadow-[0_20px_40px_-28px_rgba(140,110,60,0.3)]"
            >
              <Quote className="absolute right-5 top-5 h-5 w-5 text-gold/40" aria-hidden />
              <div className="flex items-center gap-1" aria-label={`Avaliação ${t.rating} de 5`}>
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-gold text-gold" aria-hidden />
                ))}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-foreground/80">“{t.text}”</p>
              <p className="mt-6 font-serif text-sm text-foreground">{t.name}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
