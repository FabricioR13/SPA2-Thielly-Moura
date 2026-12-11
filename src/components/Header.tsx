import { useEffect, useState } from "react";
import { Icon } from "./icons";
import { Logo } from "./ui";
import { site, waDefault } from "../config";
import { cn } from "../utils/cn";

const nav = [
  { id: "inicio", label: "Início" },
  { id: "sobre", label: "Sobre" },
  { id: "servicos", label: "Serviços" },
  { id: "pacotes", label: "Pacotes" },
  { id: "depoimentos", label: "Depoimentos" },
  { id: "contato", label: "Contato" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("inicio");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(h > 0 ? (window.scrollY / h) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = nav
      .map((n) => document.getElementById(n.id))
      .filter((el): el is HTMLElement => !!el);
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled ? "py-2" : "py-4",
        )}
      >
        <div
          className={cn(
            "mx-auto flex max-w-[1220px] items-center justify-between gap-4 rounded-full border transition-all duration-500 sm:px-4",
            scrolled
              ? "glass border-sage-200/70 shadow-[0_18px_50px_-30px_rgba(43,54,36,.6)] px-4 py-2 sm:mx-4 lg:mx-auto"
              : "border-transparent px-4 py-3",
          )}
        >
          {/* Logo */}
          <a href="#inicio" className="group flex shrink-0 items-center gap-3">
            <span className="transition-transform duration-700 group-hover:rotate-[8deg]">
              <Logo size={scrolled ? 40 : 46} />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-[17px] font-medium tracking-wide text-sage-900 sm:text-[19px]">
                Thielly Moura
              </span>
              <span className="mt-1 text-[8.5px] font-medium tracking-[0.3em] text-gold-600 uppercase sm:text-[9.5px] sm:tracking-[0.34em]">
                Head Spa & Massagens
              </span>
            </span>
          </a>

          {/* Navegação desktop */}
          <nav className="hidden items-center gap-7 lg:flex">
            {nav.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                data-active={active === n.id}
                className={cn(
                  "link-underline text-[12px] font-medium tracking-[0.16em] uppercase transition-colors duration-300",
                  active === n.id ? "text-sage-700" : "text-clay-700/70 hover:text-sage-700",
                )}
              >
                {n.label}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <div className="flex items-center gap-2">
            <a
              href={waDefault}
              target="_blank"
              rel="noreferrer"
              className="group relative hidden items-center gap-2 overflow-hidden rounded-full bg-sage-700 px-6 py-3 text-[12px] font-medium tracking-[0.14em] text-cream-50 uppercase transition-all duration-500 hover:bg-sage-800 sm:inline-flex"
            >
              <span className="pointer-events-none absolute inset-0 -translate-x-[120%] skew-x-[-18deg] bg-white/20 transition-transform duration-700 group-hover:translate-x-[220%]" />
              <Icon name="calendar" className="relative h-4 w-4" />
              <span className="relative">Agendar</span>
            </a>

            <button
              onClick={() => setOpen(true)}
              aria-label="Abrir menu"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-sage-300/60 bg-cream-50/60 text-sage-800 transition-colors hover:bg-sage-700 hover:text-cream-50 lg:hidden"
            >
              <Icon name="menu" className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Barra de progresso */}
        <div className="mx-auto mt-1 h-[2px] max-w-[1220px] px-4">
          <div
            className="h-full rounded-full bg-gradient-to-r from-sage-600 via-gold-400 to-sage-700 transition-[width] duration-150"
            style={{ width: `${progress}%` }}
          />
        </div>
      </header>

      {/* Menu mobile */}
      <div
        className={cn(
          "fixed inset-0 z-[60] lg:hidden",
          open ? "pointer-events-auto" : "pointer-events-none",
        )}
      >
        <div
          onClick={() => setOpen(false)}
          className={cn(
            "absolute inset-0 bg-sage-950/60 backdrop-blur-sm transition-opacity duration-500",
            open ? "opacity-100" : "opacity-0",
          )}
        />
        <div
          className={cn(
            "absolute top-0 right-0 flex h-full w-[86%] max-w-sm flex-col bg-sage-900 px-8 py-8 transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)]",
            open ? "translate-x-0" : "translate-x-full",
          )}
        >
          <div className="flex items-center justify-between">
            <Logo size={44} />
            <button
              onClick={() => setOpen(false)}
              aria-label="Fechar menu"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-cream-100/25 text-cream-100 transition-colors hover:bg-cream-100/10"
            >
              <Icon name="close" className="h-5 w-5" />
            </button>
          </div>

          <nav className="mt-12 flex flex-col gap-1">
            {nav.map((n, i) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                onClick={() => setOpen(false)}
                className="group flex items-center justify-between border-b border-cream-100/10 py-4 transition-all duration-500"
                style={{
                  transitionDelay: `${open ? 120 + i * 55 : 0}ms`,
                  opacity: open ? 1 : 0,
                  transform: open ? "translateX(0)" : "translateX(28px)",
                }}
              >
                <span className="font-display text-2xl font-light text-cream-100 group-hover:text-gold-300">
                  {n.label}
                </span>
                <Icon
                  name="arrowRight"
                  className="h-4 w-4 text-gold-400 transition-transform duration-500 group-hover:translate-x-1.5"
                />
              </a>
            ))}
          </nav>

          <div className="mt-auto space-y-4 pt-10">
            <p className="text-[12px] leading-relaxed text-cream-200/70">
              {site.address.street}
              <br />
              {site.address.district}, {site.city} — {site.state}
            </p>
            <a
              href={waDefault}
              target="_blank"
              rel="noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-gold-500 px-6 py-4 text-[12px] font-medium tracking-[0.16em] text-sage-950 uppercase transition-colors hover:bg-gold-400"
            >
              <Icon name="whatsapp" className="h-4 w-4" />
              Agendar pelo WhatsApp
            </a>
            <a
              href={site.instagram}
              target="_blank"
              rel="noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-full border border-cream-100/25 px-6 py-4 text-[12px] font-medium tracking-[0.16em] text-cream-100 uppercase"
            >
              <Icon name="instagram" className="h-4 w-4" />
              {site.instagramHandle}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
