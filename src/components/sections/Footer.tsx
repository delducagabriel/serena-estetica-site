import { Instagram, Facebook, Youtube, MessageCircle, type LucideIcon } from "lucide-react";
import { Logo } from "@/components/Logo";
import { business } from "@/data/business";

const links = [
  { href: "#tratamentos", label: "Tratamentos" },
  { href: "#sobre", label: "Sobre" },
  { href: "#depoimentos", label: "Depoimentos" },
  { href: "#agendamento", label: "Agendamento" },
  { href: "#contato", label: "Contato" },
];

// Ícone simples do TikTok — lucide não tem ícone dedicado.
function TiktokIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M16.5 3a5.5 5.5 0 0 0 4.5 4.5v3A8.5 8.5 0 0 1 16 8.9V15a6 6 0 1 1-6-6c.34 0 .67.03 1 .09v3.1a3 3 0 1 0 2 2.81V3h3.5z" />
    </svg>
  );
}

const socials: { href: string; label: string; icon: LucideIcon | typeof TiktokIcon }[] = [
  { href: business.social.instagram, label: "Instagram", icon: Instagram },
  { href: business.social.facebook, label: "Facebook", icon: Facebook },
  { href: business.social.tiktok, label: "TikTok", icon: TiktokIcon },
  { href: business.social.youtube, label: "YouTube", icon: Youtube },
  { href: business.social.whatsapp, label: "WhatsApp", icon: MessageCircle },
];

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-border bg-secondary/40">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm text-muted-foreground">{business.tagline}</p>
          </div>
          <nav aria-label="Rodapé">
            <p className="text-xs uppercase tracking-widest text-muted-foreground">Navegação</p>
            <ul className="mt-4 space-y-2">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm text-foreground/80 transition-colors hover:text-foreground"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="text-xs uppercase tracking-widest text-muted-foreground">
              Onde nos encontrar
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {socials.map(({ href, label, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    title={label}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 text-gold transition-colors hover:bg-gold/10"
                  >
                    <Icon className="h-4 w-4" aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-6">
          <p className="text-xs text-muted-foreground">
            © {year} {business.name}. Todos os direitos reservados.
          </p>
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground/80">{business.legal}</p>
        </div>
      </div>
    </footer>
  );
}
