import { useEffect, useState } from "react";
import { Menu, MapPin, MessageCircle, Phone, X } from "lucide-react";
import { FacebookIcon } from "@/components/icons";
import { useSite } from "@/store/SiteContext";
import { waLink } from "@/data/site";
import { cn } from "@/utils/cn";

export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Weddings", href: "#weddings" },
  { label: "Restaurant", href: "#restaurant" },
  { label: "Pub", href: "#pub" },
  { label: "Rooms", href: "#rooms" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

const SECTION_IDS = ["about", "weddings", "restaurant", "pub", "rooms", "gallery", "contact"];

export function Logo({ compact = false }: { compact?: boolean }) {
  const { content } = useSite();
  return (
    <a href="#top" className="group flex items-center gap-3" aria-label={`${content.brand.name} — home`}>
      <span className="relative grid h-11 w-11 shrink-0 place-items-center">
        <span className="absolute inset-0 rotate-45 rounded-[10px] border border-gold-500/60 bg-ink-900 transition-all duration-500 group-hover:rotate-[135deg] group-hover:border-gold-400" />
        <span className="absolute inset-[3px] rotate-45 rounded-[8px] border border-gold-500/20" />
        <span className="relative font-brand text-lg font-bold text-gold-400">{content.brand.mark}</span>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-brand font-semibold tracking-[0.2em] text-cream uppercase transition-colors duration-300 group-hover:text-gold-300",
            compact ? "text-sm" : "text-base sm:text-[17px]"
          )}
        >
          {content.brand.name}
        </span>
        {!compact && (
          <span className="mt-1.5 hidden text-[9.5px] font-medium tracking-[0.26em] text-gold-500/70 uppercase sm:block">
            {content.brand.sub}
          </span>
        )}
      </span>
    </a>
  );
}

export default function Navbar({ onAdmin }: { onAdmin: () => void }) {
  const { content } = useSite();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (hit) setActive(hit.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: [0, 0.2, 0.6] }
    );
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const wa = waLink(content.contact.whatsapp, "Hello Kethumathiya, I'd like to enquire about a booking.");
  const tel = `tel:${(content.contact.phones[0] ?? "").replace(/\s/g, "")}`;

  return (
    <>
      {/* utility strip */}
      <div className="relative z-50 hidden border-b border-gold-500/15 bg-ink-950/80 text-[11px] lg:block">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-6 px-6 py-2 text-cream/60">
          <span className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 text-gold-500" />
            {content.contact.address}
          </span>
          <span className="flex items-center gap-5">
            <span className="flex items-center gap-2">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold-400 opacity-70" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-gold-500" />
              </span>
              Restaurant &amp; Pub open daily
            </span>
            {content.contact.phones.slice(0, 2).map((p) => (
              <a key={p} href={`tel:${p.replace(/\s/g, "")}`} className="transition-colors hover:text-gold-400">
                {p}
              </a>
            ))}
            <a
              href={content.contact.facebook}
              target="_blank"
              rel="noreferrer noopener"
              className="flex items-center gap-1.5 transition-colors hover:text-gold-400"
            >
              <FacebookIcon className="h-3.5 w-3.5" /> Facebook
            </a>
          </span>
        </div>
      </div>

      <header
        className={cn(
          "sticky top-0 z-50 transition-all duration-500",
          scrolled
            ? "border-b border-gold-500/20 bg-ink-950/92 shadow-[0_18px_50px_-24px_rgba(0,0,0,0.9)] backdrop-blur-xl"
            : "border-b border-transparent bg-gradient-to-b from-ink-950/85 to-transparent"
        )}
      >
        <nav className="mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Logo />

          <ul className="hidden items-center gap-1 xl:flex">
            {NAV_LINKS.map((l) => {
              const isActive = active === l.href.slice(1);
              return (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className={cn(
                      "group relative block px-3 py-2 text-[13px] font-medium tracking-wide transition-colors duration-300",
                      isActive ? "text-gold-400" : "text-cream/72 hover:text-cream"
                    )}
                  >
                    {l.label}
                    <span
                      className={cn(
                        "absolute bottom-0.5 left-3 h-px bg-gold-500 transition-all duration-400",
                        isActive ? "w-[calc(100%-24px)]" : "w-0 group-hover:w-[calc(100%-24px)]"
                      )}
                    />
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href={wa}
              target="_blank"
              rel="noreferrer noopener"
              className="btn-shine hidden items-center gap-2 rounded-full bg-gold-500 px-4 py-2.5 text-[13px] font-bold text-ink-950 transition-all duration-300 hover:bg-gold-400 hover:shadow-[0_10px_30px_-10px_rgba(212,175,55,0.8)] sm:flex"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
            <a
              href={tel}
              className="hidden items-center gap-2 rounded-full border border-gold-500/45 px-4 py-2.5 text-[13px] font-semibold text-gold-300 transition-all duration-300 hover:border-gold-400 hover:bg-gold-500/10 md:flex"
            >
              <Phone className="h-4 w-4" />
              Call
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="grid h-11 w-11 place-items-center rounded-full border border-gold-500/35 text-gold-300 transition-colors hover:border-gold-400 hover:bg-gold-500/10 xl:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </nav>
        <div className={cn("gold-hairline h-px w-full transition-opacity duration-500", scrolled ? "opacity-100" : "opacity-0")} />
      </header>

      {/* mobile drawer */}
      <div
        className={cn(
          "fixed inset-0 z-[70] xl:hidden",
          open ? "pointer-events-auto" : "pointer-events-none"
        )}
        aria-hidden={!open}
      >
        <div
          onClick={() => setOpen(false)}
          className={cn(
            "absolute inset-0 bg-ink-950/80 backdrop-blur-sm transition-opacity duration-400",
            open ? "opacity-100" : "opacity-0"
          )}
        />
        <aside
          className={cn(
            "absolute top-0 right-0 flex h-full w-[min(88vw,380px)] flex-col border-l border-gold-500/25 bg-ink-900 shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
            open ? "translate-x-0" : "translate-x-full"
          )}
        >
          <div className="flex items-center justify-between border-b border-gold-500/15 px-5 py-4">
            <Logo compact />
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="grid h-10 w-10 place-items-center rounded-full border border-gold-500/30 text-gold-300 transition-colors hover:bg-gold-500/10"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="pattern-liyavel absolute inset-x-0 top-[68px] bottom-0 opacity-40" aria-hidden="true" />

          <ul className="relative flex-1 overflow-y-auto px-5 py-6">
            {NAV_LINKS.map((l, i) => (
              <li
                key={l.href}
                style={{ transitionDelay: `${80 + i * 45}ms` }}
                className={cn(
                  "border-b border-cream/8 transition-all duration-500",
                  open ? "translate-x-0 opacity-100" : "translate-x-6 opacity-0"
                )}
              >
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline gap-3 py-3.5 font-display text-xl text-cream transition-colors hover:text-gold-400"
                >
                  <span className="font-brand text-[10px] tracking-widest text-gold-600">0{i + 1}</span>
                  {l.label}
                </a>
              </li>
            ))}

            <li
              style={{ transitionDelay: "420ms" }}
              className={cn("pt-6 transition-all duration-500", open ? "translate-x-0 opacity-100" : "translate-x-6 opacity-0")}
            >
              <p className="mb-3 font-brand text-[10px] tracking-[0.3em] text-gold-500 uppercase">Reach us</p>
              <div className="space-y-2.5 text-sm text-cream/70">
                <p className="flex gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" />
                  {content.contact.address}
                </p>
                {content.contact.phones.map((p) => (
                  <a key={p} href={`tel:${p.replace(/\s/g, "")}`} className="flex items-center gap-2.5 hover:text-gold-400">
                    <Phone className="h-4 w-4 shrink-0 text-gold-500" />
                    {p}
                  </a>
                ))}
                <a
                  href={content.contact.facebook}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="flex items-center gap-2.5 hover:text-gold-400"
                >
                  <FacebookIcon className="h-4 w-4 shrink-0 text-gold-500" />
                  facebook.com/Kethumathiya
                </a>
              </div>
            </li>
          </ul>

          <div className="relative grid grid-cols-2 gap-3 border-t border-gold-500/15 bg-ink-950/60 p-5">
            <a
              href={wa}
              target="_blank"
              rel="noreferrer noopener"
              className="flex items-center justify-center gap-2 rounded-full bg-gold-500 px-4 py-3 text-sm font-bold text-ink-950 active:scale-95"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </a>
            <a
              href={tel}
              className="flex items-center justify-center gap-2 rounded-full border border-gold-500/45 px-4 py-3 text-sm font-semibold text-gold-300 active:scale-95"
            >
              <Phone className="h-4 w-4" /> Call now
            </a>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onAdmin();
              }}
              className="col-span-2 text-center text-[11px] tracking-[0.2em] text-cream/35 uppercase transition-colors hover:text-gold-400"
            >
              Staff / Admin panel
            </button>
          </div>
        </aside>
      </div>
    </>
  );
}
