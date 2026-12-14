import { ArrowUpRight, BedDouble, ChefHat, Crown, Martini, Sparkles } from "lucide-react";
import { useSite } from "@/store/SiteContext";
import { openBooking } from "@/utils/book";
import { KandyanDivider } from "@/components/icons";
import { Eyebrow, Reveal } from "@/components/ui";
import { cn } from "@/utils/cn";

const wingIcons: Record<string, typeof Crown> = {
  hall: Crown,
  restaurant: ChefHat,
  pub: Martini,
  rooms: BedDouble,
};

export default function Wings() {
  const { content } = useSite();
  const a = content.about;

  return (
    <section id="about" className="relative scroll-mt-24 bg-cream text-slateink">
      {/* top edge ornament */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-500/50 to-transparent" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 15% 10%, #0F241D 0%, transparent 45%), radial-gradient(circle at 90% 80%, #D4AF37 0%, transparent 40%)",
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1280px] px-4 py-20 sm:px-6 lg:py-28">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          {/* sticky intro column */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <Eyebrow className="text-gold-600">{a.eyebrow}</Eyebrow>
              </Reveal>
              <Reveal delay={70}>
                <h2 className="mt-5 font-display text-[2.1rem] leading-[1.06] font-bold text-balance text-ink-800 sm:text-5xl">
                  {a.title}
                </h2>
              </Reveal>
              <Reveal delay={130}>
                <KandyanDivider className="mt-6 h-5 w-56 text-gold-500" />
              </Reveal>
              <Reveal delay={170}>
                <p className="mt-6 text-[17px] leading-relaxed font-medium text-ink-700 text-balance-pretty">{a.lead}</p>
              </Reveal>
              <Reveal delay={220}>
                <p className="mt-4 text-[15px] leading-relaxed text-slateink/70 text-balance-pretty">{a.body}</p>
              </Reveal>

              <Reveal delay={280}>
                <div className="mt-8 flex items-center gap-4 rounded-xl border border-ink-800/12 bg-white/70 p-4 shadow-[0_18px_40px_-30px_rgba(15,36,29,0.7)]">
                  <span className="relative grid h-12 w-12 shrink-0 place-items-center">
                    <span className="absolute inset-0 rotate-45 rounded-lg border border-gold-500/50 bg-ink-800" />
                    <span className="relative font-brand text-base font-bold text-gold-400">{content.brand.mark}</span>
                  </span>
                  <div>
                    <p className="font-brand text-[11px] tracking-[0.2em] text-gold-600 uppercase">{a.badge}</p>
                    <p className="mt-1 text-sm font-semibold text-ink-800">{a.badgeSub}</p>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={330}>
                <div className="mt-8 grid grid-cols-3 divide-x divide-ink-800/10 rounded-xl border border-ink-800/10 bg-ink-800 text-cream">
                  {[
                    { k: "4", v: "Wings on site" },
                    { k: "600", v: "Max hall guests" },
                    { k: "24h", v: "Reception" },
                  ].map((s) => (
                    <div key={s.v} className="px-3 py-4 text-center">
                      <p className="font-display text-2xl font-bold text-gold-400">{s.k}</p>
                      <p className="mt-1 text-[10.5px] tracking-[0.14em] text-cream/60 uppercase">{s.v}</p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>

          {/* wing cards */}
          <div className="flex flex-col gap-6 lg:col-span-7">
            {content.wings.map((w, i) => {
              const Icon = wingIcons[w.id] ?? Sparkles;
              return (
                <Reveal key={w.id} delay={i * 60}>
                  <article
                    id={w.id === "hall" ? undefined : w.id}
                    className={cn(
                      "group relative grid scroll-mt-28 overflow-hidden rounded-2xl border border-ink-800/10 bg-white transition-all duration-500",
                      "hover:-translate-y-1 hover:border-gold-500/45 hover:shadow-[0_34px_70px_-40px_rgba(15,36,29,0.85)] sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]"
                    )}
                  >
                    <div className="relative h-52 overflow-hidden sm:h-full">
                      <img
                        src={w.image}
                        alt={w.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink-950/70 via-transparent to-transparent sm:bg-gradient-to-r sm:from-transparent sm:to-white/10" />
                      <span className="absolute top-3 left-3 font-brand text-[11px] tracking-[0.24em] text-gold-300/95">
                        {w.index}
                      </span>
                      <span className="absolute bottom-3 left-3 grid h-10 w-10 place-items-center rounded-full border border-gold-400/50 bg-ink-950/70 text-gold-400 backdrop-blur-sm">
                        <Icon className="h-5 w-5" />
                      </span>
                    </div>

                    <div className="relative p-5 sm:p-6">
                      <p className="font-brand text-[10px] tracking-[0.24em] text-gold-600 uppercase">{w.kicker}</p>
                      <h3 className="mt-2 font-display text-[1.55rem] leading-tight font-bold text-ink-800">{w.title}</h3>
                      <p className="mt-2.5 text-[14.5px] leading-relaxed text-slateink/72">{w.desc}</p>

                      <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                        {w.features.map((f) => (
                          <li key={f} className="flex items-start gap-2 text-[13px] leading-snug text-slateink/85">
                            <span className="mt-[3px] grid h-4 w-4 shrink-0 place-items-center rounded-full bg-gold-500/18">
                              <span className="h-1.5 w-1.5 rotate-45 bg-gold-600" />
                            </span>
                            {f}
                          </li>
                        ))}
                      </ul>

                      <button
                        type="button"
                        onClick={() =>
                          openBooking(
                            w.id === "restaurant" || w.id === "pub"
                              ? "Dining"
                              : w.id === "rooms"
                                ? "Room Booking"
                                : "Wedding"
                          )
                        }
                        className="mt-5 inline-flex items-center gap-1.5 text-[12.5px] font-bold tracking-[0.12em] text-ink-700 uppercase transition-colors hover:text-gold-600"
                      >
                        Enquire about this
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </button>

                      <span className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 w-0 bg-gradient-to-r from-gold-500 to-gold-300 transition-all duration-500 group-hover:w-full" />
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
