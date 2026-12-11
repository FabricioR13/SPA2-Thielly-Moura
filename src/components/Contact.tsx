import { useEffect, useState } from "react";
import { Icon } from "./icons";
import { Logo, Reveal, SectionHeading } from "./ui";
import { headSpaServices, massages } from "../data";
import { site, waLink, waDefault } from "../config";

/* ---------------------------------------------------------
   CONTATO
--------------------------------------------------------- */
const options = [
  ...headSpaServices.map((s) => `${s.name} — ${s.duration} · ${s.price}`),
  ...massages.map((m) => `${m.name}`),
  "Pacote de Massagem — 5 sessões",
  "Pacote de Massagem — 10 sessões",
  "Combo Aniversariante",
  "Não sei ainda / quero uma indicação",
];

export function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: options[0],
    date: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text =
      `Olá, Thielly! 💚 Meu nome é *${form.name || "(nome)"}*.\n` +
      `Telefone: ${form.phone || "-"}\n` +
      `Serviço desejado: *${form.service}*\n` +
      `Data preferida: ${form.date || "a combinar"}\n` +
      (form.message ? `Observações: ${form.message}\n` : "") +
      `\nGostaria de confirmar a disponibilidade. Obrigada!`;
    window.open(waLink(text), "_blank");
    setSent(true);
    setTimeout(() => setSent(false), 6000);
  };

  const channels = [
    {
      icon: "whatsapp" as const,
      title: "WhatsApp",
      text: site.whatsappDisplay,
      note: "Resposta rápida em horário comercial",
      href: waDefault,
      accent: "bg-sage-700 text-cream-50",
    },
    {
      icon: "instagram" as const,
      title: "Instagram",
      text: site.instagramHandle,
      note: "Bastidores, novidades e feedbacks",
      href: site.instagram,
      accent: "bg-clay-600 text-cream-50",
    },
    {
      icon: "pin" as const,
      title: "Endereço",
      text: `${site.address.district} · ${site.city} — ${site.state}`,
      note: site.address.street,
      href: site.mapsUrl,
      accent: "bg-gold-600 text-cream-50",
    },
    {
      icon: "calendar" as const,
      title: "Agendamento online",
      text: "Agenda em tempo real",
      note: "Escolha dia e horário disponíveis",
      href: site.bookingUrl,
      accent: "bg-sage-600 text-cream-50",
    },
  ];

  const inputClass =
    "w-full rounded-2xl border border-sage-200 bg-cream-50 px-5 py-3.5 text-[14px] font-light text-sage-900 placeholder:text-clay-400/70 transition-all duration-300 outline-none focus:border-sage-500 focus:ring-4 focus:ring-sage-500/12";

  return (
    <section id="contato" className="relative overflow-hidden bg-cream-100 py-24 lg:py-32">
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-[26rem] w-[26rem] animate-float-slow rounded-full bg-sage-200/45 blur-[100px]" />

      <div className="relative mx-auto max-w-[1220px] px-5 sm:px-6">
        <SectionHeading
          eyebrow="Agendamento & contato"
          title="Vamos reservar o seu"
          script="momento"
          subtitle="Escolha o canal que preferir. Respondemos rápido e enviamos todas as orientações para o seu atendimento."
        />

        <div className="mt-16 grid gap-8 lg:grid-cols-[1fr_1.05fr]">
          {/* Canais */}
          <div className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              {channels.map((c, i) => (
                <Reveal key={c.title} delay={i * 90} variant="left">
                  <a
                    href={c.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex h-full flex-col rounded-3xl border border-sage-200/80 bg-cream-50 p-6 transition-all duration-500 hover:-translate-y-1.5 hover:border-sage-300 hover:shadow-[0_30px_55px_-35px_rgba(43,54,36,.45)]"
                  >
                    <span
                      className={`flex h-11 w-11 items-center justify-center rounded-2xl transition-transform duration-500 group-hover:scale-110 ${c.accent}`}
                    >
                      <Icon name={c.icon} className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 text-[11px] font-semibold tracking-[0.22em] text-clay-500 uppercase">
                      {c.title}
                    </h3>
                    <p className="mt-1.5 font-display text-[1.3rem] leading-tight font-medium text-sage-900">
                      {c.text}
                    </p>
                    <p className="mt-2 text-[12.5px] leading-snug font-light text-clay-700/75">
                      {c.note}
                    </p>
                  </a>
                </Reveal>
              ))}
            </div>

            {/* Horários */}
            <Reveal delay={200}>
              <div className="relative overflow-hidden rounded-3xl border border-sage-200/80 bg-sage-800 p-7 text-cream-50">
                <div className="grain absolute inset-0 opacity-20" />
                <div className="relative">
                  <div className="flex items-center gap-3">
                    <Icon name="clock" className="h-5 w-5 text-gold-300" />
                    <h3 className="text-[11px] font-semibold tracking-[0.24em] uppercase">
                      Horário de funcionamento
                    </h3>
                  </div>
                  <ul className="mt-5 space-y-3">
                    {site.hours.map((h) => (
                      <li
                        key={h.day}
                        className="flex items-center justify-between border-b border-cream-100/12 pb-3 last:border-0 last:pb-0"
                      >
                        <span className="text-[13.5px] font-light text-cream-100/90">{h.day}</span>
                        <span
                          className={
                            h.time === "Fechado"
                              ? "text-[13.5px] text-cream-200/55"
                              : "font-display text-[16px] font-medium text-gold-300"
                          }
                        >
                          {h.time}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-5 flex items-start gap-2 text-[12.5px] leading-relaxed font-light text-cream-200/75">
                    <Icon name="sparkle" className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" />
                    Atendimento exclusivamente com hora marcada. Sugestão: agende com antecedência
                    para garantir o melhor horário.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Formulário */}
          <Reveal variant="right" delay={120}>
            <form
              onSubmit={handleSubmit}
              className="rounded-[2.5rem] border border-sage-200/80 bg-cream-50 p-7 shadow-[0_40px_80px_-50px_rgba(43,54,36,.45)] sm:p-9"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-sage-100 text-sage-700">
                  <Icon name="calendar" className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-2xl leading-tight font-medium text-sage-900">
                    Solicitar agendamento
                  </h3>
                  <p className="text-[12px] text-clay-600/80">
                    Preencha e envie — cai direto no nosso WhatsApp
                  </p>
                </div>
              </div>

              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                <label className="block sm:col-span-1">
                  <span className="mb-2 block text-[11px] font-medium tracking-[0.16em] text-clay-600 uppercase">
                    Seu nome
                  </span>
                  <input
                    required
                    value={form.name}
                    onChange={set("name")}
                    placeholder="Como podemos te chamar?"
                    className={inputClass}
                  />
                </label>

                <label className="block sm:col-span-1">
                  <span className="mb-2 block text-[11px] font-medium tracking-[0.16em] text-clay-600 uppercase">
                    WhatsApp
                  </span>
                  <input
                    required
                    value={form.phone}
                    onChange={set("phone")}
                    inputMode="tel"
                    placeholder="(51) 9 0000-0000"
                    className={inputClass}
                  />
                </label>

                <label className="block sm:col-span-2">
                  <span className="mb-2 block text-[11px] font-medium tracking-[0.16em] text-clay-600 uppercase">
                    Serviço desejado
                  </span>
                  <select
                    value={form.service}
                    onChange={set("service")}
                    className={`${inputClass} appearance-none bg-[length:18px] bg-[right_1.1rem_center] bg-no-repeat pr-12`}
                    style={{
                      backgroundImage:
                        "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%234b5c3e' stroke-width='1.6' stroke-linecap='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E\")",
                    }}
                  >
                    {options.map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                </label>

                <label className="block sm:col-span-2">
                  <span className="mb-2 block text-[11px] font-medium tracking-[0.16em] text-clay-600 uppercase">
                    Data ou período preferido
                  </span>
                  <input
                    value={form.date}
                    onChange={set("date")}
                    placeholder="Ex.: sábado à tarde / 22 de junho"
                    className={inputClass}
                  />
                </label>

                <label className="block sm:col-span-2">
                  <span className="mb-2 block text-[11px] font-medium tracking-[0.16em] text-clay-600 uppercase">
                    Mensagem (opcional)
                  </span>
                  <textarea
                    value={form.message}
                    onChange={set("message")}
                    rows={3}
                    placeholder="Conte se tem alguma queixa, dor ou preferência de técnica"
                    className={`${inputClass} resize-none`}
                  />
                </label>
              </div>

              <button
                type="submit"
                className="group relative mt-7 flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-full bg-sage-700 px-7 py-4 text-[12.5px] font-medium tracking-[0.18em] text-cream-50 uppercase transition-all duration-500 hover:-translate-y-0.5 hover:bg-sage-800"
              >
                <span className="pointer-events-none absolute inset-0 -translate-x-[120%] skew-x-[-18deg] bg-white/20 transition-transform duration-700 group-hover:translate-x-[220%]" />
                <Icon name="whatsapp" className="relative h-4.5 w-4.5" />
                <span className="relative">Enviar pelo WhatsApp</span>
              </button>

              {sent && (
                <p className="mt-4 animate-fade rounded-2xl border border-sage-300 bg-sage-50 px-5 py-3.5 text-center text-[13px] text-sage-800">
                  💚 Mensagem preparada! Se o WhatsApp não abrir automaticamente, verifique o
                  bloqueador de pop-ups.
                </p>
              )}

              <p className="mt-4 text-center text-[11.5px] leading-relaxed font-light text-clay-600/75">
                Prefere escolher sozinha o horário?{" "}
                <a
                  href={site.bookingUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="link-underline font-medium text-sage-700"
                >
                  use a agenda online
                </a>
                . Seus dados são usados apenas para o contato do agendamento.
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------
   RODAPÉ
--------------------------------------------------------- */
export function Footer() {
  const links = [
    { href: "#inicio", label: "Início" },
    { href: "#sobre", label: "Sobre" },
    { href: "#servicos", label: "Serviços" },
    { href: "#pacotes", label: "Pacotes" },
    { href: "#depoimentos", label: "Depoimentos" },
    { href: "#contato", label: "Contato" },
  ];

  const services = [
    "Head Spa Simples",
    "Head Spa Plus",
    "Head Spa Premium",
    "Massagem Relaxante",
    "Drenagem Linfática",
    "Pacotes de sessões",
  ];

  return (
    <footer className="relative overflow-hidden bg-sage-950 pt-20 pb-8 text-cream-100">
      <div className="pointer-events-none absolute inset-0 grain opacity-25" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-sage-800/50 blur-[110px]" />

      <div className="relative mx-auto max-w-[1220px] px-5 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr_1fr_1.1fr]">
          {/* Marca */}
          <div>
            <div className="flex items-center gap-3">
              <Logo size={54} />
              <div>
                <p className="font-display text-[22px] leading-none font-medium">Thielly Moura</p>
                <p className="mt-1.5 text-[10px] font-medium tracking-[0.32em] text-gold-300 uppercase">
                  Head Spa & Massagens
                </p>
              </div>
            </div>
            <p className="mt-6 max-w-xs text-[13.5px] leading-relaxed font-light text-cream-200/75">
              {site.claim} Relaxamento, saúde e autoestima em Sapucaia do Sul — RS.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href={waDefault}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-cream-100/20 transition-all duration-500 hover:scale-110 hover:bg-cream-100 hover:text-sage-900"
              >
                <Icon name="whatsapp" className="h-5 w-5" />
              </a>
              <a
                href={site.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-cream-100/20 transition-all duration-500 hover:scale-110 hover:bg-cream-100 hover:text-sage-900"
              >
                <Icon name="instagram" className="h-5 w-5" />
              </a>
              <a
                href={site.mapsUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Localização"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-cream-100/20 transition-all duration-500 hover:scale-110 hover:bg-cream-100 hover:text-sage-900"
              >
                <Icon name="pin" className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Navegação */}
          <div>
            <h3 className="text-[11px] font-semibold tracking-[0.24em] text-gold-300 uppercase">
              Navegação
            </h3>
            <ul className="mt-5 space-y-3">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="link-underline text-[13.5px] font-light text-cream-200/80 transition-colors hover:text-cream-50"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Serviços */}
          <div>
            <h3 className="text-[11px] font-semibold tracking-[0.24em] text-gold-300 uppercase">
              Serviços
            </h3>
            <ul className="mt-5 space-y-3">
              {services.map((s) => (
                <li key={s}>
                  <a
                    href="#servicos"
                    className="link-underline text-[13.5px] font-light text-cream-200/80 transition-colors hover:text-cream-50"
                  >
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h3 className="text-[11px] font-semibold tracking-[0.24em] text-gold-300 uppercase">
              Onde estamos
            </h3>
            <a
              href={site.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-5 flex items-start gap-3 text-[13.5px] leading-relaxed font-light text-cream-200/80 transition-colors hover:text-cream-50"
            >
              <Icon name="pin" className="mt-0.5 h-4.5 w-4.5 shrink-0 text-gold-300" />
              <span>{site.address.full}</span>
            </a>
            <a
              href={waDefault}
              target="_blank"
              rel="noreferrer"
              className="mt-4 flex items-center gap-3 text-[13.5px] font-light text-cream-200/80 transition-colors hover:text-cream-50"
            >
              <Icon name="whatsapp" className="h-4.5 w-4.5 shrink-0 text-gold-300" />
              {site.whatsappDisplay}
            </a>
            <a
              href={site.bookingUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-2.5 rounded-full bg-gold-500 px-6 py-3.5 text-[11.5px] font-medium tracking-[0.16em] text-sage-950 uppercase transition-all duration-500 hover:-translate-y-0.5 hover:bg-gold-400"
            >
              <Icon name="calendar" className="h-4 w-4" />
              Agenda online
            </a>
            <p className="mt-4 text-[12px] font-light text-cream-200/60">
              Seg a Sex 09h–20h · Sáb 09h–18h
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-cream-100/12 pt-7 sm:flex-row">
          <p className="text-[12px] font-light text-cream-200/60">
            © {new Date().getFullYear()} {site.name} — Todos os direitos reservados.
          </p>
          <p className="flex items-center gap-1.5 text-[12px] font-light text-cream-200/60">
            Feito com <Icon name="heart" className="h-3.5 w-3.5 text-gold-400" /> para o seu
            bem-estar
          </p>
        </div>
      </div>
    </footer>
  );
}

/* ---------------------------------------------------------
   BOTÕES FLUTUANTES
--------------------------------------------------------- */
export function FloatingActions() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed right-4 bottom-4 z-50 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6">
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Voltar ao topo"
        className={`flex h-11 w-11 items-center justify-center rounded-full border border-sage-300 bg-cream-50/90 text-sage-800 shadow-lg backdrop-blur transition-all duration-500 hover:bg-sage-700 hover:text-cream-50 ${
          show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
        }`}
      >
        <Icon name="arrowUp" className="h-4.5 w-4.5" />
      </button>

      <a
        href={waDefault}
        target="_blank"
        rel="noreferrer"
        className="group relative flex items-center gap-3 rounded-full bg-sage-700 py-3.5 pr-5 pl-4 text-cream-50 shadow-[0_18px_40px_-16px_rgba(43,54,36,.7)] transition-all duration-500 hover:bg-sage-800"
      >
        <span className="absolute inset-0 animate-pulse-ring rounded-full bg-sage-600/45" />
        <Icon name="whatsapp" className="relative h-6 w-6" />
        <span className="relative hidden text-[12px] font-medium tracking-[0.14em] uppercase sm:block">
          Agendar agora
        </span>
      </a>
    </div>
  );
}
