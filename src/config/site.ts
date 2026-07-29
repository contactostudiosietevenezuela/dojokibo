export const siteConfig = {
  name: "DojoKibō",
  tagline: "Disciplina. Fuerza. Competencia.",
  instagramHandle: "@trainerdefense",
  instagramUrl: "https://instagram.com/trainerdefense",
  whatsappNumber: "584248530971",
  whatsappDisplay: "+58 424-8530971",
  location: "Villa Alianza, Venezuela",
  locationReference: "Al lado de Casa Alba",
} as const;

export function getWhatsappUrl(message?: string) {
  const base = `https://wa.me/${siteConfig.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
