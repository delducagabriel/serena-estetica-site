import { Button } from "@/components/ui/button";
import { business } from "@/data/business";

export function Hero() {
  return (
    <section id="inicio" className="relative isolate overflow-hidden">
      <div
        className="absolute inset-0 -z-10 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=2000&q=80')",
        }}
        aria-hidden
      />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-br from-background/95 via-background/85 to-background/60"
        aria-hidden
      />

      <div className="mx-auto grid min-h-[92vh] max-w-6xl grid-cols-1 items-center gap-10 px-4 pt-28 pb-20 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div className="max-w-xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-background/70 px-3 py-1 text-xs uppercase tracking-[0.18em] text-foreground/70">
            <span className="h-1 w-1 rounded-full bg-gold" aria-hidden />
            Estética avançada
          </span>
          <h1 className="mt-6 font-serif text-4xl leading-[1.05] text-foreground sm:text-5xl lg:text-6xl">
            {business.tagline}
          </h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
            {business.shortDescription}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="gold" size="lg">
              <a href="#agendamento">Agendar horário</a>
            </Button>
            <Button asChild variant="outlineGold" size="lg">
              <a href="#tratamentos">Conhecer tratamentos</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
