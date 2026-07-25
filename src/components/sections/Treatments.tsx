import { treatments } from "@/data/treatments";

export function Treatments() {
  return (
    <section id="tratamentos" className="py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.22em] text-gold">Tratamentos</p>
          <h2 className="mt-3 font-serif text-3xl text-foreground sm:text-4xl">
            Um cuidado desenhado para cada objetivo
          </h2>
          <p className="mt-4 text-muted-foreground">
            Protocolos que unem tecnologia, ativos premium e a delicadeza de um atendimento
            verdadeiramente atento.
          </p>
        </div>

        <ul className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {treatments.map(({ id, name, description, price, icon: Icon }) => (
            <li
              key={id}
              className="group rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/60 hover:shadow-[0_20px_40px_-24px_rgba(140,110,60,0.35)]"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 bg-secondary/60 text-gold transition-colors duration-300 group-hover:bg-gold/10">
                <Icon className="h-5 w-5" aria-hidden />
              </span>
              <h3 className="mt-5 font-serif text-lg text-foreground">{name}</h3>
              <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                {description}
              </p>
              <p className="mt-6 text-sm font-medium text-foreground/80">{price}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
