import { ArrowUp, Clock, Lock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { useSite } from "@/store/SiteContext";
import { waLink } from "@/data/site";
import { openBooking } from "@/utils/book";
import { FacebookIcon, KandyanDivider } from "@/components/icons";
import { NAV_LINKS } from "@/components/Navbar";
import { Reveal } from "@/components/ui";

export default function Footer({ onAdmin }: { onAdmin: () => void }) {
  const { content } = useSite();
  const c = content.contact;

  return (
    <footer className="texture-noise relative overflow-hidden bg-ink-950/94">
      <div className="gold-hairline absolute inset-x-0 top-0 h-px" />
      <div className="pattern-liyavel pointer-events-none absolute inset-0 opacity-25" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(60% 60% at 50% 0%, rgba(212,175,55,0.1) 0%, transparent 65%)" }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1280px] px-4 pt-16 pb-8 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* brand */}
          <div className="lg:col-span-4">
            <Reveal>
              <p className="font-brand text-2xl font-semibold tracking-[0.24em] text-cream uppercase">
                {content.brand.name}
              </p>
              <p className="mt-2 font-brand text-[10px] tracking-[0.3em] text-gold-500 uppercase">{content.brand.sub}</p>
              <KandyanDivider className="mt-5 h-5 w-52 text-gold-500/80" />
              <p className="mt-5 max-w-sm text-[13.5px] leading-relaxed text-cream/55">{content.footer.blurb}</p>

              <div className="mt-6 flex flex-wrap gap-2.5">
                <a
                  href={waLink(c.whatsapp, "Hello Kethumathiya, I'd like to make a booking.")}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="flex items-center gap-2 rounded-full border border-gold-500/40 px-4 py-2.5 text-[12px] font-bold tracking-wide text-gold-300 uppercase transition-all duration-300 hover:bg-gold-500 hover:text-ink-950"
                >
                  <MessageCircle className="h-4 w-4" /> WhatsApp
                </a>
                <a
                  href={c.facebook}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="flex items-center gap-2 rounded-full border border-cream/18 px-4 py-2.5 text-[12px] font-bold tracking-wide text-cream/70 uppercase transition-all duration-300 hover:border-gold-500/60 hover:text-gold-300"
                >
                  <FacebookIcon className="h-4 w-4" /> Facebook
                </a>
                <button
                  type="button"
                  onClick={() => openBooking()}
                  className="flex items-center gap-2 rounded-full border border-cream/18 px-4 py-2.5 text-[12px] font-bold tracking-wide text-cream/70 uppercase transition-all duration-300 hover:border-gold-500/60 hover:text-gold-300"
                >
                  <Mail className="h-4 w-4" /> Enquire
                </button>
              </div>
            </Reveal>
          </div>

          {/* explore */}
          <div className="lg:col-span-2">
            <Reveal delay={60}>
              <p className="font-brand text-[10px] tracking-[0.28em] text-gold-500 uppercase">Explore</p>
              <ul className="mt-4 space-y-2.5">
                {NAV_LINKS.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      className="group flex items-center gap-2 text-[13.5px] text-cream/60 transition-colors hover:text-gold-300"
                    >
                      <span className="h-px w-0 bg-gold-500 transition-all duration-300 group-hover:w-3" />
                      {l.label}
                    </a>
                  </li>
                ))}
                <li>
                  <button
                    type="button"
                    onClick={onAdmin}
                    className="group flex items-center gap-2 text-[13.5px] text-cream/40 transition-colors hover:text-gold-300"
                  >
                    <span className="h-px w-0 bg-gold-500 transition-all duration-300 group-hover:w-3" />
                    <Lock className="h-3 w-3" /> Admin panel
                  </button>
                </li>
              </ul>
            </Reveal>
          </div>

          {/* hours */}
          <div className="lg:col-span-3">
            <Reveal delay={110}>
              <p className="flex items-center gap-2 font-brand text-[10px] tracking-[0.28em] text-gold-500 uppercase">
                <Clock className="h-3.5 w-3.5" /> Opening hours
              </p>
              <ul className="mt-4 space-y-3">
                {c.hours.map((h) => (
                  <li key={h.id} className="border-b border-cream/8 pb-2.5">
                    <p className="text-[13px] font-semibold text-cream/85">{h.label}</p>
                    <p className="mt-0.5 text-[12.5px] text-gold-400/85">{h.value}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* contact */}
          <div className="lg:col-span-3">
            <Reveal delay={160}>
              <p className="font-brand text-[10px] tracking-[0.28em] text-gold-500 uppercase">Visit / Call</p>
              <a
                href={c.mapUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="mt-4 flex gap-3 text-[13.5px] leading-relaxed text-cream/60 transition-colors hover:text-gold-300"
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" />
                {c.address}
              </a>
              <ul className="mt-4 space-y-2.5">
                {c.phones.map((p) => (
                  <li key={p}>
                    <a
                      href={`tel:${p.replace(/\s/g, "")}`}
                      className="flex items-center gap-3 text-[13.5px] text-cream/60 transition-colors hover:text-gold-300"
                    >
                      <Phone className="h-4 w-4 shrink-0 text-gold-500" />
                      {p}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href={`mailto:${c.email}`}
                    className="flex items-center gap-3 text-[13.5px] text-cream/60 transition-colors hover:text-gold-300"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-gold-500" />
                    {c.email}
                  </a>
                </li>
              </ul>
            </Reveal>
          </div>
        </div>

        {/* giant wordmark */}
        <div className="mt-14 overflow-hidden" aria-hidden="true">
          <p
            className="text-center font-brand text-[15vw] leading-[0.8] font-bold tracking-[0.06em] whitespace-nowrap text-transparent select-none lg:text-[9.5rem]"
            style={{ WebkitTextStroke: "1px rgba(212,175,55,0.18)" }}
          >
            KETHUMATHIYA
          </p>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-cream/10 pt-6 sm:flex-row">
          <p className="text-center text-[12px] text-cream/40 sm:text-left">
            © {new Date().getFullYear()} {content.footer.copyright}
          </p>
          <div className="flex items-center gap-4">
            <p className="text-[11.5px] text-cream/30">No. 16/52/A, Bemmulla Road, Yakkala · Sri Lanka</p>
            <a
              href="#top"
              className="grid h-9 w-9 place-items-center rounded-full border border-gold-500/35 text-gold-400 transition-all duration-300 hover:bg-gold-500 hover:text-ink-950"
              aria-label="Back to top"
            >
              <ArrowUp className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
