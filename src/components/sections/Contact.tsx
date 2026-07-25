import { MapPin, Phone, Mail, Instagram, Clock } from "lucide-react";
import { business } from "@/data/business";
import { ContactForm } from "@/components/sections/ContactForm";

export function Contact() {
  return (
    <section id="contato" className="py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.22em] text-gold">Contato</p>
          <h2 className="mt-3 font-serif text-3xl text-foreground sm:text-4xl">
            Estamos à sua espera
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <ul className="space-y-6">
            <ContactRow icon={MapPin} label="Endereço" value={business.address} />
            <ContactRow
              icon={Phone}
              label="Telefone / WhatsApp"
              value={business.phone}
              href={business.whatsappUrl}
              external
            />
            <ContactRow
              icon={Mail}
              label="E-mail"
              value={business.email}
              href={`mailto:${business.email}`}
            />
            <ContactRow
              icon={Instagram}
              label="Instagram"
              value={business.instagram}
              href={`https://instagram.com/${business.instagram.replace("@", "")}`}
              external
            />

            <li className="flex items-start gap-4 pt-2">
              <span className="mt-0.5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-gold/40 text-gold">
                <Clock className="h-4 w-4" aria-hidden />
              </span>
              <div>
                <p className="text-xs uppercase tracking-widest text-muted-foreground">
                  Horário de atendimento
                </p>
                <ul className="mt-2 space-y-1 text-sm text-foreground/80">
                  {business.hours.map((h) => (
                    <li key={h.day}>
                      <span className="text-foreground">{h.day}</span> — {h.hours}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          </ul>

          <ContactForm />
        </div>
      </div>
    </section>
  );
}

function ContactRow({
  icon: Icon,
  label,
  value,
  href,
  external,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  href?: string;
  external?: boolean;
}) {
  const content = (
    <>
      <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/40 text-gold">
        <Icon className="h-4 w-4" aria-hidden />
      </span>
      <div className="min-w-0">
        <p className="text-xs uppercase tracking-widest text-muted-foreground">{label}</p>
        <p className="mt-1 break-words text-sm text-foreground">{value}</p>
      </div>
    </>
  );
  return (
    <li>
      {href ? (
        <a
          href={href}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          className="flex items-start gap-4 transition-colors hover:text-foreground"
        >
          {content}
        </a>
      ) : (
        <div className="flex items-start gap-4">{content}</div>
      )}
    </li>
  );
}
