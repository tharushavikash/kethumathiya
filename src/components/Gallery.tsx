import { useCallback, useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { useSite } from "@/store/SiteContext";
import type { Category } from "@/data/site";
import { SectionHead } from "@/components/ui";
import { cn } from "@/utils/cn";

const FILTERS: { key: Category | "all"; label: string }[] = [
  { key: "all", label: "All" },
  { key: "wedding", label: "Wedding Decor" },
  { key: "food", label: "Food & Beverages" },
  { key: "pub", label: "Pub Vibe" },
  { key: "suites", label: "Hotel Suites" },
];

const labelOf = (c: Category) => FILTERS.find((f) => f.key === c)?.label ?? c;

export default function Gallery() {
  const { content } = useSite();
  const items = content.galleryItems;
  const [filter, setFilter] = useState<Category | "all">("all");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const shown = useMemo(
    () => (filter === "all" ? items : items.filter((i) => i.category === filter)),
    [items, filter]
  );

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: items.length };
    items.forEach((i) => (c[i.category] = (c[i.category] ?? 0) + 1));
    return c;
  }, [items]);

  const step = useCallback(
    (dir: number) => setLightbox((cur) => (cur === null ? cur : (cur + dir + shown.length) % shown.length)),
    [shown.length]
  );

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [lightbox, step]);

  return (
    <section id="gallery" className="texture-noise relative scroll-mt-24 overflow-hidden bg-ink-950/88 py-20 lg:py-28">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(55% 40% at 12% 6%, rgba(212,175,55,0.11) 0%, transparent 60%), radial-gradient(50% 45% at 92% 92%, rgba(27,67,50,0.6) 0%, transparent 62%)",
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHead eyebrow={content.gallery.eyebrow} title={content.gallery.title} lead={content.gallery.lead} />

          <div className="-mx-4 overflow-x-auto px-4 pb-1 lg:mx-0 lg:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <div className="flex min-w-max gap-2 lg:flex-wrap lg:justify-end">
              {FILTERS.map((f) => {
                const on = filter === f.key;
                return (
                  <button
                    key={f.key}
                    type="button"
                    onClick={() => {
                      setFilter(f.key);
                      setLightbox(null);
                    }}
                    className={cn(
                      "group relative rounded-full border px-4 py-2.5 text-[12.5px] font-semibold tracking-wide whitespace-nowrap transition-all duration-300",
                      on
                        ? "border-gold-500 bg-gold-500 text-ink-950 shadow-[0_12px_30px_-14px_rgba(212,175,55,0.9)]"
                        : "border-cream/15 text-cream/60 hover:border-gold-500/60 hover:text-gold-300"
                    )}
                  >
                    {f.label}
                    <span className={cn("ml-2 text-[10.5px]", on ? "text-ink-950/60" : "text-cream/35")}>
                      {counts[f.key] ?? 0}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div
          key={filter}
          className="mt-10 grid auto-rows-[150px] grid-cols-2 gap-3 sm:auto-rows-[190px] sm:gap-4 md:grid-cols-4 lg:auto-rows-[210px]"
        >
          {shown.map((item, i) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightbox(i)}
              style={{ animationDelay: `${Math.min(i * 45, 480)}ms` }}
              className={cn(
                "group relative animate-fade-up overflow-hidden rounded-xl border border-cream/10 bg-ink-900 text-left transition-all duration-500",
                "hover:border-gold-500/60 hover:shadow-[0_28px_60px_-30px_rgba(212,175,55,0.55)] focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500",
                item.span && filter === "all" && "col-span-2 row-span-2"
              )}
            >
              <img
                src={item.url}
                alt={item.caption}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[1.3s] ease-out group-hover:scale-112"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/12 to-transparent opacity-85 transition-opacity duration-500 group-hover:opacity-100" />
              <span className="absolute top-3 left-3 translate-y-2 rounded-full border border-gold-400/40 bg-ink-950/70 px-2.5 py-1 font-brand text-[8.5px] tracking-[0.2em] text-gold-300 uppercase opacity-0 backdrop-blur-sm transition-all duration-400 group-hover:translate-y-0 group-hover:opacity-100">
                {labelOf(item.category)}
              </span>
              <span className="absolute top-3 right-3 grid h-8 w-8 scale-75 place-items-center rounded-full bg-gold-500 text-ink-950 opacity-0 transition-all duration-400 group-hover:scale-100 group-hover:opacity-100">
                <Expand className="h-4 w-4" />
              </span>
              <span className="absolute inset-x-0 bottom-0 block translate-y-2 p-3.5 transition-transform duration-500 group-hover:translate-y-0 sm:p-4">
                <span className="block font-display text-[15px] leading-snug font-semibold text-cream sm:text-base">
                  {item.caption}
                </span>
              </span>
            </button>
          ))}
        </div>

        {shown.length === 0 && (
          <p className="mt-12 text-center text-sm text-cream/50">
            No photos in this category yet — add some from the Admin Panel.
          </p>
        )}
      </div>

      {/* lightbox */}
      {lightbox !== null && shown[lightbox] && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-ink-950/96 p-4 backdrop-blur-md animate-fade-up"
          role="dialog"
          aria-modal="true"
          aria-label={shown[lightbox].caption}
          onClick={() => setLightbox(null)}
        >
          <div className="relative w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <img
              src={shown[lightbox].url}
              alt={shown[lightbox].caption}
              className="max-h-[74vh] w-full rounded-xl border border-gold-500/30 object-contain bg-ink-900"
            />
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-brand text-[10px] tracking-[0.24em] text-gold-500 uppercase">
                  {labelOf(shown[lightbox].category)}
                </p>
                <p className="mt-1 font-display text-lg text-cream">{shown[lightbox].caption}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="mr-2 text-[12px] text-cream/45">
                  {lightbox + 1} / {shown.length}
                </span>
                <button
                  type="button"
                  onClick={() => step(-1)}
                  className="grid h-10 w-10 place-items-center rounded-full border border-gold-500/40 text-gold-300 transition-colors hover:bg-gold-500 hover:text-ink-950"
                  aria-label="Previous photo"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  className="grid h-10 w-10 place-items-center rounded-full border border-gold-500/40 text-gold-300 transition-colors hover:bg-gold-500 hover:text-ink-950"
                  aria-label="Next photo"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setLightbox(null)}
                  className="grid h-10 w-10 place-items-center rounded-full bg-cream/10 text-cream transition-colors hover:bg-cream hover:text-ink-950"
                  aria-label="Close"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
