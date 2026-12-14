import { useEffect, useMemo, useRef, useState } from "react";
import {
  CalendarDays,
  Check,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Send,
  Users,
} from "lucide-react";
import { useSite } from "@/store/SiteContext";
import { waLink } from "@/data/site";
import { BOOK_EVENT } from "@/utils/book";
import { FacebookIcon } from "@/components/icons";
import { Eyebrow, Reveal } from "@/components/ui";
import { cn } from "@/utils/cn";

const guestChips = ["50", "100", "250", "400+"];

type Errors = Partial<Record<"name" | "phone" | "eventType" | "date", string>>;

export default function Booking() {
  const { content, addInquiry } = useSite();
  const b = content.booking;
  const c = content.contact;

  const [form, setForm] = useState({
    name: "",
    phone: "",
    eventType: b.eventTypes[0] ?? "Wedding",
    guests: "",
    date: "",
    message: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState<string | null>(null);
  const nameRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<{ eventType?: string }>).detail ?? {};
      if (detail.eventType) {
        const match =
          content.booking.eventTypes.find(
            (t) => t.toLowerCase() === detail.eventType!.toLowerCase()
          ) ?? detail.eventType;
        setForm((f) => ({ ...f, eventType: match }));
      }
      setSent(null);
      window.setTimeout(() => nameRef.current?.focus({ preventScroll: true }), 700);
    };
    window.addEventListener(BOOK_EVENT, handler);
    return () => window.removeEventListener(BOOK_EVENT, handler);
  }, [content.booking.eventTypes]);

  const mapEmbed = useMemo(
    () => `https://www.google.com/maps?q=${encodeURIComponent(c.address)}&output=embed`,
    [c.address]
  );

  const buildMessage = () =>
    [
      `*New enquiry — Kethumathiya*`,
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Event: ${form.eventType}`,
      form.guests ? `Guests: ${form.guests}` : "",
      form.date ? `Preferred date: ${form.date}` : "",
      form.message ? `Notes: ${form.message}` : "",
    ]
      .filter(Boolean)
      .join("\n");

  const validate = () => {
    const e: Errors = {};
    if (form.name.trim().length < 2) e.name = "Please tell us your name";
    const digits = form.phone.replace(/\D/g, "");
    if (digits.length < 9) e.phone = "Enter a reachable phone number";
    if (!form.eventType) e.eventType = "Choose an event type";
    if (!form.date) e.date = "Pick a preferred date (or approximate one)";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) {
      setSent(null);
      return;
    }
    const msg = buildMessage();
    addInquiry({ ...form });
    setSent(waLink(c.whatsapp, msg));
    window.open(waLink(c.whatsapp, msg), "_blank", "noopener,noreferrer");
  };

  const field =
    "w-full rounded-xl border bg-white px-4 py-3.5 text-[15px] text-ink-800 placeholder:text-slateink/35 transition-all duration-300 focus:outline-none focus:ring-4";

  return (
    <section id="contact" className="relative scroll-mt-24 overflow-hidden bg-cream py-20 text-slateink lg:py-28">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-500/50 to-transparent" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 80% 12%, #D4AF37 0%, transparent 42%), radial-gradient(circle at 8% 88%, #0F241D 0%, transparent 45%)",
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          {/* form */}
          <div className="lg:col-span-7">
            <Reveal>
              <Eyebrow className="text-gold-600">{b.eyebrow}</Eyebrow>
            </Reveal>
            <Reveal delay={70}>
              <h2 className="mt-5 font-display text-[2.1rem] leading-[1.06] font-bold text-balance text-ink-800 sm:text-5xl">
                {b.title}
              </h2>
            </Reveal>
            <Reveal delay={130}>
              <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-slateink/70">{b.lead}</p>
            </Reveal>

            <Reveal delay={190}>
              <form
                onSubmit={submit}
                noValidate
                className="mt-8 overflow-hidden rounded-2xl border border-ink-800/12 bg-white shadow-[0_40px_90px_-60px_rgba(15,36,29,0.8)]"
              >
                <div className="h-1 w-full bg-gradient-to-r from-gold-600 via-gold-400 to-gold-600" />
                <div className="grid gap-5 p-5 sm:grid-cols-2 sm:p-7">
                  <div className="sm:col-span-2">
                    <label htmlFor="bk-name" className="mb-2 block text-[12px] font-bold tracking-[0.14em] text-ink-700 uppercase">
                      Full name <span className="text-gold-600">*</span>
                    </label>
                    <input
                      id="bk-name"
                      ref={nameRef}
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="e.g. Chaminda Silva"
                      className={cn(
                        field,
                        errors.name
                          ? "border-red-400 focus:border-red-500 focus:ring-red-100"
                          : "border-ink-800/15 focus:border-gold-500 focus:ring-gold-500/15"
                      )}
                    />
                    {errors.name && <p className="mt-1.5 text-[12px] font-medium text-red-500">{errors.name}</p>}
                  </div>

                  <div>
                    <label htmlFor="bk-phone" className="mb-2 block text-[12px] font-bold tracking-[0.14em] text-ink-700 uppercase">
                      Phone number <span className="text-gold-600">*</span>
                    </label>
                    <input
                      id="bk-phone"
                      type="tel"
                      inputMode="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+94 7X XXX XXXX"
                      className={cn(
                        field,
                        errors.phone
                          ? "border-red-400 focus:border-red-500 focus:ring-red-100"
                          : "border-ink-800/15 focus:border-gold-500 focus:ring-gold-500/15"
                      )}
                    />
                    {errors.phone && <p className="mt-1.5 text-[12px] font-medium text-red-500">{errors.phone}</p>}
                  </div>

                  <div>
                    <label htmlFor="bk-date" className="mb-2 block text-[12px] font-bold tracking-[0.14em] text-ink-700 uppercase">
                      Preferred date <span className="text-gold-600">*</span>
                    </label>
                    <div className="relative">
                      <input
                        id="bk-date"
                        type="date"
                        value={form.date}
                        onChange={(e) => setForm({ ...form, date: e.target.value })}
                        className={cn(
                          field,
                          "pr-11",
                          errors.date
                            ? "border-red-400 focus:border-red-500 focus:ring-red-100"
                            : "border-ink-800/15 focus:border-gold-500 focus:ring-gold-500/15"
                        )}
                      />
                      <CalendarDays className="pointer-events-none absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2 text-gold-600" />
                    </div>
                    {errors.date && <p className="mt-1.5 text-[12px] font-medium text-red-500">{errors.date}</p>}
                  </div>

                  <div className="sm:col-span-2">
                    <span className="mb-2 block text-[12px] font-bold tracking-[0.14em] text-ink-700 uppercase">
                      Event type <span className="text-gold-600">*</span>
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {b.eventTypes.map((t) => {
                        const on = form.eventType === t;
                        return (
                          <button
                            key={t}
                            type="button"
                            onClick={() => setForm({ ...form, eventType: t })}
                            className={cn(
                              "rounded-full border px-4 py-2.5 text-[13px] font-semibold transition-all duration-300 active:scale-95",
                              on
                                ? "border-ink-800 bg-ink-800 text-gold-300 shadow-[0_14px_30px_-18px_rgba(15,36,29,1)]"
                                : "border-ink-800/15 bg-white text-slateink/70 hover:border-gold-500/70 hover:text-ink-800"
                            )}
                          >
                            {on && <Check className="mr-1.5 inline h-3.5 w-3.5" />}
                            {t}
                          </button>
                        );
                      })}
                    </div>
                    {errors.eventType && <p className="mt-1.5 text-[12px] font-medium text-red-500">{errors.eventType}</p>}
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="bk-guests" className="mb-2 block text-[12px] font-bold tracking-[0.14em] text-ink-700 uppercase">
                      Expected guest count
                    </label>
                    <div className="flex flex-wrap items-center gap-2">
                      <div className="relative">
                        <Users className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-gold-600" />
                        <input
                          id="bk-guests"
                          type="number"
                          min={1}
                          inputMode="numeric"
                          value={form.guests}
                          onChange={(e) => setForm({ ...form, guests: e.target.value })}
                          placeholder="350"
                          className={cn(field, "w-36 border-ink-800/15 pr-4 pl-11 focus:border-gold-500 focus:ring-gold-500/15")}
                        />
                      </div>
                      {guestChips.map((g) => (
                        <button
                          key={g}
                          type="button"
                          onClick={() => setForm({ ...form, guests: g })}
                          className={cn(
                            "rounded-full border px-3.5 py-2 text-[12.5px] font-semibold transition-all duration-300 active:scale-95",
                            form.guests === g
                              ? "border-gold-500 bg-gold-500/15 text-ink-800"
                              : "border-ink-800/15 text-slateink/60 hover:border-gold-500/60 hover:text-ink-800"
                          )}
                        >
                          {g}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="bk-msg" className="mb-2 block text-[12px] font-bold tracking-[0.14em] text-ink-700 uppercase">
                      Anything else? <span className="font-medium text-slateink/40 normal-case">(optional)</span>
                    </label>
                    <textarea
                      id="bk-msg"
                      rows={3}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Poruwa ceremony at 7am, need a bridal room, vegetarian options for 40 guests…"
                      className={cn(field, "resize-none border-ink-800/15 focus:border-gold-500 focus:ring-gold-500/15")}
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <button
                      type="submit"
                      className="btn-shine group flex w-full items-center justify-center gap-2.5 rounded-xl bg-ink-800 px-6 py-4 text-[14px] font-bold tracking-[0.12em] text-gold-300 uppercase transition-all duration-300 hover:bg-ink-700 hover:shadow-[0_22px_50px_-24px_rgba(15,36,29,1)] active:scale-[0.99]"
                    >
                      <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      Send inquiry on WhatsApp
                    </button>

                    {sent && (
                      <div className="mt-4 flex items-start gap-3 rounded-xl border border-green-600/25 bg-green-50 p-4 animate-fade-up">
                        <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-green-600 text-white">
                          <Check className="h-4 w-4" />
                        </span>
                        <div className="text-[13.5px] leading-relaxed text-green-900">
                          <p>{b.success}</p>
                          <a
                            href={sent}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="mt-2 inline-flex items-center gap-1.5 font-bold text-green-700 underline underline-offset-4 hover:text-green-900"
                          >
                            <MessageCircle className="h-4 w-4" /> Open WhatsApp again
                          </a>
                        </div>
                      </div>
                    )}

                    <p className="mt-3 text-center text-[11.5px] text-slateink/45">
                      We never share your number. Inquiries are stored on this device only.
                    </p>
                  </div>
                </div>
              </form>
            </Reveal>
          </div>

          {/* live contact card */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal delay={120}>
                <div className="texture-noise overflow-hidden rounded-2xl border border-gold-500/25 bg-ink-900 shadow-[0_44px_90px_-50px_rgba(6,17,12,1)]">
                  <div className="relative border-b border-gold-500/18 px-6 py-5">
                    <div className="pattern-liyavel absolute inset-0 opacity-40" aria-hidden="true" />
                    <div className="relative flex items-center justify-between gap-4">
                      <div>
                        <p className="font-brand text-[10px] tracking-[0.26em] text-gold-500 uppercase">
                          {c.addressLabel}
                        </p>
                        <p className="mt-1.5 font-display text-xl font-bold text-cream">{content.brand.name}</p>
                      </div>
                      <span className="flex items-center gap-2 rounded-full border border-green-400/35 bg-green-400/10 px-3 py-1.5 text-[11px] font-semibold text-green-300">
                        <span className="relative flex h-1.5 w-1.5">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-green-400" />
                        </span>
                        Open daily
                      </span>
                    </div>
                  </div>

                  <div className="space-y-5 px-6 py-6">
                    <a
                      href={c.mapUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="group flex gap-3 text-[14px] leading-relaxed text-cream/78 transition-colors hover:text-gold-300"
                    >
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" />
                      <span>
                        {c.address}
                        <span className="mt-1 flex items-center gap-1 text-[11.5px] font-semibold tracking-[0.12em] text-gold-500/80 uppercase">
                          <Navigation className="h-3.5 w-3.5" /> Get directions
                          <ExternalLink className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
                        </span>
                      </span>
                    </a>

                    <div className="h-px w-full bg-gold-500/15" />

                    <div className="space-y-2.5">
                      {c.phones.map((p) => (
                        <a
                          key={p}
                          href={`tel:${p.replace(/\s/g, "")}`}
                          className="group flex items-center gap-3 text-[15px] font-semibold text-cream transition-colors hover:text-gold-300"
                        >
                          <span className="grid h-9 w-9 place-items-center rounded-full border border-gold-500/30 bg-ink-950/60 text-gold-500 transition-all duration-300 group-hover:border-gold-400 group-hover:bg-gold-500 group-hover:text-ink-950">
                            <Phone className="h-4 w-4" />
                          </span>
                          {p}
                        </a>
                      ))}
                      <a
                        href={`mailto:${c.email}`}
                        className="group flex items-center gap-3 text-[15px] text-cream/75 transition-colors hover:text-gold-300"
                      >
                        <span className="grid h-9 w-9 place-items-center rounded-full border border-gold-500/30 bg-ink-950/60 text-gold-500 transition-all duration-300 group-hover:border-gold-400 group-hover:bg-gold-500 group-hover:text-ink-950">
                          <Mail className="h-4 w-4" />
                        </span>
                        {c.email}
                      </a>
                    </div>

                    <div className="grid grid-cols-2 gap-3 pt-1">
                      <a
                        href={waLink(c.whatsapp, "Hello Kethumathiya, I'd like to check availability.")}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="btn-shine flex items-center justify-center gap-2 rounded-xl bg-gold-500 px-4 py-3.5 text-[13px] font-bold text-ink-950 uppercase transition-all duration-300 hover:bg-gold-400 hover:shadow-[0_16px_36px_-16px_rgba(212,175,55,0.9)] active:scale-[0.98]"
                      >
                        <MessageCircle className="h-4 w-4" /> WhatsApp
                      </a>
                      <a
                        href={c.facebook}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="flex items-center justify-center gap-2 rounded-xl border border-gold-500/40 px-4 py-3.5 text-[13px] font-bold text-gold-300 uppercase transition-all duration-300 hover:border-gold-400 hover:bg-gold-500/10 active:scale-[0.98]"
                      >
                        <FacebookIcon className="h-4 w-4" /> Facebook
                      </a>
                    </div>

                    <div className="h-px w-full bg-gold-500/15" />

                    <div>
                      <p className="mb-3 flex items-center gap-2 font-brand text-[10px] tracking-[0.26em] text-gold-500 uppercase">
                        <Clock className="h-3.5 w-3.5" /> Opening hours
                      </p>
                      <ul className="space-y-2">
                        {c.hours.map((hr) => (
                          <li key={hr.id} className="flex items-baseline justify-between gap-4 text-[13.5px]">
                            <span className="text-cream/62">{hr.label}</span>
                            <span className="flex-1 border-b border-dotted border-cream/15" />
                            <span className="font-semibold text-cream">{hr.value}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="relative h-44 border-t border-gold-500/18">
                    <iframe
                      title="Map to Kethumathiya, Bemmulla Road, Yakkala"
                      src={mapEmbed}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="h-full w-full grayscale-[0.35] contrast-[1.05] saturate-[0.85]"
                      style={{ border: 0, filter: "hue-rotate(88deg) saturate(0.55) brightness(0.86) contrast(1.05)" }}
                    />
                    <a
                      href={c.mapUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="absolute right-3 bottom-3 flex items-center gap-1.5 rounded-full bg-ink-950/85 px-3.5 py-2 text-[11.5px] font-semibold text-gold-300 backdrop-blur transition-colors hover:bg-gold-500 hover:text-ink-950"
                    >
                      <MapPin className="h-3.5 w-3.5" /> Open in Maps
                    </a>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
