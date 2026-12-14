import { useEffect, useState } from "react";
import { ArrowUp, CalendarCheck, MessageCircle, Phone } from "lucide-react";
import { SiteProvider, useSite } from "@/store/SiteContext";
import { waLink } from "@/data/site";
import { openBooking } from "@/utils/book";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Wings from "@/components/Wings";
import Packages from "@/components/Packages";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import Booking from "@/components/Booking";
import Footer from "@/components/Footer";
import AdminPanel from "@/components/admin/AdminPanel";
import { Backdrop } from "@/components/ui";
import { cn } from "@/utils/cn";

const TICKER = [
  "Weddings",
  "Poruwa Ceremonies",
  "Engagements",
  "Birthdays",
  "Corporate Dinners",
  "Multi-Cuisine Buffet",
  "Pub Nights",
  "AC Guest Suites",
  "Free Parking",
];

function Ticker() {
  const row = [...TICKER, ...TICKER];
  return (
    <div className="group relative overflow-hidden border-y border-gold-500/25 bg-gradient-to-r from-ink-900 via-ink-800 to-ink-900 py-3.5">
      <div className="flex w-max animate-marquee items-center gap-8 group-hover:[animation-play-state:paused]">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-8">
            <span className="font-brand text-[11px] tracking-[0.3em] text-gold-400/85 uppercase sm:text-[12.5px]">
              {t}
            </span>
            <span className="h-1 w-1 rotate-45 bg-gold-500/60" />
          </span>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-ink-900 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-ink-900 to-transparent" />
    </div>
  );
}

function MobileActionBar() {
  const { content } = useSite();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.75);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const wa = waLink(content.contact.whatsapp, "Hello Kethumathiya, I'd like to make a booking.");
  const tel = `tel:${(content.contact.phones[0] ?? "").replace(/\s/g, "")}`;

  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-[60] border-t border-gold-500/25 bg-ink-950/95 px-3 pt-2.5 backdrop-blur-xl transition-transform duration-500 lg:hidden",
        show ? "translate-y-0" : "translate-y-full"
      )}
      style={{ paddingBottom: "calc(0.625rem + env(safe-area-inset-bottom))" }}
    >
      <div className="grid grid-cols-3 gap-2">
        <a
          href={tel}
          className="flex items-center justify-center gap-2 rounded-xl border border-gold-500/35 py-3 text-[12.5px] font-bold tracking-wide text-gold-300 uppercase active:scale-95"
        >
          <Phone className="h-4 w-4" /> Call
        </a>
        <a
          href={wa}
          target="_blank"
          rel="noreferrer noopener"
          className="flex items-center justify-center gap-2 rounded-xl bg-gold-500 py-3 text-[12.5px] font-bold tracking-wide text-ink-950 uppercase active:scale-95"
        >
          <MessageCircle className="h-4 w-4" /> WhatsApp
        </a>
        <button
          type="button"
          onClick={() => openBooking()}
          className="flex items-center justify-center gap-2 rounded-xl border border-cream/20 py-3 text-[12.5px] font-bold tracking-wide text-cream uppercase active:scale-95"
        >
          <CalendarCheck className="h-4 w-4" /> Book
        </button>
      </div>
    </div>
  );
}

function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 1400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      className={cn(
        "fixed right-5 bottom-24 z-[55] hidden h-11 w-11 place-items-center rounded-full border border-gold-500/40 bg-ink-900/90 text-gold-400 backdrop-blur transition-all duration-400 hover:bg-gold-500 hover:text-ink-950 lg:bottom-8 lg:grid",
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      )}
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  );
}

function Shell() {
  const { content } = useSite();
  const [admin, setAdmin] = useState(false);

  useEffect(() => {
    const apply = () => setAdmin(window.location.hash.toLowerCase() === "#admin");
    apply();
    window.addEventListener("hashchange", apply);
    return () => window.removeEventListener("hashchange", apply);
  }, []);

  const openAdmin = () => {
    window.history.replaceState(null, "", "#admin");
    setAdmin(true);
  };
  const closeAdmin = () => {
    window.history.replaceState(null, "", window.location.pathname + window.location.search);
    setAdmin(false);
  };

  return (
    <div className="relative min-h-screen">
      <Backdrop />
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[120] focus:rounded-full focus:bg-gold-500 focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-ink-950"
      >
        Skip to content
      </a>

      <Navbar onAdmin={openAdmin} />
      <main>
        <Hero />
        <Wings />
        <Ticker />
        <Packages />
        <Gallery />
        <Testimonials />
        <Booking />
      </main>
      <Footer onAdmin={openAdmin} />

      <MobileActionBar />
      <BackToTop />
      <AdminPanel open={admin} onClose={closeAdmin} />

      {/* spacer so the mobile action bar never covers footer content */}
      <div className="h-16 lg:hidden" aria-hidden="true" />
      <span className="sr-only">{content.brand.name} — {content.contact.address}</span>
    </div>
  );
}

export default function App() {
  return (
    <SiteProvider>
      <Shell />
    </SiteProvider>
  );
}
