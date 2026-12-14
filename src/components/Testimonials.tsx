import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, ExternalLink, Quote, Star } from "lucide-react";
import { useSite } from "@/store/SiteContext";
import { defaultContent } from "@/data/site";
import { Eyebrow, Reveal } from "@/components/ui";
import { cn } from "@/utils/cn";

export default function Testimonials() {
  const { content } = useSite();
  const items = content.testimonials.items;
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || items.length < 2) return;
    const t = setInterval(() => setI((p) => (p + 1) % items.length), 7000);
    return () => clearInterval(t);
  }, [paused, items.length]);

  useEffect(() => {
    if (i > items.length - 1) setI(0);
  }, [i, items.length]);

  if (!items.length) return null;
  const t = items[Math.min(i, items.length - 1)];

  return (
    <section
      className="relative overflow-hidden bg-ink-800/80 py-18 lg:py-24"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="pattern-liyavel pointer-events-none absolute inset-0 opacity-25" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(60% 60% at 50% 0%, rgba(212,175,55,0.12) 0%, transparent 62%)" }}
        aria-hidden="true"
      />
      <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-500/45 to-transparent" />

      <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-4">
            <Reveal>
              <Eyebrow>{content.testimonials.eyebrow}</Eyebrow>
            </Reveal>
            <Reveal delay={70}>
              <h2 className="mt-5 font-display text-3xl leading-[1.1] font-bold text-balance text-cream sm:text-[2.6rem]">
                {content.testimonials.title}
              </h2>
            </Reveal>
            <Reveal delay={140}>
              <div className="mt-6 flex items-center gap-3">
                <div className="flex gap-1 text-gold-500">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <span className="text-[12.5px] font-medium text-cream/70">
                  {content.testimonials.rating ?? defaultContent.testimonials.rating}
                </span>
              </div>
            </Reveal>

            <Reveal delay={200}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setI((p) => (p - 1 + items.length) % items.length)}
                  className="grid h-11 w-11 place-items-center rounded-full border border-gold-500/40 text-gold-300 transition-all duration-300 hover:bg-gold-500 hover:text-ink-950 active:scale-95"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setI((p) => (p + 1) % items.length)}
                  className="grid h-11 w-11 place-items-center rounded-full border border-gold-500/40 text-gold-300 transition-all duration-300 hover:bg-gold-500 hover:text-ink-950 active:scale-95"
                  aria-label="Next testimonial"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
                <div className="ml-2 flex gap-2">
                  {items.map((it, idx) => (
                    <button
                      key={it.id}
                      type="button"
                      onClick={() => setI(idx)}
                      aria-label={`Go to testimonial ${idx + 1}`}
                      className={cn(
                        "h-1.5 rounded-full transition-all duration-500",
                        idx === i ? "w-8 bg-gold-500" : "w-3 bg-cream/25 hover:bg-cream/50"
                      )}
                    />
                  ))}
                </div>
              </div>
              <div className="mt-6">
                <a
                  href={content.testimonials.reviewUrl ?? defaultContent.testimonials.reviewUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2 rounded-full border border-gold-500/45 bg-gold-500/12 px-5 py-2.5 text-[12px] font-bold tracking-wide text-gold-300 uppercase transition-all duration-300 hover:bg-gold-500 hover:text-ink-950"
                >
                  <Star className="h-3.5 w-3.5 fill-current" />
                  Write a Google Review
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <Reveal>
              <figure
                key={t.id}
                className="relative animate-fade-up overflow-hidden rounded-2xl border border-gold-500/25 bg-gradient-to-br from-ink-900 to-ink-950 p-7 shadow-[0_40px_90px_-50px_rgba(0,0,0,1)] sm:p-10"
              >
                <Quote className="absolute -top-4 -right-2 h-32 w-32 text-gold-500/10" aria-hidden="true" />
                <span className="font-display text-6xl leading-none text-gold-500/60">&ldquo;</span>
                <blockquote className="relative mt-2 font-display text-[1.25rem] leading-[1.55] font-medium text-cream/92 text-balance-pretty italic sm:text-[1.6rem]">
                  {t.quote}
                </blockquote>
                <figcaption className="relative mt-7 flex flex-wrap items-center gap-4 border-t border-gold-500/18 pt-6">
                  <span className="relative grid h-12 w-12 shrink-0 place-items-center">
                    <span className="absolute inset-0 rotate-45 rounded-lg border border-gold-500/45 bg-gold-500/10" />
                    <span className="relative font-brand text-sm font-bold text-gold-400">
                      {t.name
                        .split(" ")
                        .slice(0, 2)
                        .map((w) => w[0])
                        .join("")}
                    </span>
                  </span>
                  <span>
                    <span className="block font-display text-lg font-semibold text-cream">{t.name}</span>
                    <span className="mt-0.5 block font-brand text-[10px] tracking-[0.22em] text-gold-500 uppercase">
                      {t.event}
                    </span>
                  </span>
                  <span
                    className="ml-auto hidden h-1 w-24 overflow-hidden rounded-full bg-cream/10 sm:block"
                    aria-hidden="true"
                  >
                    <span
                      key={`${t.id}-${paused}`}
                      className="block h-full rounded-full bg-gold-500"
                      style={{ animation: paused ? "none" : "progress 7s linear forwards" }}
                    />
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
