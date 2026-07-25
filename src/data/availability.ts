// Horários disponíveis simulados. As chaves são o dia da semana (0 = domingo).
// "unavailable" simula horários já reservados.
export type Slot = { time: string; unavailable?: boolean };

export const defaultSlots: Slot[] = [
  { time: "09:00" },
  { time: "10:30", unavailable: true },
  { time: "13:00" },
  { time: "14:30" },
  { time: "16:00", unavailable: true },
  { time: "17:30" },
];

export const saturdaySlots: Slot[] = [
  { time: "09:00" },
  { time: "10:30" },
  { time: "12:00", unavailable: true },
];

export function getSlotsForDate(date: Date): Slot[] {
  const day = date.getDay();
  if (day === 0) return []; // domingo fechado
  if (day === 6) return saturdaySlots;
  return defaultSlots;
}
