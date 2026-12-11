import { useEffect, useState } from "react";
import { Icon } from "./icons";
import { Reveal, SectionHeading } from "./ui";
import { faqs, testimonials } from "../data";
import { site, waLink } from "../config";
import { cn } from "../utils/cn";

/* ---------------------------------------------------------
   DEPOIMENTOS
--------------------------------------------------------- */
export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % testimonials.length), 6500);
    return () => clearInterval(id);
  }, [paused]);

  const go = (dir: number) =>
    setIndex((i) => (i + dir + testimonials.length) % testimonials.length);

  return (
    <section
      id="depoimentos"
      className="relative overflow-hidden bg-cream-100 py-24 lg:py-32"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="pointer-events-none absolute -top-20 right-10 h-80 w-80 animate-breathe rounded-full bg-gold-200/40 blur-[90px]" />

      <div className="relative mx-auto max-w-[1100px] px-5 sm:px-6">
        <SectionHeading
          eyebrow="Depoimentos"
          title="Quem vive a experiência,"
          script="recomenda"
          subtitle="Histórias reais de quem transformou o cuidado em rotina."
        />

        <Reveal delay={120} className="mt-14">
          <div className="relative rounded-[2.5rem] border border-sage-200/80 bg-cream-50 p-8 shadow-[0_40px_80px_-50px_rgba(43,54,36,.45)] sm:p-14">
            <Icon
              name="quote"
              className="absolute -top-7 left-8 h-16 w-16 text-gold-300/70 sm:left-12"
            />

            <div className="overflow-hidden">
              <div
                className="flex transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)]"
                style={{ transform: `translateX(-${index * 100}%)` }}
              >
                {testimonials.map((t) => (
                  <div key={t.name} className="w-full shrink-0 px-1">
                    <div className="mx-auto max-w-3xl text-center">
                      <div className="mb-5 flex justify-center gap-1 text-gold-500">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Icon key={i} name="star" className="h-4.5 w-4.5" />
                        ))}
                      </div>
                      <p className="font-display text-[1.35rem] leading-[1.5] font-light text-sage-900 italic sm:text-[1.65rem]">
                        “{t.text}”
                      </p>
                      <div className="mt-7 flex items-center justify-center gap-4">
                        <span className="h-px w-10 bg-sage-300" />
                        <div>
                          <p className="text-[14px] font-medium tracking-wide text-sage-800">
                            {t.name}
                          </p>
                          <p className="mt-0.5 text-[11.5px] tracking-[0.16em] text-gold-600 uppercase">
                            {t.service}
                          </p>
                        </div>
                        <span className="h-px w-10 bg-sage-300" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Controles */}
            <div className="mt-10 flex items-center justify-center gap-5">
              <button
                onClick={() => go(-1)}
                aria-label="Depoimento anterior"
                className="flex h-11 w-11 rotate-180 items-center justify-center rounded-full border border-sage-300/70 text-sage-800 transition-all duration-400 hover:bg-sage-700 hover:text-cream-50"
              >
                <Icon name="arrowRight" className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-2.5">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setIndex(i)}
                    aria-label={`Ir para depoimento ${i + 1}`}
                    className={cn(
                      "h-2 rounded-full transition-all duration-500",
                      i === index ? "w-8 bg-sage-700" : "w-2 bg-sage-300 hover:bg-sage-400",
                    )}
                  />
                ))}
              </div>

              <button
                onClick={() => go(1)}
                aria-label="Próximo depoimento"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-sage-300/70 text-sage-800 transition-all duration-400 hover:bg-sage-700 hover:text-cream-50"
              >
                <Icon name="arrowRight" className="h-4 w-4" />
              </button>
            </div>
          </div>
        </Reveal>

        <Reveal delay={200} className="mt-10 text-center">
          <a
            href={site.instagram}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2.5 text-[13px] font-medium tracking-wide text-sage-700"
          >
            <Icon name="instagram" className="h-4.5 w-4.5" />
            <span className="link-underline">Veja mais feedbacks no Instagram</span>
            <Icon
              name="arrowRight"
              className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1.5"
            />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------
   FAQ
--------------------------------------------------------- */
export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="relative overflow-hidden bg-sage-50 py-24 lg:py-32">
      <div className="mx-auto grid max-w-[1220px] gap-14 px-5 sm:px-6 lg:grid-cols-[.85fr_1.15fr] lg:gap-16">
        {/* Coluna esquerda */}
        <div>
          <SectionHeading
            align="left"
            eyebrow="Dúvidas frequentes"
            title="Tudo o que você precisa saber antes de"
            script="agendar"
          />

          <Reveal delay={200}>
            <div className="mt-10 rounded-[2rem] border border-sage-200/80 bg-cream-50 p-8">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-sage-100 text-sage-700">
                <Icon name="leaf" className="h-6 w-6" />
              </span>
              <h3 className="mt-5 font-display text-2xl font-medium text-sage-900">
                Ainda tem dúvidas?
              </h3>
              <p className="mt-2.5 text-[14px] leading-relaxed font-light text-clay-700/80">
                Me chame no WhatsApp — eu mesma respondo e te ajudo a escolher o melhor cuidado para
                o seu momento.
              </p>
              <a
                href={waLink("Olá, Thielly! Tenho algumas dúvidas sobre os serviços do SPA 💚")}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-sage-700 px-6 py-3.5 text-[12px] font-medium tracking-[0.16em] text-cream-50 uppercase transition-colors hover:bg-sage-800"
              >
                <Icon name="whatsapp" className="h-4 w-4" />
                Tirar dúvidas
              </a>
            </div>
          </Reveal>
        </div>

        {/* Acordeão */}
        <div className="space-y-3.5">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={f.q} delay={i * 70}>
                <div
                  className={cn(
                    "overflow-hidden rounded-2xl border bg-cream-50 transition-all duration-500",
                    isOpen
                      ? "border-sage-400/70 shadow-[0_24px_50px_-35px_rgba(43,54,36,.45)]"
                      : "border-sage-200/70 hover:border-sage-300",
                  )}
                >
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-5 px-6 py-5 text-left sm:px-7"
                  >
                    <span
                      className={cn(
                        "font-display text-[1.15rem] leading-snug font-medium transition-colors duration-400 sm:text-[1.25rem]",
                        isOpen ? "text-sage-800" : "text-sage-900/85",
                      )}
                    >
                      {f.q}
                    </span>
                    <span
                      className={cn(
                        "flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-500",
                        isOpen
                          ? "rotate-45 bg-sage-700 text-cream-50"
                          : "bg-sage-100 text-sage-700",
                      )}
                    >
                      <Icon name="plus" className="h-4 w-4" strokeWidth={1.8} />
                    </span>
                  </button>
                  <div
                    className="grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.22,1,.36,1)]"
                    style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                  >
                    <div className="overflow-hidden">
                      <p className="px-6 pb-6 text-[14px] leading-[1.75] font-light text-clay-700/85 sm:px-7">
                        {f.a}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
