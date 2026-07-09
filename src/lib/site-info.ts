export const SITE_INFO = {
  name: "Varunavi Vastra",
  tagline: "Where Tradition Meets Trend",
  phone: "+91 93592 11246",
  phoneHref: "919359211246", // for wa.me / tel: links, no + or spaces
  address: {
    line: "267/38, Raviwar Peth, Bhadrawati Chowk, Kuchan High School Road, Solapur",
  },
  hours: "Open 24 hours",
  category: "Clothing (brand)",
  shipping: "Worldwide shipping",
  policy: "No Exchange · No Returns",
  social: {
    // Fill these in with your real profile URLs — leave blank to hide an icon.
    instagram: "",
    youtube: "",
  },
} as const;

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${SITE_INFO.phoneHref}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
