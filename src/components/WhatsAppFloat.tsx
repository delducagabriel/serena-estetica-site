import { MessageCircle } from "lucide-react";
import { business } from "@/data/business";

export function WhatsAppFloat() {
  return (
    <a
      href={business.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Fale conosco no WhatsApp"
      className="fixed bottom-6 right-6 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-gold text-primary-foreground shadow-lg shadow-black/10 transition-transform duration-200 hover:scale-105"
    >
      <MessageCircle className="h-6 w-6" aria-hidden />
    </a>
  );
}
