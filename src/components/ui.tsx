import { useEffect, useRef, useState, type ElementType, type ReactNode } from "react";
import { cn } from "@/utils/cn";

/* ---------------- Scroll reveal ---------------- */

export function useInView<T extends HTMLElement>(threshold = 0.16) {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setVisible(true);
            io.unobserve(e.target);
          }
        });
      },
      { threshold, rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(node);
    return () => io.disconnect();
  }, [threshold]);

  return { ref, visible };
}

export function Reveal({
  children,
  className,
  delay = 0,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: ElementType;
}) {
  const { ref, visible } = useInView<HTMLDivElement>();
  return (
    <Tag
      ref={ref}
      className={cn("reveal", visible && "is-visible", className)}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}

/* ---------------- Section furniture ---------------- */

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2.5 font-brand text-[11px] font-semibold tracking-[0.34em] text-gold-500 uppercase sm:text-xs",
        className
      )}
    >
      <span className="h-px w-7 bg-gradient-to-r from-transparent to-gold-500/80" />
      {children}
    </span>
  );
}

export function SectionHead({
  eyebrow,
  title,
  lead,
  align = "left",
  tone = "dark",
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" && "items-center text-center",
        align === "left" && "items-start"
      )}
    >
      <Reveal>
        <Eyebrow>{eyebrow}</Eyebrow>
      </Reveal>
      <Reveal delay={70}>
        <h2
          className={cn(
            "font-display text-3xl leading-[1.08] font-bold text-balance sm:text-4xl lg:text-[3.1rem]",
            tone === "dark" ? "text-cream" : "text-ink-800"
          )}
        >
          {title}
        </h2>
      </Reveal>
      {lead && (
        <Reveal delay={140}>
          <p
            className={cn(
              "max-w-2xl text-[15px] leading-relaxed text-balance-pretty sm:text-base",
              tone === "dark" ? "text-cream/62" : "text-slateink/70"
            )}
          >
            {lead}
          </p>
        </Reveal>
      )}
    </div>
  );
}

export function GoldRule({ className }: { className?: string }) {
  return <div className={cn("gold-hairline h-px w-full", className)} />;
}

/* ---------------- Diamond ornament ---------------- */

export function Diamond({ className }: { className?: string }) {
  return (
    <span
      className={cn("inline-block h-1.5 w-1.5 rotate-45 bg-gold-500/70", className)}
      aria-hidden="true"
    />
  );
}

/* ---------------- Ambient page backdrop ---------------- */

export function Backdrop() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-ink-800" />
      <div
        className="absolute inset-0 opacity-[0.55]"
        style={{
          background:
            "radial-gradient(120% 80% at 82% -10%, rgba(212,175,55,0.16) 0%, transparent 55%), radial-gradient(90% 70% at 8% 12%, rgba(36,92,69,0.5) 0%, transparent 60%), radial-gradient(80% 60% at 50% 110%, rgba(212,175,55,0.09) 0%, transparent 60%)",
        }}
      />
      <div className="pattern-liyavel absolute inset-0 opacity-[0.5]" />
      <div className="pattern-grid-fine absolute inset-0 opacity-40 [mask-image:radial-gradient(70%_60%_at_50%_35%,black,transparent)]" />
    </div>
  );
}
