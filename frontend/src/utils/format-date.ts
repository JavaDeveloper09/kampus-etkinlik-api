// API → kutu: "15-10-2026" → "2026-10-15"
export function toInputDate(apiDate: string): string {
  const [day, month, year] = apiDate.split("-");
  return [year, month, day].join("-");
}

// Kutu → API: "2026-10-15" → "15-10-2026"
export function toApiDate(inputDate: string): string {
  const [year, month, day] = inputDate.split("-");
  return [day, month, year].join("-");
}

// API tarihini okunur yazar: "15-10-2026" → "15 Ekim 2026"
export function formatDate(apiDate: string): string {
  return new Date(toInputDate(apiDate) + "T00:00").toLocaleDateString(
    "tr-TR",
    {
      day: "numeric",
      month: "long",
      year: "numeric",
    },
  );
}