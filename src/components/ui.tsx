import { useEffect, useRef, useState, type ElementType, type ReactNode } from "react";
import { Icon, type IconName } from "./icons";
import { cn } from "../utils/cn";

/* ---------------------------------------------------------
   Revelação suave ao rolar (IntersectionObserver)
--------------------------------------------------------- */
type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  variant?: "up" | "left" | "right" | "zoom";
  as?: ElementType;
};

export function Reveal({
  children,
  className,
  delay = 0,
  variant = "up",
  as: Tag = "div",
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setVisible(true);
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const variantClass =
    variant === "left"
      ? "reveal-left"
      : variant === "right"
        ? "reveal-right"
        : variant === "zoom"
          ? "reveal-zoom"
          : "";

  return (
    <Tag
      ref={ref as never}
      className={cn("reveal", variantClass, visible && "is-in", className)}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}

/* ---------------------------------------------------------
   Logo — monograma TH em selo circular
--------------------------------------------------------- */
export function Logo({ size = 46, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
      aria-label="SPA Thielly Moura"
    >
      <defs>
        <linearGradient id="logoRing" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#dfc79e" />
          <stop offset="50%" stopColor="#c1a06c" />
          <stop offset="100%" stopColor="#8d6f42" />
        </linearGradient>
      </defs>
      <circle cx="50" cy="50" r="49" fill="url(#logoRing)" />
      <circle cx="50" cy="50" r="44" fill="#7d8f6b" />
      <circle cx="50" cy="50" r="38" fill="none" stroke="#fdfbf7" strokeWidth="0.8" opacity="0.45" />
      <text
        x="50"
        y="14.5"
        textAnchor="middle"
        fill="#fdfbf7"
        fontSize="7.6"
        letterSpacing="1.6"
        fontFamily="Jost, sans-serif"
        fontWeight="400"
      >
        THIELLY MOURA
      </text>
      <text
        x="50"
        y="63"
        textAnchor="middle"
        fill="#fdfbf7"
        fontSize="34"
        fontFamily="Cormorant Garamond, serif"
        fontWeight="500"
      >
        TH
      </text>
      <circle cx="30" cy="50" r="1.4" fill="#dfc79e" />
      <circle cx="70" cy="50" r="1.4" fill="#dfc79e" />
      <text
        x="50"
        y="80"
        textAnchor="middle"
        fill="#fdfbf7"
        fontSize="8.4"
        letterSpacing="4"
        fontFamily="Jost, sans-serif"
        fontWeight="400"
      >
        SPA
      </text>
    </svg>
  );
}

/* ---------------------------------------------------------
   Botão
--------------------------------------------------------- */
type BtnProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "outline" | "light" | "gold";
  icon?: IconName;
  className?: string;
  external?: boolean;
  newTab?: boolean;
};

export function Btn({
  href,
  children,
  variant = "primary",
  icon = "arrowRight",
  className,
  newTab,
}: BtnProps) {
  const styles = {
    primary:
      "bg-sage-700 text-cream-50 hover:bg-sage-800 shadow-[0_10px_30px_-12px_rgba(43,54,36,.75)]",
    gold: "bg-gradient-to-r from-gold-500 to-gold-600 text-cream-50 hover:from-gold-400 hover:to-gold-500 shadow-[0_10px_30px_-12px_rgba(141,111,66,.8)]",
    outline:
      "border border-sage-700/35 text-sage-800 hover:bg-sage-700 hover:text-cream-50 hover:border-sage-700",
    light:
      "border border-cream-100/40 text-cream-50 hover:bg-cream-50 hover:text-sage-800 backdrop-blur-sm",
  }[variant];

  return (
    <a
      href={href}
      target={newTab ? "_blank" : undefined}
      rel={newTab ? "noreferrer" : undefined}
      className={cn(
        "group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full px-7 py-3.5 text-[13px] font-medium tracking-[0.14em] uppercase transition-all duration-500 hover:-translate-y-0.5 active:translate-y-0",
        styles,
        className,
      )}
    >
      <span className="pointer-events-none absolute inset-0 -translate-x-[120%] skew-x-[-18deg] bg-white/20 transition-transform duration-700 group-hover:translate-x-[220%]" />
      <span className="relative">{children}</span>
      <Icon
        name={icon}
        className="relative h-4 w-4 transition-transform duration-500 group-hover:translate-x-1"
      />
    </a>
  );
}

/* ---------------------------------------------------------
   Título de seção
--------------------------------------------------------- */
export function SectionHeading({
  eyebrow,
  title,
  script,
  subtitle,
  align = "center",
  dark = false,
}: {
  eyebrow?: string;
  title: string;
  script?: string;
  subtitle?: string;
  align?: "center" | "left";
  dark?: boolean;
}) {
  return (
    <div className={cn("max-w-2xl", align === "center" ? "mx-auto text-center" : "text-left")}>
      {eyebrow && (
        <Reveal>
          <div
            className={cn(
              "mb-5 inline-flex items-center gap-3 text-[11px] font-medium tracking-[0.32em] uppercase",
              dark ? "text-gold-300" : "text-sage-600",
            )}
          >
            <span className={cn("h-px w-8", dark ? "bg-gold-300/60" : "bg-sage-500/50")} />
            {eyebrow}
            <span className={cn("h-px w-8", dark ? "bg-gold-300/60" : "bg-sage-500/50")} />
          </div>
        </Reveal>
      )}
      <Reveal delay={80}>
        <h2
          className={cn(
            "font-display text-4xl leading-[1.08] font-light sm:text-5xl lg:text-[3.4rem]",
            dark ? "text-cream-50" : "text-sage-900",
          )}
        >
          {title}{" "}
          {script && (
            <span
              className={cn(
                "font-script text-[1.15em] font-normal",
                dark ? "text-gold-300" : "text-gold-600",
              )}
            >
              {script}
            </span>
          )}
        </h2>
      </Reveal>
      {subtitle && (
        <Reveal delay={160}>
          <p
            className={cn(
              "mt-6 text-[15px] leading-relaxed font-light",
              dark ? "text-cream-200/85" : "text-clay-700/80",
            )}
          >
            {subtitle}
          </p>
        </Reveal>
      )}
    </div>
  );
}

/* ---------------------------------------------------------
   Contador animado
--------------------------------------------------------- */
export function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [n, setN] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const done = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && !done.current) {
            done.current = true;
            const dur = 1600;
            const start = performance.now();
            const tick = (now: number) => {
              const p = Math.min((now - start) / dur, 1);
              const eased = 1 - Math.pow(1 - p, 3);
              setN(Math.round(value * eased));
              if (p < 1) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
          }
        });
      },
      { threshold: 0.4 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [value]);

  return (
    <span ref={ref}>
      {n.toLocaleString("pt-BR")}
      {suffix}
    </span>
  );
}
