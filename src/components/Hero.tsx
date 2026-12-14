import { useEffect, useRef, useState } from "react";
import { ArrowRight, CalendarCheck, Car, Phone, Snowflake, UtensilsCrossed } from "lucide-react";
import { useSite } from "@/store/SiteContext";
import { openBooking } from "@/utils/book";
import { GoldSeal, KandyanDivider } from "@/components/icons";
import { Diamond, Reveal, useInView } from "@/components/ui";
import { cn } from "@/utils/cn";

function CountUp({ text, start }: { text: string; start: boolean }) {
  const match = text.match(/^(\d+)(.*)$/);
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!match || !start) return;
    const target = parseInt(match[1], 10);
    const dur = 1400;
    const t0 = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min((t - t0) / dur, 1);
      setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [start, text]);

  if (!match) return <>{text}</>;
  return (
    <>
      {start ? n : 0}
      {match[2]}
    </>
  );
}

const trust = [
  { icon: CalendarCheck, label: "Poruwa & stage setups" },
  { icon: UtensilsCrossed, label: "In-house multi-cuisine kitchen" },
  { icon: Car, label: "Ample free parking" },
  { icon: Snowflake, label: "AC suites on site" },
];

export default function Hero() {
  const { content } = useSite();
  const h = content.hero;
  const { ref, visible } = useInView<HTMLDivElement>(0.25);
  const [offset, setOffset] = useState(0);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      if (!wrapRef.current) return;
      const y = window.scrollY;
      if (y < window.innerHeight * 1.2) setOffset(y);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const tel = `tel:${content.contact.phones[0].replace(/\s/g, "")}`;

  return (
    <>
    <section id="top" className="relative isolate overflow-hidden">
      {/* background plate */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 overflow-hidden" style={{ transform: `translateY(${offset * 0.1}px)` }}>
          <img
            src={h.imageMain}
            alt="Grand banquet hall at Kethumathiya, Yakkala, dressed for a wedding reception"
            className="h-[112%] w-full object-cover animate-kenburns"
            fetchPriority="high"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/92 to-ink-900/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-800 via-transparent to-ink-950/85" />
        <div className="texture-noise absolute inset-0" />
      </div>

      <div ref={wrapRef} className="relative mx-auto max-w-[1280px] px-4 pt-10 pb-28 sm:px-6 lg:pt-16 lg:pb-44">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* copy */}
          <div className="lg:col-span-7 xl:col-span-6">
            <div className="animate-fade-up">
              <span className="inline-flex items-center gap-3 rounded-full border border-gold-500/35 bg-ink-950/60 px-4 py-1.5 backdrop-blur-sm">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold-400 opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-gold-500" />
                </span>
                <span className="font-brand text-[10px] tracking-[0.28em] text-gold-300 uppercase sm:text-[11px]">
                  {h.eyebrow}
                </span>
              </span>
            </div>

            <h1
              className="mt-6 font-display text-[2.6rem] leading-[0.98] font-bold text-balance text-cream animate-fade-up sm:text-6xl lg:text-[4.4rem] xl:text-[4.9rem]"
              style={{ animationDelay: "90ms" }}
            >
              {h.titleA}
              <span className="mt-1 block">
                <span className="text-gold-500">{h.titleB.split(" in ")[0]}</span>
                {h.titleB.includes(" in ") && (
                  <>
                    {" "}
                    <em className="relative font-display font-semibold italic text-cream">
                      in {h.titleB.split(" in ")[1]}
                      <svg
                        viewBox="0 0 200 12"
                        preserveAspectRatio="none"
                        className="absolute -bottom-2 left-0 h-2.5 w-full text-gold-500/70"
                        aria-hidden="true"
                      >
                        <path
                          d="M2 8C40 3 80 2 120 5s58 4 78 1"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                      </svg>
                    </em>
                  </>
                )}
              </span>
            </h1>

            <p
              className="mt-8 max-w-xl text-[15px] leading-relaxed text-cream/72 text-balance-pretty animate-fade-up sm:text-[17px]"
              style={{ animationDelay: "180ms" }}
            >
              {h.subtitle}
            </p>

            <div
              className="mt-9 flex flex-col gap-3 animate-fade-up sm:flex-row sm:items-center sm:gap-4"
              style={{ animationDelay: "260ms" }}
            >
              <button
                type="button"
                onClick={() => openBooking("Wedding")}
                className="btn-shine group inline-flex items-center justify-center gap-2.5 rounded-full bg-gold-500 px-7 py-4 text-sm font-bold tracking-wide text-ink-950 uppercase transition-all duration-300 hover:bg-gold-400 hover:shadow-[0_18px_45px_-16px_rgba(212,175,55,0.9)] active:scale-[0.98]"
              >
                {h.ctaPrimary}
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
              <a
                href={tel}
                className="group inline-flex items-center justify-center gap-2.5 rounded-full border border-cream/25 bg-ink-950/40 px-7 py-4 text-sm font-semibold tracking-wide text-cream uppercase backdrop-blur-sm transition-all duration-300 hover:border-gold-500/70 hover:bg-gold-500/10 hover:text-gold-200 active:scale-[0.98]"
              >
                <Phone className="h-4 w-4 text-gold-500 transition-transform duration-300 group-hover:-rotate-12" />
                {h.ctaSecondary}
              </a>
            </div>

            <ul
              className="mt-10 flex flex-wrap gap-x-6 gap-y-3 animate-fade-up"
              style={{ animationDelay: "340ms" }}
            >
              {trust.map((t) => (
                <li key={t.label} className="flex items-center gap-2 text-[12.5px] text-cream/55">
                  <t.icon className="h-4 w-4 text-gold-500/85" />
                  {t.label}
                </li>
              ))}
            </ul>
          </div>

          {/* floating composition */}
          <div className="relative hidden lg:col-span-5 lg:block xl:col-span-6">
            <div
              className="relative mx-auto w-full max-w-[420px] xl:max-w-[460px]"
              style={{ transform: `translateY(${offset * -0.045}px)` }}
            >
              <div className="animate-floaty">
              <div className="absolute -inset-3 rotate-2 rounded-t-[999px] rounded-b-3xl border border-gold-500/25" />
              <div className="relative overflow-hidden rounded-t-[999px] rounded-b-3xl border border-gold-500/40 shadow-[0_40px_90px_-30px_rgba(0,0,0,0.9)]">
                <img
                  src={h.imageFloat}
                  alt="Poruwa ceremony at Kethumathiya banquet hall"
                  className="h-[440px] w-full object-cover transition-transform duration-[1.4s] hover:scale-105 xl:h-[500px]"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="font-display text-lg font-semibold text-cream">{h.floatCaption}</p>
                  <p className="mt-0.5 text-xs tracking-wide text-gold-300/85">{h.floatCaptionSub}</p>
                </div>
              </div>

              <div className="absolute -top-8 -right-10 h-32 w-32 text-gold-500/80 xl:h-36 xl:w-36">
                <GoldSeal text="KETHUMATHIYA · YAKKALA · BANQUET · PUB · RESTAURANT · " className="h-full w-full" />
              </div>

              <div className="absolute -bottom-10 -left-12 flex items-center gap-3 rounded-2xl border border-gold-500/30 bg-ink-900/95 p-3 pr-5 shadow-[0_24px_60px_-24px_rgba(0,0,0,1)] backdrop-blur">
                <img
                  src={h.imageChip}
                  alt="Cocktail served at the Kethumathiya pub"
                  className="h-14 w-14 rounded-xl object-cover"
                  loading="lazy"
                />
                <div>
                  <p className="font-brand text-[10px] tracking-[0.24em] text-gold-500 uppercase">Pub &amp; Lounge</p>
                  <p className="mt-1 text-sm font-semibold text-cream">Devilled bites till late</p>
                </div>
              </div>
              </div>
            </div>
          </div>
        </div>

        {/* mobile image strip */}
        <div className="mt-10 flex gap-3 overflow-x-auto pb-2 lg:hidden [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {[h.imageFloat, h.imageChip, content.wings[1]?.image].filter(Boolean).map((src, i) => (
            <img
              key={i}
              src={src}
              alt="Kethumathiya venue"
              className="h-44 w-60 shrink-0 rounded-2xl border border-gold-500/25 object-cover"
              loading="lazy"
            />
          ))}
        </div>
      </div>

      <KandyanDivider className="absolute bottom-28 left-1/2 hidden h-6 w-72 -translate-x-1/2 text-gold-500/70 lg:block" />

      <Reveal className="sr-only">
        <span>Kethumathiya Banquet Hall, Pub and Restaurant, Yakkala</span>
      </Reveal>
    </section>

    {/* floating stats bar — overlaps the hero edge */}
    <div ref={ref} className="relative z-30 mx-auto -mt-16 max-w-[1280px] px-4 sm:px-6 lg:-mt-20">
        <div
          className={cn(
            "grid grid-cols-2 gap-y-6 rounded-2xl border border-gold-500/30 bg-ink-900/92 p-5 shadow-[0_36px_80px_-32px_rgba(0,0,0,1)] backdrop-blur-xl transition-all duration-1000 sm:p-7 lg:grid-cols-4 lg:divide-x lg:divide-gold-500/18",
            visible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          )}
        >
          {content.stats.map((s, i) => (
            <div key={s.id} className="relative px-2 text-center lg:px-6">
              <p className="font-display text-xl font-bold text-gold-400 sm:text-[1.7rem]">
                <CountUp text={s.value} start={visible} />
              </p>
              <p className="mt-1.5 font-brand text-[9.5px] tracking-[0.22em] text-cream/55 uppercase sm:text-[10.5px]">
                {s.label}
              </p>
              {i < content.stats.length - 1 && (
                <Diamond className="absolute top-1/2 -right-1.5 hidden -translate-y-1/2 lg:block" />
              )}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
