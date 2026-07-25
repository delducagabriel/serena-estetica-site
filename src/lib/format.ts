export function maskPhoneBR(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  if (digits.length <= 2) return digits;
  if (digits.length <= 7) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function isValidPhoneBR(value: string): boolean {
  return value.replace(/\D/g, "").length >= 10;
}

// Limpa texto livre: remove caracteres de controle Unicode e limita o tamanho.
export function sanitizeText(value: string, max = 500): string {
  return value.replace(/\p{C}/gu, "").slice(0, max);
}
