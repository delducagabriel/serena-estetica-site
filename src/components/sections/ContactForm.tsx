import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AlertCircle, CheckCircle2, Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { maskPhoneBR, sanitizeText } from "@/lib/format";

const schema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { message: "Informe seu nome completo." })
    .max(120, { message: "Nome muito longo." }),
  email: z
    .string()
    .trim()
    .email({ message: "E-mail inválido." })
    .max(160, { message: "E-mail muito longo." }),
  phone: z
    .string()
    .trim()
    .refine((v) => v.replace(/\D/g, "").length >= 10, { message: "Telefone inválido." })
    .refine((v) => v.replace(/\D/g, "").length <= 11, { message: "Telefone inválido." }),
  message: z
    .string()
    .trim()
    .min(10, { message: "Escreva pelo menos 10 caracteres." })
    .max(1000, { message: "Mensagem muito longa." }),
  // Honeypot — usuários reais não preenchem este campo oculto. Bots normalmente preenchem.
  website: z.string().max(0, { message: "Envio inválido." }).optional().or(z.literal("")),
});

type ContactValues = z.infer<typeof schema>;

// Configurações anti-spam — aplicadas apenas no estado do React; sem backend.
const MIN_FILL_SECONDS = 3; // exige pelo menos N segundos entre a montagem e o envio
const COOLDOWN_SECONDS = 30; // bloqueia reenvios durante a janela de cooldown
const MAX_SUBMISSIONS = 3; // na sessão atual

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const mountedAt = useRef<number>(Date.now());
  const lastSubmitAt = useRef<number>(0);
  const submissionCount = useRef<number>(0);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", phone: "", message: "", website: "" },
    mode: "onBlur",
  });

  const onSubmit = async (values: ContactValues) => {
    setFormError(null);

    // Honeypot preenchido → aceita silenciosamente, mas não faz nada.
    if (values.website && values.website.length > 0) {
      setSent(true);
      reset();
      return;
    }

    const now = Date.now();
    const elapsed = (now - mountedAt.current) / 1000;
    if (elapsed < MIN_FILL_SECONDS) {
      setFormError("Envio muito rápido. Aguarde alguns segundos e tente novamente.");
      return;
    }

    const sinceLast = (now - lastSubmitAt.current) / 1000;
    if (lastSubmitAt.current > 0 && sinceLast < COOLDOWN_SECONDS) {
      const wait = Math.ceil(COOLDOWN_SECONDS - sinceLast);
      setFormError(`Aguarde ${wait}s antes de enviar novamente.`);
      return;
    }

    if (submissionCount.current >= MAX_SUBMISSIONS) {
      setFormError(
        "Limite de envios atingido nesta sessão. Fale conosco pelo WhatsApp ou telefone."
      );
      return;
    }

    // Simulação — sem backend. Simula latência para dar retorno visual.
    await new Promise((r) => setTimeout(r, 400));
    lastSubmitAt.current = Date.now();
    submissionCount.current += 1;
    setSent(true);
    reset();
  };

  // Resumo consolidado de erros para a região aria-live.
  const errorMessages = [
    errors.name?.message,
    errors.email?.message,
    errors.phone?.message,
    errors.message?.message,
    formError,
  ].filter(Boolean) as string[];

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      aria-labelledby="contact-form-title"
      aria-describedby="contact-form-desc"
      className="relative rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8"
    >
      <h3 id="contact-form-title" className="font-serif text-xl text-foreground">
        Envie uma mensagem
      </h3>
      <p id="contact-form-desc" className="mt-1 text-sm text-muted-foreground">
        Responderemos em até um dia útil. Todos os campos são obrigatórios.
      </p>

      {/* Honeypot — oculto para usuários e tecnologias assistivas. Apenas bots preenchem. */}
      <div aria-hidden="true" className="pointer-events-none absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="contact-website">Não preencha este campo</label>
        <input
          id="contact-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4">
        <div>
          <Label htmlFor="contact-name">
            Nome completo <span className="text-destructive">*</span>
          </Label>
          <Input
            id="contact-name"
            autoComplete="name"
            required
            aria-required="true"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            className="mt-1.5 focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
            {...register("name", {
              setValueAs: (v: string) => sanitizeText(v ?? "", 120),
            })}
          />
          {errors.name && (
            <p id="contact-name-error" className="mt-1 text-xs text-destructive">
              {errors.name.message}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <Label htmlFor="contact-email">
              E-mail <span className="text-destructive">*</span>
            </Label>
            <Input
              id="contact-email"
              type="email"
              autoComplete="email"
              required
              aria-required="true"
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "contact-email-error" : undefined}
              className="mt-1.5 focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
              {...register("email", {
                setValueAs: (v: string) => sanitizeText(v ?? "", 160),
              })}
            />
            {errors.email && (
              <p id="contact-email-error" className="mt-1 text-xs text-destructive">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <Label htmlFor="contact-phone">
              Telefone <span className="text-destructive">*</span>
            </Label>
            <Input
              id="contact-phone"
              inputMode="tel"
              autoComplete="tel"
              placeholder="(32) 91234-5678"
              required
              aria-required="true"
              aria-invalid={!!errors.phone}
              aria-describedby={errors.phone ? "contact-phone-error" : undefined}
              className="mt-1.5 focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
              {...register("phone")}
              onChange={(e) =>
                setValue("phone", maskPhoneBR(e.target.value), { shouldValidate: false })
              }
            />
            {errors.phone && (
              <p id="contact-phone-error" className="mt-1 text-xs text-destructive">
                {errors.phone.message}
              </p>
            )}
          </div>
        </div>

        <div>
          <Label htmlFor="contact-message">
            Mensagem <span className="text-destructive">*</span>
          </Label>
          <Textarea
            id="contact-message"
            rows={5}
            required
            aria-required="true"
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? "contact-message-error" : undefined}
            className="mt-1.5 resize-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
            {...register("message", {
              setValueAs: (v: string) => sanitizeText(v ?? "", 1000),
            })}
          />
          {errors.message && (
            <p id="contact-message-error" className="mt-1 text-xs text-destructive">
              {errors.message.message}
            </p>
          )}
        </div>

        {/* Região ao vivo anuncia erros de validação e limite de taxa juntos. */}
        <div
          role="alert"
          aria-live="assertive"
          aria-atomic="true"
          className={
            errorMessages.length > 0
              ? "flex items-start gap-3 rounded-xl border border-destructive/30 bg-destructive/5 p-3"
              : "sr-only"
          }
        >
          {errorMessages.length > 0 && (
            <>
              <AlertCircle
                className="mt-0.5 h-4 w-4 shrink-0 text-destructive"
                aria-hidden="true"
              />
              <p className="text-xs text-destructive">{errorMessages[0]}</p>
            </>
          )}
        </div>

        <Button
          type="submit"
          variant="gold"
          size="lg"
          className="mt-2 focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
          disabled={isSubmitting}
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          <span>{isSubmitting ? "Enviando…" : "Enviar mensagem"}</span>
        </Button>

        {sent && (
          <div
            role="status"
            aria-live="polite"
            aria-atomic="true"
            className="mt-2 flex items-start gap-3 rounded-xl border border-gold/40 bg-gold/5 p-4"
          >
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
            <div className="text-sm text-foreground">
              <p className="font-medium">Mensagem enviada!</p>
              <p className="text-muted-foreground">
                Obrigada pelo contato. Retornaremos em breve.
              </p>
            </div>
          </div>
        )}
      </div>
    </form>
  );
}
