import { useState } from "react";
import { Icon, type IconName } from "./icons";
import { Btn, Reveal, SectionHeading } from "./ui";
import { comboAniversariante, headSpaServices, massages, packs } from "../data";
import { waLink } from "../config";
import { cn } from "../utils/cn";

const bookMessage = (name: string, duration: string, price: string) =>
  waLink(
    `Olá, Thielly! 💚 Vim pelo site e gostaria de agendar *${name}* (${duration} — ${price}). Quais horários você tem disponíveis?`,
  );

/* ---------------------------------------------------------
   SERVIÇOS (abas)
--------------------------------------------------------- */
const tabs: { id: "headspa" | "massagens"; label: string; icon: IconName; note: string }[] = [
  {
    id: "headspa",
    label: "Head Spa",
    icon: "sparkle",
    note: "Terapia capilar com massagem craniana, hidratação e facial",
  },
  {
    id: "massagens",
    label: "Massagens",
    icon: "hands",
    note: "Técnicas terapêuticas para alívio, circulação e bem-estar",
  },
];

export function Services() {
  const [tab, setTab] = useState<"headspa" | "massagens">("headspa");
  const activeTab = tabs.find((t) => t.id === tab)!;

  return (
    <section id="servicos" className="relative overflow-hidden bg-cream-100 py-24 lg:py-32">
      <div className="pointer-events-none absolute top-1/3 -left-40 h-[30rem] w-[30rem] animate-float-slow rounded-full bg-sage-200/40 blur-[110px]" />

      <div className="relative mx-auto max-w-[1220px] px-5 sm:px-6">
        <SectionHeading
          eyebrow="Serviços & valores"
          title="Escolha o seu"
          script="ritual"
          subtitle="Valores transparentes, sem taxa de surpresa. Você pode acrescentar uma massagem relaxante completa ao seu Head Spa por apenas R$ 100."
        />

        {/* Abas */}
        <Reveal delay={120}>
          <div className="mt-14 flex justify-center">
            <div className="inline-flex rounded-full border border-sage-300/60 bg-cream-50 p-1.5 shadow-[0_18px_40px_-30px_rgba(43,54,36,.5)]">
              {tabs.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id)}
                  className={cn(
                    "relative flex items-center gap-2.5 rounded-full px-6 py-3 text-[12.5px] font-medium tracking-[0.14em] uppercase transition-all duration-500 sm:px-9",
                    tab === t.id
                      ? "bg-sage-700 text-cream-50 shadow-md"
                      : "text-clay-700/70 hover:text-sage-800",
                  )}
                >
                  <Icon name={t.icon} className="h-4 w-4" />
                  {t.label}
                </button>
              ))}
            </div>
          </div>
          <p key={activeTab.id} className="mt-5 animate-fade text-center text-[13.5px] text-clay-700/70">
            {activeTab.note}
          </p>
        </Reveal>

        {/* Head Spa */}
        {tab === "headspa" && (
          <div key="hs" className="mt-14 grid animate-rise gap-7 lg:grid-cols-3">
            {headSpaServices.map((s, i) => (
              <Reveal key={s.id} delay={i * 120}>
                <article
                  className={cn(
                    "group relative flex h-full flex-col overflow-hidden rounded-[2rem] border bg-cream-50 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_40px_70px_-40px_rgba(43,54,36,.5)]",
                    s.featured
                      ? "border-gold-400/70 shadow-[0_30px_60px_-35px_rgba(141,111,66,.45)]"
                      : "border-sage-200/80",
                  )}
                >
                  {s.featured && (
                    <span className="absolute top-4 left-4 z-10 rounded-full bg-gold-500 px-3.5 py-1.5 text-[10px] font-semibold tracking-[0.18em] text-cream-50 uppercase shadow-md">
                      Mais pedido
                    </span>
                  )}

                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={s.image}
                      alt={s.name}
                      className="h-full w-full object-cover transition-transform duration-[1.4s] group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-sage-950/70 via-sage-950/10 to-transparent" />
                    <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between text-cream-50">
                      <span className="flex items-center gap-1.5 rounded-full bg-cream-50/20 px-3 py-1.5 text-[11px] font-medium tracking-wider backdrop-blur-md">
                        <Icon name="clock" className="h-3.5 w-3.5" />
                        {s.duration}
                      </span>
                      <span className="font-display text-3xl leading-none font-medium">
                        {s.price}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-7">
                    <h3 className="font-display text-[1.6rem] leading-tight font-medium text-sage-900">
                      {s.name}
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-relaxed font-light text-clay-700/80">
                      {s.description}
                    </p>

                    <ul className="mt-5 space-y-2.5 border-t border-sage-200/70 pt-5">
                      {s.includes.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500" />
                          <span className="text-[13.5px] leading-snug text-clay-700/85">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <a
                      href={bookMessage(s.name, s.duration, s.price)}
                      target="_blank"
                      rel="noreferrer"
                      className="group/btn mt-7 flex items-center justify-center gap-2 rounded-full bg-sage-700 px-6 py-3.5 text-[12px] font-medium tracking-[0.16em] text-cream-50 uppercase transition-all duration-500 hover:bg-sage-800"
                    >
                      <Icon name="whatsapp" className="h-4 w-4" />
                      Agendar
                      <Icon
                        name="arrowRight"
                        className="h-4 w-4 transition-transform duration-500 group-hover/btn:translate-x-1"
                      />
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}

        {/* Massagens */}
        {tab === "massagens" && (
          <div key="ms" className="mt-14 animate-rise">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {massages.map((m, i) => (
                <Reveal key={m.name} delay={i * 90}>
                  <div className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-sage-200/80 bg-cream-50 p-8 transition-all duration-500 hover:-translate-y-2 hover:border-sage-300 hover:shadow-[0_36px_65px_-40px_rgba(43,54,36,.5)]">
                    <span className="pointer-events-none absolute -right-12 -bottom-12 h-36 w-36 rounded-full bg-sage-100/70 transition-transform duration-700 group-hover:scale-150" />
                    <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-sage-800 text-cream-50 transition-transform duration-500 group-hover:scale-110">
                      <Icon name={m.icon} className="h-7 w-7" />
                    </span>
                    <h3 className="relative mt-5 font-display text-[1.5rem] leading-tight font-medium text-sage-900">
                      {m.name}
                    </h3>
                    <p className="relative mt-2.5 flex-1 text-[14px] leading-relaxed font-light text-clay-700/80">
                      {m.description}
                    </p>
                    <div className="relative mt-5 flex flex-wrap gap-2">
                      {m.results.map((r) => (
                        <span
                          key={r}
                          className="rounded-full border border-gold-400/50 bg-gold-200/30 px-3 py-1 text-[11px] font-medium tracking-wider text-gold-700 uppercase"
                        >
                          {r}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              ))}

              {/* card de preço das massagens */}
              <Reveal delay={massages.length * 90}>
                <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[1.75rem] bg-sage-800 p-8 text-cream-50">
                  <div className="grain absolute inset-0 opacity-40" />
                  <div className="relative">
                    <span className="text-[11px] font-medium tracking-[0.24em] text-gold-300 uppercase">
                      Sessão avulsa
                    </span>
                    <h3 className="mt-3 font-display text-[1.7rem] leading-tight font-medium">
                      Massagem corporal
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-relaxed font-light text-cream-200/85">
                      Terapêutica, drenagem, modeladora ou relaxante — conforme a sua necessidade.
                    </p>
                  </div>
                  <div className="relative mt-8">
                    <p className="flex items-baseline gap-2">
                      <span className="font-display text-4xl font-medium">R$ 150</span>
                      <span className="text-[12px] text-cream-200/70">· 1 h 10 min</span>
                    </p>
                    <a
                      href={bookMessage("Massagem corporal", "1 h 10 min", "R$ 150")}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-gold-500 px-6 py-3.5 text-[12px] font-medium tracking-[0.16em] text-sage-950 uppercase transition-colors hover:bg-gold-400"
                    >
                      <Icon name="whatsapp" className="h-4 w-4" />
                      Agendar sessão
                    </a>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        )}

        <Reveal delay={150} className="mt-12">
          <p className="mx-auto flex max-w-2xl items-center justify-center gap-3 rounded-2xl border border-gold-400/40 bg-gold-200/25 px-6 py-4 text-center text-[13.5px] text-clay-700">
            <Icon name="sparkle" className="h-5 w-5 shrink-0 text-gold-600" />
            <span>
              <strong className="font-medium text-sage-800">Adicional:</strong> acrescente uma
              massagem relaxante completa ao seu Head Spa por apenas{" "}
              <strong className="font-medium text-sage-800">R$ 100</strong>.
            </span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------
   PACOTES & COMBO ANIVERSARIANTE
--------------------------------------------------------- */
export function Packages() {
  return (
    <section id="pacotes" className="relative overflow-hidden bg-sage-900 py-24 lg:py-32">
      <div className="pointer-events-none absolute inset-0 grain opacity-25" />
      <div className="pointer-events-none absolute -top-32 left-1/4 h-96 w-96 animate-float rounded-full bg-sage-700/50 blur-[110px]" />
      <div
        className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 animate-float-slow rounded-full bg-gold-600/25 blur-[110px]"
        style={{ animationDelay: "2s" }}
      />

      <div className="relative mx-auto max-w-[1220px] px-5 sm:px-6">
        <SectionHeading
          dark
          eyebrow="Experiências exclusivas"
          title="Pacotes que"
          script="presenteiam"
          subtitle="Continuidade traz resultados. Escolha um pacote de sessões ou surpreenda alguém especial com uma experiência completa."
        />

        {/* Combo */}
        <Reveal delay={120} variant="zoom" className="mt-16">
          <div className="relative overflow-hidden rounded-[2.5rem] border border-gold-500/35 bg-gradient-to-br from-sage-800 via-sage-900 to-sage-950 p-8 shadow-[0_50px_90px_-50px_rgba(0,0,0,.8)] sm:p-12">
            <div className="grain absolute inset-0 opacity-30" />
            <div className="relative grid items-center gap-10 lg:grid-cols-[1.1fr_.9fr]">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-gold-400/50 bg-gold-500/15 px-4 py-2 text-[11px] font-medium tracking-[0.22em] text-gold-300 uppercase">
                  <Icon name="gift" className="h-4 w-4" />
                  Experiência mais completa
                </span>
                <h3 className="mt-6 font-display text-4xl leading-[1.05] font-light text-cream-50 sm:text-5xl">
                  {comboAniversariante.title}
                  <span className="font-script block text-gold-300">surpreenda quem você ama</span>
                </h3>
                <p className="mt-5 text-[15px] leading-relaxed font-light text-cream-200/85">
                  2 horas de atendimento dedicado a você ou a quem você quiser presentear — com
                  Head Spa Premium, massagem relaxante completa, mimo especial e uma bebida à
                  escolha.
                </p>

                <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                  {comboAniversariante.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold-500/20 text-gold-300">
                        <Icon name="check" className="h-3 w-3" strokeWidth={2} />
                      </span>
                      <span className="text-[13.5px] leading-snug text-cream-100/90">{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <Btn
                    href={waLink(
                      "Olá, Thielly! 💚 Quero saber mais sobre o *Combo Aniversariante* (2h, Head Spa Premium + massagem relaxante). Quais valores e horários disponíveis?",
                    )}
                    variant="gold"
                    newTab
                  >
                    Quero esse combo
                  </Btn>
                  <span className="flex items-center gap-2 text-[12.5px] text-cream-200/70">
                    <Icon name="clock" className="h-4 w-4 text-gold-300" />
                    {comboAniversariante.duration}
                  </span>
                </div>
              </div>

              <div className="relative">
                <div className="overflow-hidden rounded-[2rem] border border-cream-100/15">
                  <img
                    src="https://images.pexels.com/photos/1926811/pexels-photo-1926811.jpeg?auto=compress&cs=tinysrgb&w=800&h=900&dpr=2"
                    alt="Ambiente de spa com velas acesas, toalhas e flores"
                    className="aspect-[4/5] w-full object-cover transition-transform duration-[1.6s] hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="absolute -bottom-6 left-6 rounded-2xl border border-gold-400/40 bg-sage-950/85 px-6 py-4 backdrop-blur-md">
                  <p className="text-[10px] font-medium tracking-[0.2em] text-gold-300 uppercase">
                    Investimento
                  </p>
                  <p className="mt-1 font-display text-2xl font-medium text-cream-50">
                    {comboAniversariante.price}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Pacotes de massagem */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {packs.map((p, i) => (
            <Reveal key={p.name} delay={i * 130}>
              <div
                className={cn(
                  "group relative flex h-full flex-col rounded-[2rem] border p-8 transition-all duration-500 hover:-translate-y-1.5",
                  p.highlight
                    ? "border-gold-400/50 bg-sage-800"
                    : "border-cream-100/15 bg-sage-800/45",
                )}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-[1.7rem] leading-tight font-medium text-cream-50">
                      {p.name}
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-relaxed font-light text-cream-200/80">
                      {p.description}
                    </p>
                  </div>
                  {p.highlight && (
                    <span className="shrink-0 rounded-full bg-gold-500 px-3 py-1.5 text-[10px] font-semibold tracking-[0.16em] text-sage-950 uppercase">
                      Melhor valor
                    </span>
                  )}
                </div>

                <div className="mt-7 flex items-end justify-between border-t border-cream-100/15 pt-6">
                  <div>
                    <p className="font-display text-4xl leading-none font-medium text-gold-300">
                      {p.price}
                    </p>
                    <p className="mt-2 text-[12px] text-cream-200/70">{p.perSession}</p>
                  </div>
                  <span className="flex items-center gap-1.5 text-[12px] text-cream-200/70">
                    <Icon name="clock" className="h-4 w-4" />
                    {p.duration}
                  </span>
                </div>

                <a
                  href={waLink(
                    `Olá, Thielly! 💚 Tenho interesse no *${p.name}* (${p.price}). Como funciona o agendamento das sessões?`,
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-7 flex items-center justify-center gap-2 rounded-full border border-cream-100/25 px-6 py-3.5 text-[12px] font-medium tracking-[0.16em] text-cream-50 uppercase transition-all duration-500 hover:bg-cream-50 hover:text-sage-900"
                >
                  <Icon name="whatsapp" className="h-4 w-4" />
                  Solicitar pacote
                </a>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200} className="mt-12 text-center">
          <p className="text-[13.5px] font-light text-cream-200/75">
            Os pacotes podem ser pagos à vista ou divididos, e as sessões agendadas conforme a sua
            rotina. Fale com a gente e monte o seu plano de cuidado.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
