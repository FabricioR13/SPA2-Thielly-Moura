import { useEffect, useRef } from "react";
import { Icon } from "./icons";
import { Btn, Reveal } from "./ui";
import { marqueeItems } from "../data";
import { site } from "../config";

export function Hero() {
  const artRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      if (artRef.current) {
        artRef.current.style.transform = `translate3d(0, ${window.scrollY * -0.06}px, 0)`;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section id="inicio" className="relative overflow-hidden pt-32 pb-16 sm:pt-40 lg:pt-44">
      {/* Fundo animado */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-cream-50 via-cream-100 to-cream-200" />
        <div className="absolute -top-40 -left-32 h-[34rem] w-[34rem] animate-float-slow rounded-full bg-sage-300/35 blur-[90px]" />
        <div
          className="absolute top-24 -right-28 h-[30rem] w-[30rem] animate-float rounded-full bg-gold-300/40 blur-[90px]"
          style={{ animationDelay: "1.6s" }}
        />
        <div className="absolute bottom-0 left-1/3 h-[26rem] w-[26rem] animate-breathe rounded-full bg-sage-400/25 blur-[100px]" />
        <div className="grain-dark absolute inset-0 opacity-60" />
        {/* arco decorativo */}
        <svg
          viewBox="0 0 600 600"
          className="absolute -right-24 top-10 hidden h-[36rem] w-[36rem] animate-spin-slower opacity-[0.12] lg:block"
        >
          <circle cx="300" cy="300" r="292" fill="none" stroke="#4b5c3e" strokeWidth="1" />
          <circle cx="300" cy="300" r="240" fill="none" stroke="#8d6f42" strokeWidth="1" />
          <circle cx="300" cy="300" r="180" fill="none" stroke="#4b5c3e" strokeWidth="1" />
        </svg>
      </div>

      <div className="mx-auto grid max-w-[1220px] items-center gap-14 px-5 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        {/* Texto */}
        <div className="relative z-10">
          <Reveal>
            <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-sage-300/70 bg-cream-50/70 px-4 py-2 backdrop-blur-sm">
              <Icon name="pin" className="h-4 w-4 text-sage-600" />
              <span className="text-[11px] font-medium tracking-[0.2em] text-sage-700 uppercase">
                Massoterapeuta em {site.city} · {site.state}
              </span>
            </div>
          </Reveal>

          <Reveal delay={90}>
            <h1 className="font-display text-[3.1rem] leading-[0.98] font-light text-sage-900 sm:text-6xl lg:text-[4.6rem]">
              Seu momento de
              <br />
              cuidado merece ser{" "}
              <span className="font-script text-gold-600">prioridade</span>
            </h1>
          </Reveal>

          <Reveal delay={180}>
            <p className="mt-7 max-w-xl text-[16px] leading-[1.75] font-light text-clay-700/85">
              Head Spa, massagens relaxantes, terapêuticas e drenagem linfática em um espaço
              criado para você desacelerar. Cada toque é pensado para devolver{" "}
              <em className="font-normal text-sage-700 not-italic">equilíbrio</em>, alívio e leveza
              para o seu dia a dia.
            </p>
          </Reveal>

          <Reveal delay={260}>
            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <Btn href="#servicos">Ver serviços e preços</Btn>
              <Btn
                href="#contato"
                variant="outline"
                icon="whatsapp"
              >
                Agendar horário
              </Btn>
            </div>
          </Reveal>

          <Reveal delay={340}>
            <div className="mt-11 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-sage-300/40 pt-7">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-1 text-gold-500">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Icon key={i} name="star" className="h-4 w-4" />
                  ))}
                </div>
                <span className="text-[13px] text-clay-700/80">
                  <strong className="font-medium text-sage-800">5,0</strong> avaliação das clientes
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Icon name="clock" className="h-4 w-4 text-sage-600" />
                <span className="text-[13px] text-clay-700/80">
                  Atendimento <strong className="font-medium text-sage-800">exclusivo</strong> com
                  hora marcada
                </span>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Imagem */}
        <div className="relative">
          <div ref={artRef} className="relative">
            <Reveal variant="zoom" className="relative">
              <div className="relative mx-auto aspect-[4/5] w-full max-w-[30rem] overflow-hidden rounded-[14rem_14rem_2rem_2rem] border border-cream-300/70 shadow-[0_50px_90px_-40px_rgba(43,54,36,.55)]">
                <img
                  src={`${import.meta.env.BASE_URL}foto.jpeg`}
                  alt="Cliente recebendo terapia head spa com massagem craniana"
                  className="h-full w-full object-cover"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-sage-900/45 via-transparent to-cream-50/10" />
                <div className="absolute inset-0 ring-1 ring-inset ring-cream-100/30" />
              </div>
            </Reveal>

            {/* selo giratório */}
            <div className="absolute -top-6 -left-2 hidden h-32 w-32 animate-float sm:block lg:-left-10">
              <div className="relative flex h-full w-full items-center justify-center">
                <svg viewBox="0 0 120 120" className="absolute inset-0 animate-spin-slow">
                  <defs>
                    <path
                      id="circlePath"
                      d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0"
                    />
                  </defs>
                  <text
                    fill="#4b5c3e"
                    fontSize="11"
                    letterSpacing="3.4"
                    fontFamily="Jost, sans-serif"
                  >
                    <textPath href="#circlePath">
                      · RELAXAMENTO · SAÚDE · AUTOESTIMA ·
                    </textPath>
                  </text>
                </svg>
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-sage-700 text-cream-50 shadow-lg">
                  <Icon name="lotus" className="h-8 w-8" />
                </span>
              </div>
            </div>

            {/* card flutuante de preço */}
            <div className="absolute -bottom-8 left-1/2 w-[min(20rem,86%)] -translate-x-1/2 animate-float rounded-3xl border border-cream-200 bg-cream-50/90 p-5 shadow-[0_28px_60px_-30px_rgba(43,54,36,.5)] backdrop-blur-md sm:left-auto sm:right-0 sm:translate-x-0">
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sage-100 text-sage-700">
                  <Icon name="sparkle" className="h-6 w-6" />
                </span>
                <div>
                  <p className="text-[10.5px] font-medium tracking-[0.2em] text-gold-600 uppercase">
                    Head Spa a partir de
                  </p>
                  <p className="font-display text-3xl leading-tight font-medium text-sage-900">
                    R$ 200
                  </p>
                </div>
              </div>
              <div className="mt-3 flex items-center gap-2 border-t border-sage-200/60 pt-3">
                <Icon name="check" className="h-3.5 w-3.5 text-sage-600" />
                <span className="text-[12px] text-clay-700/75">
                  Escalda pés, hidratação e massagem facial
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* indicador de rolagem */}
      <div className="mt-20 flex justify-center">
        <a
          href="#sobre"
          className="group flex flex-col items-center gap-2 text-[10px] font-medium tracking-[0.3em] text-sage-700/70 uppercase transition-colors hover:text-sage-800"
        >
          <span>Role para explorar</span>
          <span className="relative flex h-10 w-6 items-start justify-center rounded-full border border-sage-400/60 p-1.5">
            <span className="h-2 w-1 animate-scroll-dot rounded-full bg-sage-700" />
          </span>
        </a>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------
   Faixa animada de serviços
--------------------------------------------------------- */
export function Marquee() {
  const items = [...marqueeItems, ...marqueeItems];
  return (
    <div className="relative overflow-hidden border-y border-sage-800/40 bg-sage-900 py-4">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-sage-900 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-sage-900 to-transparent" />
      <div className="grain absolute inset-0 opacity-30" />
      <div className="flex w-max animate-marquee items-center">
        {items.map((item, i) => (
          <span key={i} className="flex items-center">
            <span className="px-6 font-display text-[15px] font-light tracking-[0.12em] whitespace-nowrap text-cream-100 uppercase sm:text-[17px]">
              {item}
            </span>
            <Icon name="flower" className="h-4 w-4 shrink-0 text-gold-400/80" />
          </span>
        ))}
      </div>
    </div>
  );
}
