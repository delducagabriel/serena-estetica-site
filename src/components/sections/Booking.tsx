import { useMemo, useState } from "react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { CalendarCheck, CheckCircle2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

import { treatments } from "@/data/treatments";
import { getSlotsForDate } from "@/data/availability";
import { isValidEmail, isValidPhoneBR, maskPhoneBR, sanitizeText } from "@/lib/format";

type FormState = {
  name: string;
  phone: string;
  email: string;
  treatment: string;
  notes: string;
};

type Errors = Partial<Record<keyof FormState | "slot", string>>;

const initial: FormState = { name: "", phone: "", email: "", treatment: "", notes: "" };

export function Booking() {
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [slot, setSlot] = useState<string | undefined>();
  const [form, setForm] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [success, setSuccess] = useState(false);

  const slots = useMemo(() => (date ? getSlotsForDate(date) : []), [date]);

  const setField = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
  };

  const validate = (): Errors => {
    const e: Errors = {};
    if (!form.name.trim()) e.name = "Informe seu nome.";
    if (!isValidPhoneBR(form.phone)) e.phone = "Telefone inválido.";
    if (!isValidEmail(form.email)) e.email = "E-mail inválido.";
    if (!form.treatment) e.treatment = "Selecione um tratamento.";
    if (!date) e.slot = "Escolha um dia.";
    else if (!slot) e.slot = "Escolha um horário.";
    return e;
  };

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length > 0) return;
    setSuccess(true);
  };

  const reset = () => {
    setSuccess(false);
    setForm(initial);
    setDate(undefined);
    setSlot(undefined);
    setErrors({});
  };

  return (
    <section id="agendamento" className="bg-secondary/30 py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.22em] text-gold">Agendamento</p>
          <h2 className="mt-3 font-serif text-3xl text-foreground sm:text-4xl">
            Reserve o seu horário
          </h2>
          <p className="mt-4 text-muted-foreground">
            Escolha o dia e horário que melhor se encaixam na sua rotina. Nossa equipe confirmará
            todos os detalhes com você.
          </p>
        </div>

        <form
          onSubmit={submit}
          noValidate
          className="mt-12 grid grid-cols-1 gap-8 rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-8 lg:grid-cols-2"
        >
          <div>
            <Label className="text-sm text-foreground/80">Escolha uma data</Label>
            <div className="mt-3 rounded-2xl border border-border bg-background p-3">
              <Calendar
                mode="single"
                selected={date}
                onSelect={(d) => {
                  setDate(d);
                  setSlot(undefined);
                }}
                locale={ptBR}
                disabled={(d) => {
                  const today = new Date();
                  today.setHours(0, 0, 0, 0);
                  return d < today || d.getDay() === 0;
                }}
                className={cn("pointer-events-auto")}
              />
            </div>

            <div className="mt-6">
              <Label className="text-sm text-foreground/80">Horários disponíveis</Label>
              {!date && (
                <p className="mt-3 text-sm text-muted-foreground">
                  Selecione um dia no calendário para ver os horários.
                </p>
              )}
              {date && slots.length === 0 && (
                <p className="mt-3 text-sm text-muted-foreground">Não atendemos aos domingos.</p>
              )}
              {date && slots.length > 0 && (
                <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4">
                  {slots.map((s) => {
                    const selected = slot === s.time;
                    return (
                      <button
                        key={s.time}
                        type="button"
                        disabled={s.unavailable}
                        onClick={() => setSlot(s.time)}
                        className={cn(
                          "rounded-full border px-3 py-2 text-sm transition-all duration-200",
                          s.unavailable &&
                            "cursor-not-allowed border-dashed border-border text-muted-foreground/50 line-through",
                          !s.unavailable &&
                            !selected &&
                            "border-border bg-background text-foreground hover:border-gold hover:text-foreground",
                          selected && "border-gold bg-gold text-primary-foreground",
                        )}
                      >
                        {s.time}
                      </button>
                    );
                  })}
                </div>
              )}
              {errors.slot && <p className="mt-2 text-xs text-destructive">{errors.slot}</p>}
              {date && (
                <p className="mt-3 text-xs text-muted-foreground">
                  {format(date, "EEEE, dd 'de' MMMM", { locale: ptBR })}
                  {slot ? ` • ${slot}` : ""}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4">
            <div>
              <Label htmlFor="name">Nome completo</Label>
              <Input
                id="name"
                autoComplete="name"
                value={form.name}
                onChange={(e) => setField("name", sanitizeText(e.target.value, 120))}
                aria-invalid={!!errors.name}
                className="mt-1.5"
              />
              {errors.name && <p className="mt-1 text-xs text-destructive">{errors.name}</p>}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="phone">Telefone</Label>
                <Input
                  id="phone"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="(11) 91234-5678"
                  value={form.phone}
                  onChange={(e) => setField("phone", maskPhoneBR(e.target.value))}
                  aria-invalid={!!errors.phone}
                  className="mt-1.5"
                />
                {errors.phone && <p className="mt-1 text-xs text-destructive">{errors.phone}</p>}
              </div>
              <div>
                <Label htmlFor="email">E-mail</Label>
                <Input
                  id="email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => setField("email", sanitizeText(e.target.value, 160))}
                  aria-invalid={!!errors.email}
                  className="mt-1.5"
                />
                {errors.email && <p className="mt-1 text-xs text-destructive">{errors.email}</p>}
              </div>
            </div>

            <div>
              <Label htmlFor="treatment">Tratamento de interesse</Label>
              <Select value={form.treatment} onValueChange={(v) => setField("treatment", v)}>
                <SelectTrigger id="treatment" className="mt-1.5" aria-invalid={!!errors.treatment}>
                  <SelectValue placeholder="Selecione um tratamento" />
                </SelectTrigger>
                <SelectContent>
                  {treatments.map((t) => (
                    <SelectItem key={t.id} value={t.id}>
                      {t.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.treatment && (
                <p className="mt-1 text-xs text-destructive">{errors.treatment}</p>
              )}
            </div>

            <div>
              <Label htmlFor="notes">Observações (opcional)</Label>
              <Textarea
                id="notes"
                rows={4}
                value={form.notes}
                onChange={(e) => setField("notes", sanitizeText(e.target.value, 500))}
                className="mt-1.5 resize-none"
              />
            </div>

            <Button type="submit" variant="gold" size="lg" className="mt-2">
              <CalendarCheck className="h-4 w-4" aria-hidden />
              Confirmar agendamento
            </Button>
            <p className="text-[11px] leading-relaxed text-muted-foreground">
              Demonstração de portfólio — nenhum dado é enviado ou armazenado.
            </p>
          </div>
        </form>
      </div>

      <Dialog open={success} onOpenChange={(o) => (!o ? reset() : null)}>
        <DialogContent>
          <DialogHeader>
            <div className="mx-auto mb-3 inline-flex h-12 w-12 items-center justify-center rounded-full bg-gold/15 text-gold">
              <CheckCircle2 className="h-6 w-6" aria-hidden />
            </div>
            <DialogTitle className="text-center font-serif text-2xl">
              Agendamento simulado com sucesso
            </DialogTitle>
            <DialogDescription className="text-center">
              Em um ambiente real, você receberia uma confirmação por e-mail ou WhatsApp com todos
              os detalhes.
            </DialogDescription>
          </DialogHeader>
          {date && slot && (
            <p className="mt-2 text-center text-sm text-foreground/80">
              {format(date, "EEEE, dd 'de' MMMM", { locale: ptBR })} • {slot}
            </p>
          )}
          <div className="mt-4 flex justify-center">
            <Button variant="gold" onClick={reset}>
              Fechar
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
