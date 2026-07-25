import { differentials } from "@/data/differentials";

export function Trust() {
  return (
    <section aria-label="Diferenciais" className="border-y border-border/60 bg-secondary/40">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-4 py-12 sm:px-6 lg:grid-cols-4 lg:px-8">
        {differentials.map(({ icon: Icon, title, description }) => (
          <div key={title} className="flex flex-col items-start gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/50 text-gold">
              <Icon className="h-5 w-5" aria-hidden />
            </span>
            <div>
              <h3 className="font-serif text-base text-foreground">{title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
