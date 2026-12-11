/**
 * ==========================================================
 *  CONFIGURAÇÕES DO SITE — SPA Thielly Moura
 *  👉 Altere aqui os dados de contato e os links de agendamento
 * ==========================================================
 */

export const site = {
  name: "SPA Thielly Moura",
  shortName: "Thielly Moura",
  tagline: "Head Spa & Massagens",
  claim: "Cuidar de você é a nossa essência 💚",
  city: "Sapucaia do Sul",
  state: "RS",
  /** Substitua pelo número real no formato internacional (55 + DDD + número) */
  whatsapp: "5551999999999",
  whatsappDisplay: "(51) 99999-9999",
  instagram: "https://instagram.com/spa_thiellymoura",
  instagramHandle: "@spa_thiellymoura",
  /** Link do MinhaAgenda (online.maapp.com.br) usado nos botões de agendamento */
  bookingUrl: "https://online.maapp.com.br/",
  address: {
    street: "R. Prof. Francisco Brochado da Rocha, 222 — Sala 203",
    district: "Centro",
    full: "R. Prof. Francisco Brochado da Rocha, 222 — Sala 203, Centro, Sapucaia do Sul - RS, 93220-680",
  },
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(
      "Head SPA Thielly Moura, R. Prof. Francisco Brochado da Rocha, 222 - Sala 203, Centro, Sapucaia do Sul - RS, 93220-680",
    ),
  hours: [
    { day: "Segunda a Sexta", time: "09h às 20h" },
    { day: "Sábado", time: "09h às 18h" },
    { day: "Domingo", time: "Fechado" },
  ],
};

/** Link do WhatsApp já com mensagem pré-preenchida */
export function waLink(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const waDefault = waLink(
  "Olá, Thielly! Vim pelo site e gostaria de agendar um horário no SPA Thielly Moura 💚",
);
