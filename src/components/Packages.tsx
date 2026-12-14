import { useState } from "react";
import { BadgeCheck, ChefHat, Crown, MessageCircle, Sparkles, Users } from "lucide-react";
import { useSite } from "@/store/SiteContext";
import { waLink } from "@/data/site";
import { openBooking } from "@/utils/book";
import { SectionHead } from "@/components/ui";
import { cn } from "@/utils/cn";

const included = [
  "Free venue consultation",
  "Banquet seating plan",
  "Serving & kitchen staff",
  "Power backup",
  "Ample free parking",
  "Bemmulla Road access",
];

export default function Packages() {
  const { content } = useSite();
  const pkgs = content.pkgs;
  const [active, setActive] = useState(1);
  const pkg = pkgs[Math.min(active, pkgs.length - 1)] ?? pkgs[0];

  const wa = waLink(
    content.contact.whatsapp,
    `Hello Kethumathiya, I'd like the ${pkg?.name} wedding package. Please share available dates and a written estimate.`
  );

  return (
    <section id="weddings" className="texture-noise relative scroll-mt-24 overflow-hidden bg-ink-950/72 py-20 lg:py-28">
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          background:
            "radial-gradient(70% 50% at 88% 0%, rgba(212,175,55,0.14) 0%, transparent 60%), radial-gradient(60% 50% at 0% 100%, rgba(36,92,69,0.55) 0%, transparent 65%)",
        }}
        aria-hidden="true"
      />
      <div className="pattern-liyavel pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHead
            eyebrow={content.packages.eyebrow}
            title={(() => {
              const parts = content.packages.title.split(".");
              return (
                <>
                  {parts[0]}
                  <span className="text-gold-500">.</span>
                  {parts.length > 1 ? (
                    <span className="text-cream/85">{parts.slice(1).join(".")}</span>
                  ) : null}
                </>
              );
            })()}
            lead={content.packages.lead}
          />
          <div className="shrink-0 rounded-xl border border-gold-500/25 bg-ink-900/60 px-5 py-4 lg:max-w-xs">
            <p className="flex items-start gap-2 text-[12.5px] leading-relaxed text-cream/60">
              <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" />
              {content.packages.note}
            </p>
          </div>
        </div>

        {/* tabs */}
        <div className="mt-12 -mx-4 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div
            role="tablist"
            aria-label="Wedding packages"
            className="flex min-w-max gap-3 rounded-2xl border border-gold-500/20 bg-ink-900/50 p-2 backdrop-blur-sm sm:min-w-0 sm:grid sm:grid-cols-3"
          >
            {pkgs.map((p, i) => {
              const on = i === active;
              return (
                <button
                  key={p.id}
                  role="tab"
                  aria-selected={on}
                  type="button"
                  onClick={() => setActive(i)}
                  className={cn(
                    "group relative flex-1 overflow-hidden rounded-xl px-5 py-4 text-left transition-all duration-400",
                    on
                      ? "bg-gradient-to-br from-gold-500 to-gold-600 text-ink-950 shadow-[0_18px_40px_-20px_rgba(212,175,55,0.9)]"
                      : "text-cream/70 hover:bg-ink-800/70 hover:text-cream"
                  )}
                >
                  <span className="flex items-center gap-2">
                    {p.ribbon && (
                      <span
                        className={cn(
                          "rounded-full px-2 py-0.5 font-brand text-[8.5px] tracking-[0.18em] uppercase",
                          on ? "bg-ink-950/85 text-gold-300" : "bg-gold-500/18 text-gold-400"
                        )}
                      >
                        {p.ribbon}
                      </span>
                    )}
                  </span>
                  <span className="mt-1 block font-display text-xl font-bold sm:text-[1.6rem]">{p.name}</span>
                  <span
                    className={cn(
                      "mt-0.5 block text-[11.5px] font-semibold tracking-[0.08em] uppercase",
                      on ? "text-ink-950/70" : "text-gold-500/85"
                    )}
                  >
                    {p.perHead} per head
                  </span>
                  <span
                    className={cn(
                      "absolute inset-x-0 bottom-0 h-0.5 origin-left bg-gold-300 transition-transform duration-400",
                      on ? "scale-x-100" : "scale-x-0"
                    )}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* panel */}
        {pkg && (
          <div
            key={pkg.id}
            role="tabpanel"
            className="mt-6 grid animate-fade-up gap-6 lg:grid-cols-12"
          >
            {/* visual */}
            <div className="relative flex flex-col lg:col-span-5">
              <div className="group relative h-72 overflow-hidden rounded-2xl border border-gold-500/30 sm:h-96 lg:min-h-[420px] lg:flex-1">
                <img
                  src={pkg.image}
                  alt={`${pkg.name} wedding package at Kethumathiya`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1.6s] ease-out group-hover:scale-108"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <span className="inline-flex items-center gap-2 rounded-full border border-gold-400/45 bg-ink-950/70 px-3 py-1 font-brand text-[10px] tracking-[0.2em] text-gold-300 uppercase backdrop-blur-sm">
                    <Crown className="h-3.5 w-3.5" /> {pkg.name} Package
                  </span>
                  <p className="mt-3 font-display text-2xl leading-snug font-semibold text-cream text-balance">
                    {pkg.tagline}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-cream/75">
                    <span className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-gold-500" /> {pkg.capacity}
                    </span>
                    <span className="flex items-center gap-2">
                      <BadgeCheck className="h-4 w-4 text-gold-500" /> {pkg.amenities.length} inclusions
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 lg:mt-6">
                <button
                  type="button"
                  onClick={() => openBooking("Wedding")}
                  className="btn-shine flex items-center justify-center gap-2 rounded-xl bg-gold-500 px-4 py-3.5 text-[13px] font-bold tracking-wide text-ink-950 uppercase transition-all duration-300 hover:bg-gold-400 hover:shadow-[0_16px_36px_-16px_rgba(212,175,55,0.9)] active:scale-[0.98]"
                >
                  Hold this date
                </button>
                <a
                  href={wa}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="flex items-center justify-center gap-2 rounded-xl border border-gold-500/40 px-4 py-3.5 text-[13px] font-bold tracking-wide text-gold-300 uppercase transition-all duration-300 hover:border-gold-400 hover:bg-gold-500/10 active:scale-[0.98]"
                >
                  <MessageCircle className="h-4 w-4" /> WhatsApp
                </a>
              </div>
            </div>

            {/* details */}
            <div className="grid gap-6 lg:col-span-7">
              <div className="rounded-2xl border border-gold-500/22 bg-ink-900/55 p-6 backdrop-blur-sm sm:p-7">
                <div className="flex items-center justify-between gap-4 border-b border-gold-500/15 pb-4">
                  <h3 className="font-display text-xl font-bold text-cream">Hall &amp; amenities included</h3>
                  <span className="font-brand text-[10px] tracking-[0.2em] text-gold-500 uppercase">
                    Tier {active + 1} of {pkgs.length}
                  </span>
                </div>
                <ul className="mt-5 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                  {pkg.amenities.map((x) => (
                    <li key={x} className="flex items-start gap-2.5 text-[14px] leading-snug text-cream/78">
                      <span className="mt-1 grid h-4 w-4 shrink-0 place-items-center rounded-full border border-gold-500/50 text-gold-400">
                        <BadgeCheck className="h-3.5 w-3.5" />
                      </span>
                      {x}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative overflow-hidden rounded-2xl border border-gold-500/22 bg-gradient-to-br from-ink-800 to-ink-900 p-6 sm:p-7">
                <div className="pattern-grid-fine pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
                <div className="relative">
                  <div className="flex items-center gap-3">
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-gold-500/15 text-gold-400">
                      <ChefHat className="h-5 w-5" />
                    </span>
                    <h3 className="font-display text-xl font-bold text-cream">Menu highlights</h3>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2.5">
                    {pkg.menu.map((m) => (
                      <span
                        key={m}
                        className="rounded-full border border-gold-500/25 bg-ink-950/50 px-3.5 py-2 text-[13px] text-cream/80 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold-400/60 hover:text-gold-200"
                      >
                        {m}
                      </span>
                    ))}
                  </div>
                  <p className="mt-5 text-[12.5px] leading-relaxed text-cream/45">
                    Menu items are fully interchangeable — vegetarian, Muslim, Chinese or Continental courses can be
                    swapped in at your consultation.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* included in every booking */}
        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3 rounded-xl border border-cream/10 bg-ink-900/40 px-5 py-4">
          <span className="font-brand text-[10px] tracking-[0.24em] text-gold-500 uppercase">Every booking includes</span>
          {included.map((x) => (
            <span key={x} className="flex items-center gap-2 text-[12.5px] text-cream/60">
              <span className="h-1 w-1 rotate-45 bg-gold-500/70" />
              {x}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
