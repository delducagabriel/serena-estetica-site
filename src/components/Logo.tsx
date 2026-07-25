import { business } from "@/data/business";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <a
      href="#inicio"
      aria-label={`Ir para o início — ${business.name}`}
      className={`inline-flex items-baseline gap-1 ${className}`}
    >
      <span className="font-serif text-xl tracking-tight text-foreground">{business.name}</span>
      <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden />
    </a>
  );
}
