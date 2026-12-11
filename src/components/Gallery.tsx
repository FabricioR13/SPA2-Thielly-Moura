import { Reveal, SectionHeading } from "./ui";
import { Icon } from "./icons";

const shots = [
  {
    src: "https://images.pexels.com/photos/8834074/pexels-photo-8834074.jpeg?auto=compress&cs=tinysrgb&w=700&h=900&dpr=2",
    alt: "Lavagem e hidratação dos cabelos durante o head spa",
    label: "Head Spa",
  },
  {
    src: "https://images.pexels.com/photos/6724373/pexels-photo-6724373.jpeg?auto=compress&cs=tinysrgb&w=700&h=700&dpr=2",
    alt: "Escalda pés com pétalas de flores",
    label: "Escalda pés",
  },
  {
    src: "https://images.pexels.com/photos/6629612/pexels-photo-6629612.jpeg?auto=compress&cs=tinysrgb&w=700&h=900&dpr=2",
    alt: "Massagem relaxante com óleos essenciais",
    label: "Massagem relaxante",
  },
  {
    src: "https://images.pexels.com/photos/6186740/pexels-photo-6186740.jpeg?auto=compress&cs=tinysrgb&w=700&h=700&dpr=2",
    alt: "Velas acesas e toalhas no ambiente do spa",
    label: "Ambiente acolhedor",
  },
  {
    src: "https://images.pexels.com/photos/6628810/pexels-photo-6628810.jpeg?auto=compress&cs=tinysrgb&w=700&h=900&dpr=2",
    alt: "Massagem nas pernas para melhora da circulação",
    label: "Drenagem linfática",
  },
];

export function Gallery() {
  return (
    <section className="relative overflow-hidden bg-cream-50 py-24 lg:py-28">
      <div className="mx-auto max-w-[1220px] px-5 sm:px-6">
        <SectionHeading
          eyebrow="Nosso espaço"
          title="Um refúgio de calma no"
          script="centro da cidade"
          subtitle="Ambiente higienizado, iluminação suave, aromas que acalmam e uma cadeira que parece feita para você esquecer do relógio."
        />

        <div className="mt-14 grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4">
          {shots.map((s, i) => (
            <Reveal key={s.src} delay={i * 100} variant="zoom">
              <figure
                className={`group relative overflow-hidden rounded-3xl ${
                  i === 1 || i === 3 ? "aspect-square" : "aspect-[3/4] sm:aspect-[3/3.6]"
                }`}
              >
                <img
                  src={s.src}
                  alt={s.alt}
                  className="h-full w-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-sage-950/80 via-sage-950/10 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-95" />
                <figcaption className="absolute bottom-4 left-4 flex translate-y-2 items-center gap-2 text-[11.5px] font-medium tracking-[0.16em] text-cream-50 uppercase opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <Icon name="flower" className="h-3.5 w-3.5 text-gold-300" />
                  {s.label}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
