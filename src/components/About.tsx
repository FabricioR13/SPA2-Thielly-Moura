import { Icon } from "./icons";
import { Btn, Counter, Reveal, SectionHeading } from "./ui";
import { benefits, processSteps, stats } from "../data";
import { site } from "../config";

/* ---------------------------------------------------------
   SOBRE
--------------------------------------------------------- */
export function About() {
  const differentials = [
    "Atendimento individual e personalizado",
    "Produtos selecionados e ambiente higienizado",
    "Formação na área da saúde e técnicas atualizadas",
    "Espaço acolhedor no Centro de Sapucaia do Sul",
  ];

  return (
    <section id="sobre" className="relative overflow-hidden bg-cream-100 py-24 lg:py-32">
      <div className="pointer-events-none absolute -top-32 right-0 h-96 w-96 animate-float-slow rounded-full bg-gold-200/35 blur-[90px]" />

      <div className="mx-auto grid max-w-[1220px] items-center gap-16 px-5 sm:px-6 lg:grid-cols-2 lg:gap-20">
        {/* Imagens */}
        <Reveal variant="left" className="relative">
          <div className="relative">
            <div className="aspect-[5/6] overflow-hidden rounded-[2rem_2rem_2rem_10rem] border border-cream-300 shadow-[0_40px_80px_-40px_rgba(43,54,36,.5)]">
              <img
                src="https://images.pexels.com/photos/5793781/pexels-photo-5793781.jpeg?auto=compress&cs=tinysrgb&w=900&h=1100&dpr=2"
                alt="Thielly Moura atendendo cliente em sessão de massagem"
                className="h-full w-full object-cover transition-transform duration-[1.6s] hover:scale-105"
                loading="lazy"
              />
            </div>

            <div className="absolute -right-4 bottom-10 w-40 overflow-hidden rounded-3xl border-4 border-cream-50 shadow-xl sm:-right-8 sm:w-52">
              <img
                src="https://images.pexels.com/photos/8988362/pexels-photo-8988362.jpeg?auto=compress&cs=tinysrgb&w=500&h=500&dpr=2"
                alt="Detalhe de massagem terapêutica nas costas com velas"
                className="aspect-square w-full object-cover"
                loading="lazy"
              />
            </div>

            <div className="absolute -top-6 -left-4 flex flex-col items-center rounded-2xl bg-sage-800 px-5 py-4 text-cream-50 shadow-lg sm:-left-8">
              <span className="font-display text-4xl leading-none font-medium">
                <Counter value={7} suffix="+" />
              </span>
              <span className="mt-1 text-[10px] font-medium tracking-[0.2em] text-gold-300 uppercase">
                Anos de cuidado
              </span>
            </div>
          </div>
        </Reveal>

        {/* Texto */}
        <div>
          <SectionHeading
            align="left"
            eyebrow="Sobre o espaço"
            title="Cuidar de você é a nossa"
            script="essência"
          />

          <Reveal delay={200}>
            <p className="mt-7 text-[15.5px] leading-[1.8] font-light text-clay-700/85">
              Sou <strong className="font-medium text-sage-800">Thielly Moura</strong>, massoterapeuta
              em Sapucaia do Sul, e criei este espaço para que cada pessoa encontre um momento
              verdadeiramente seu. Aqui, técnica e acolhimento caminham juntos: do Head Spa que
              renova o couro cabeludo e a mente, às massagens que aliviam dores e devolvem a
              mobilidade.
            </p>
          </Reveal>

          <Reveal delay={260}>
            <p className="mt-4 text-[15.5px] leading-[1.8] font-light text-clay-700/85">
              Seu bem-estar merece cuidado, presença e resultados reais — e é exatamente isso que
              você encontra em cada atendimento.
            </p>
          </Reveal>

          <Reveal delay={320}>
            <ul className="mt-9 grid gap-4 sm:grid-cols-2">
              {differentials.map((d) => (
                <li key={d} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sage-100 text-sage-700">
                    <Icon name="check" className="h-3.5 w-3.5" strokeWidth={2} />
                  </span>
                  <span className="text-[14px] leading-snug text-clay-700/85">{d}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={380}>
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <Btn href="#contato" icon="whatsapp">
                Falar com a Thielly
              </Btn>
              <a
                href={site.instagram}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-2 text-[13px] font-medium tracking-wide text-sage-700"
              >
                <Icon name="instagram" className="h-4.5 w-4.5" />
                <span className="link-underline">{site.instagramHandle}</span>
              </a>
            </div>
          </Reveal>

          <Reveal delay={440}>
            <p className="font-script mt-10 text-4xl text-gold-600">Thielly Moura</p>
          </Reveal>
        </div>
      </div>

      {/* Números */}
      <div className="mx-auto mt-24 max-w-[1220px] px-5 sm:px-6">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-sage-200/70 bg-sage-200/70 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal
              key={s.label}
              delay={i * 90}
              className="bg-cream-50 px-6 py-9 text-center transition-colors duration-500 hover:bg-sage-50"
            >
              <p className="font-display text-4xl leading-none font-light text-sage-800 sm:text-5xl">
                <Counter value={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-3 text-[11px] font-medium tracking-[0.2em] text-clay-600/80 uppercase">
                {s.label}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------
   BENEFÍCIOS
--------------------------------------------------------- */
export function Benefits() {
  return (
    <section className="relative overflow-hidden bg-sage-50 py-24 lg:py-32">
      <div className="pointer-events-none absolute inset-0 grain-dark opacity-70" />
      <div className="pointer-events-none absolute -bottom-40 left-1/2 h-[28rem] w-[28rem] -translate-x-1/2 animate-breathe rounded-full bg-sage-300/30 blur-[100px]" />

      <div className="relative mx-auto max-w-[1220px] px-5 sm:px-6">
        <SectionHeading
          eyebrow="Por que se cuidar"
          title="O que a massagem"
          script="faz por você"
          subtitle="Mais do que um momento de relaxamento: são benefícios reais que você sente no corpo e na mente, já nas primeiras sessões."
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((b, i) => (
            <Reveal key={b.title} delay={i * 110} variant="up">
              <div className="group relative h-full overflow-hidden rounded-3xl border border-sage-200/80 bg-cream-50 p-8 transition-all duration-500 hover:-translate-y-2 hover:border-sage-300 hover:shadow-[0_30px_60px_-35px_rgba(43,54,36,.45)]">
                <span className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full bg-sage-200/50 transition-transform duration-700 group-hover:scale-150" />
                <span className="relative flex h-16 w-16 items-center justify-center rounded-full border border-sage-300/70 bg-sage-100 text-sage-700 transition-all duration-500 group-hover:scale-110 group-hover:bg-sage-700 group-hover:text-cream-50">
                  <Icon name={b.icon} className="h-8 w-8" />
                </span>
                <h3 className="relative mt-6 font-display text-[1.45rem] leading-tight font-medium text-sage-900">
                  {b.title}
                </h3>
                <p className="relative mt-2 text-[14px] leading-relaxed font-light text-clay-700/80">
                  {b.text}
                </p>
                <span className="relative mt-5 block h-px w-10 bg-gold-400 transition-all duration-500 group-hover:w-20" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------
   COMO AGENDAR
--------------------------------------------------------- */
export function Process() {
  return (
    <section className="relative overflow-hidden bg-cream-200/60 py-24 lg:py-28">
      <div className="mx-auto max-w-[1220px] px-5 sm:px-6">
        <SectionHeading
          eyebrow="Simples assim"
          title="Agendar o seu momento leva"
          script="menos de 2 minutos"
        />

        <div className="relative mt-16">
          <div className="absolute top-10 right-0 left-0 hidden h-px bg-gradient-to-r from-transparent via-sage-400/50 to-transparent lg:block" />
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {processSteps.map((s, i) => (
              <Reveal key={s.number} delay={i * 130}>
                <div className="group relative flex flex-col items-center text-center lg:items-start lg:text-left">
                  <span className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full border border-sage-300/70 bg-cream-50 font-display text-2xl font-medium text-sage-800 shadow-[0_18px_40px_-24px_rgba(43,54,36,.5)] transition-all duration-500 group-hover:scale-105 group-hover:bg-sage-700 group-hover:text-cream-50">
                    {s.number}
                  </span>
                  <h3 className="mt-6 font-display text-[1.4rem] font-medium text-sage-900">
                    {s.title}
                  </h3>
                  <p className="mt-2.5 max-w-xs text-[14px] leading-relaxed font-light text-clay-700/80">
                    {s.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={200} className="mt-16 flex justify-center">
          <Btn href="#contato" icon="whatsapp" className="px-9 py-4">
            Quero agendar agora
          </Btn>
        </Reveal>
      </div>
    </section>
  );
}
