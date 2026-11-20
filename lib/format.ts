const THAI_LOCALE = "th-TH";

export function formatThaiDate(isoDate: string): string {
  return new Date(isoDate).toLocaleDateString(THAI_LOCALE, { year: "numeric", month: "long", day: "numeric" });
}

export function formatBaht(amount: number): string {
  return `${amount.toLocaleString(THAI_LOCALE)} บาท`;
}
