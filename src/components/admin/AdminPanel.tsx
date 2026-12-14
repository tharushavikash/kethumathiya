import { useEffect, useMemo, useState } from "react";
import {
  Camera,
  ChefHat,
  Crown,
  Download,
  ImagePlus,
  Layers,
  LayoutDashboard,
  MapPin,
  MessageCircle,
  Plus,
  Quote,
  RotateCcw,
  Save,
  Settings,
  Sparkles,
  Trash,
  Upload,
  Users,
  X,
} from "lucide-react";
import { useSite } from "@/store/SiteContext";
import { applyImageKit, defaultContent, waLink, type Category, type GalleryItem } from "@/data/site";
import { Logo } from "@/components/Navbar";
import {
  Area,
  Card,
  DangerButton,
  Field,
  GhostButton,
  GoldButton,
  Grid,
  ImageField,
  LinesArea,
  Select,
  Toggle,
} from "@/components/admin/fields";
import { cn } from "@/utils/cn";

const TABS = [
  { key: "hero", label: "Hero & Brand", icon: LayoutDashboard },
  { key: "wings", label: "About & Wings", icon: Layers },
  { key: "packages", label: "Wedding Packages", icon: Crown },
  { key: "gallery", label: "Gallery Images", icon: Camera },
  { key: "voices", label: "Testimonials", icon: Quote },
  { key: "contact", label: "Contact & Hours", icon: MapPin },
  { key: "leads", label: "Inquiries", icon: Users },
  { key: "data", label: "ImageKit & Data", icon: Settings },
] as const;

type TabKey = (typeof TABS)[number]["key"];

const CATEGORIES: { value: Category; label: string }[] = [
  { value: "wedding", label: "Wedding Decor" },
  { value: "food", label: "Food & Beverages" },
  { value: "pub", label: "Pub Vibe" },
  { value: "suites", label: "Hotel Suites" },
];

function download(name: string, text: string, type = "application/json") {
  const blob = new Blob([text], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  URL.revokeObjectURL(url);
}

export default function AdminPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { content, patch, reset, exportJSON, importJSON, inquiries, removeInquiry, clearInquiries } = useSite();
  const [tab, setTab] = useState<TabKey>("hero");
  const [toast, setToast] = useState<string | null>(null);
  const [importText, setImportText] = useState("");
  const [bulkUrls, setBulkUrls] = useState("");
  const [bulkCat, setBulkCat] = useState<Category>("wedding");

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2400);
    return () => window.clearTimeout(t);
  }, [toast]);

  const ik = content.imagekit;
  const imgProps = { endpoint: ik.endpoint, transform: ik.transform };

  const sample = useMemo(
    () => applyImageKit(`${ik.endpoint.replace(/\/$/, "")}/banquet-hall.jpg`, ik.endpoint, ik.transform),
    [ik.endpoint, ik.transform]
  );

  if (!open) return null;

  const say = (m: string) => setToast(m);

  /* ---------- gallery helpers ---------- */
  const setGallery = (list: GalleryItem[]) => patch("galleryItems", list);
  const moveGallery = (index: number, dir: -1 | 1) => {
    const list = [...content.galleryItems];
    const to = index + dir;
    if (to < 0 || to >= list.length) return;
    [list[index], list[to]] = [list[to], list[index]];
    setGallery(list);
  };
  const addGallery = () =>
    setGallery([
      ...content.galleryItems,
      { id: `g_${Date.now()}`, url: "", caption: "New photo", category: bulkCat },
    ]);

  return (
    <div className="fixed inset-0 z-[100] flex flex-col bg-ink-950/97 backdrop-blur-xl animate-fade-up" role="dialog" aria-modal="true" aria-label="Admin panel">
      {/* header */}
      <header className="relative z-10 flex shrink-0 items-center justify-between gap-4 border-b border-gold-500/20 bg-ink-900 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-4">
          <Logo compact />
          <span className="hidden h-8 w-px bg-cream/12 sm:block" />
          <div className="hidden sm:block">
            <p className="font-brand text-[10px] tracking-[0.28em] text-gold-500 uppercase">Admin panel</p>
            <p className="mt-0.5 text-[12.5px] text-cream/55">
              Edit images &amp; content — saved on this device, no database
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="hidden items-center gap-1.5 rounded-full border border-green-400/30 bg-green-400/10 px-3 py-1.5 text-[11px] font-semibold text-green-300 md:inline-flex">
            <Save className="h-3.5 w-3.5" /> Auto-saved
          </span>
          <GhostButton onClick={onClose} className="border-gold-500/40 text-gold-300 hover:bg-gold-500 hover:text-ink-950">
            <X className="h-4 w-4" /> Close
          </GhostButton>
        </div>
      </header>

      {/* tabs */}
      <nav className="shrink-0 overflow-x-auto border-b border-cream/10 bg-ink-900/60 px-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:px-5">
        <div className="flex min-w-max gap-1 py-2">
          {TABS.map((t) => {
            const on = tab === t.key;
            const badge = t.key === "leads" ? inquiries.length : 0;
            return (
              <button
                key={t.key}
                type="button"
                onClick={() => setTab(t.key)}
                className={cn(
                  "relative flex items-center gap-2 rounded-lg px-3.5 py-2.5 text-[12.5px] font-semibold whitespace-nowrap transition-all duration-300",
                  on ? "bg-gold-500 text-ink-950" : "text-cream/60 hover:bg-cream/6 hover:text-cream"
                )}
              >
                <t.icon className="h-4 w-4" />
                {t.label}
                {badge > 0 && (
                  <span
                    className={cn(
                      "rounded-full px-1.5 py-0.5 text-[10px] font-bold",
                      on ? "bg-ink-950/25 text-ink-950" : "bg-gold-500/20 text-gold-400"
                    )}
                  >
                    {badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </nav>

      {/* body */}
      <div className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-5xl space-y-5 p-4 pb-24 sm:p-6">
          {tab === "hero" && (
            <>
              <Card title="Brand" desc="Shown in the navbar, drawer and footer." icon={<Sparkles className="h-4 w-4" />}>
                <Grid cols={3}>
                  <Field label="Brand name" value={content.brand.name} onChange={(v) => patch("brand.name", v)} />
                  <Field label="Monogram letter" value={content.brand.mark} onChange={(v) => patch("brand.mark", v)} />
                  <Field label="Sub line" value={content.brand.sub} onChange={(v) => patch("brand.sub", v)} />
                </Grid>
              </Card>

              <Card title="Hero text" desc="Headline splits into two lines — line 2 highlights the words before ' in '." icon={<Crown className="h-4 w-4" />}>
                <Grid>
                  <Field label="Eyebrow" value={content.hero.eyebrow} onChange={(v) => patch("hero.eyebrow", v)} />
                  <Field label="Headline — line 1" value={content.hero.titleA} onChange={(v) => patch("hero.titleA", v)} />
                </Grid>
                <Field
                  label="Headline — line 2"
                  value={content.hero.titleB}
                  onChange={(v) => patch("hero.titleB", v)}
                  hint="Write it as 'Come to Life in Yakkala' — the place name after ' in ' is styled in italic."
                />
                <Area label="Sub-headline" value={content.hero.subtitle} onChange={(v) => patch("hero.subtitle", v)} />
                <Grid>
                  <Field label="Primary CTA" value={content.hero.ctaPrimary} onChange={(v) => patch("hero.ctaPrimary", v)} />
                  <Field label="Secondary CTA" value={content.hero.ctaSecondary} onChange={(v) => patch("hero.ctaSecondary", v)} />
                  <Field label="Floating card caption" value={content.hero.floatCaption} onChange={(v) => patch("hero.floatCaption", v)} />
                  <Field label="Floating card sub" value={content.hero.floatCaptionSub} onChange={(v) => patch("hero.floatCaptionSub", v)} />
                </Grid>
              </Card>

              <Card title="Hero images" desc="Full-bleed background plus the two floating cards." icon={<Camera className="h-4 w-4" />}>
                <ImageField label="Background (tall, wide)" value={content.hero.imageMain} onChange={(v) => patch("hero.imageMain", v)} {...imgProps} ratio="aspect-[3/4]" />
                <ImageField label="Arch card (portrait)" value={content.hero.imageFloat} onChange={(v) => patch("hero.imageFloat", v)} {...imgProps} ratio="aspect-[3/4]" />
                <ImageField label="Small chip (square)" value={content.hero.imageChip} onChange={(v) => patch("hero.imageChip", v)} {...imgProps} ratio="aspect-square" />
              </Card>

              <Card
                title="Floating stats bar"
                desc="Four quick proof points under the hero. Numbers animate on load."
                icon={<Layers className="h-4 w-4" />}
                aside={
                  <GhostButton
                    onClick={() =>
                      patch("stats", [
                        ...content.stats,
                        { id: `s_${Date.now()}`, value: "New", label: "Stat" },
                      ])
                    }
                  >
                    <Plus className="h-3.5 w-3.5" /> Add
                  </GhostButton>
                }
              >
                <div className="space-y-3">
                  {content.stats.map((s, i) => (
                    <div key={s.id} className="flex items-end gap-3 rounded-lg border border-cream/10 bg-ink-950/40 p-3">
                      <div className="grid flex-1 gap-3 sm:grid-cols-2">
                        <Field label="Value" value={s.value} onChange={(v) => patch(`stats.${i}.value`, v)} />
                        <Field label="Label" value={s.label} onChange={(v) => patch(`stats.${i}.label`, v)} />
                      </div>
                      <DangerButton onClick={() => patch("stats", content.stats.filter((_, x) => x !== i))}>
                        <Trash className="h-4 w-4" />
                      </DangerButton>
                    </div>
                  ))}
                </div>
              </Card>
            </>
          )}

          {tab === "wings" && (
            <>
              <Card title="About intro" desc="The sticky left column of the About section." icon={<Layers className="h-4 w-4" />}>
                <Grid>
                  <Field label="Eyebrow" value={content.about.eyebrow} onChange={(v) => patch("about.eyebrow", v)} />
                  <Field label="Badge" value={content.about.badge} onChange={(v) => patch("about.badge", v)} />
                </Grid>
                <Field label="Title" value={content.about.title} onChange={(v) => patch("about.title", v)} />
                <Area label="Lead" rows={2} value={content.about.lead} onChange={(v) => patch("about.lead", v)} />
                <Area label="Body" rows={4} value={content.about.body} onChange={(v) => patch("about.body", v)} />
                <Field label="Badge sub" value={content.about.badgeSub} onChange={(v) => patch("about.badgeSub", v)} />
              </Card>

              {content.wings.map((w, i) => (
                <Card
                  key={w.id}
                  title={`${w.index} · ${w.title || "Wing"}`}
                  desc="Each wing is a card in the About section. The id also drives the navbar anchor."
                  icon={<Sparkles className="h-4 w-4" />}
                >
                  <Grid>
                    <Field label="Index" value={w.index} onChange={(v) => patch(`wings.${i}.index`, v)} />
                    <Field label="Title" value={w.title} onChange={(v) => patch(`wings.${i}.title`, v)} />
                    <Field label="Kicker" value={w.kicker} onChange={(v) => patch(`wings.${i}.kicker`, v)} />
                    <Field label="Anchor id" value={w.id} onChange={(v) => patch(`wings.${i}.id`, v)} hint="restaurant / pub / rooms link from the navbar." />
                  </Grid>
                  <Area label="Description" rows={3} value={w.desc} onChange={(v) => patch(`wings.${i}.desc`, v)} />
                  <ImageField label="Wing image" value={w.image} onChange={(v) => patch(`wings.${i}.image`, v)} {...imgProps} />
                  <LinesArea label="Feature bullets" value={w.features} onChange={(v) => patch(`wings.${i}.features`, v)} />
                </Card>
              ))}
            </>
          )}

          {tab === "packages" && (
            <>
              <Card title="Section copy" icon={<Crown className="h-4 w-4" />}>
                <Field label="Eyebrow" value={content.packages.eyebrow} onChange={(v) => patch("packages.eyebrow", v)} />
                <Field label="Title" value={content.packages.title} onChange={(v) => patch("packages.title", v)} />
                <Area label="Lead" rows={2} value={content.packages.lead} onChange={(v) => patch("packages.lead", v)} />
                <Area label="Small print note" rows={2} value={content.packages.note} onChange={(v) => patch("packages.note", v)} />
              </Card>

              {content.pkgs.map((p, i) => (
                <Card
                  key={p.id}
                  title={`${p.name} package`}
                  desc="Shown in the tabbed selector on the Weddings section."
                  icon={<ChefHat className="h-4 w-4" />}
                  aside={
                    <GhostButton onClick={() => patch(`pkgs.${i}.ribbon`, p.ribbon ? "" : "Most booked")}>
                      {p.ribbon ? "Remove ribbon" : "Add ribbon"}
                    </GhostButton>
                  }
                >
                  <Grid cols={3}>
                    <Field label="Name" value={p.name} onChange={(v) => patch(`pkgs.${i}.name`, v)} />
                    <Field label="Per head" value={p.perHead} onChange={(v) => patch(`pkgs.${i}.perHead`, v)} />
                    <Field label="Capacity" value={p.capacity} onChange={(v) => patch(`pkgs.${i}.capacity`, v)} />
                  </Grid>
                  <Grid>
                    <Field label="Tagline" value={p.tagline} onChange={(v) => patch(`pkgs.${i}.tagline`, v)} />
                    <Field label="Ribbon (optional)" value={p.ribbon ?? ""} onChange={(v) => patch(`pkgs.${i}.ribbon`, v)} />
                  </Grid>
                  <ImageField label="Package image" value={p.image} onChange={(v) => patch(`pkgs.${i}.image`, v)} {...imgProps} />
                  <LinesArea label="Amenities included" rows={7} value={p.amenities} onChange={(v) => patch(`pkgs.${i}.amenities`, v)} />
                  <LinesArea label="Menu items" rows={7} value={p.menu} onChange={(v) => patch(`pkgs.${i}.menu`, v)} />
                </Card>
              ))}
            </>
          )}

          {tab === "gallery" && (
            <>
              <Card
                title="Add photos in bulk"
                desc="Paste one image URL per line (imagekit.io links work best) — they're appended to the gallery."
                icon={<ImagePlus className="h-4 w-4" />}
              >
                <Grid>
                  <Select
                    label="Category"
                    value={bulkCat}
                    onChange={(v) => setBulkCat(v as Category)}
                    options={CATEGORIES}
                  />
                  <div className="flex items-end">
                    <GoldButton
                      className="w-full"
                      onClick={() => {
                        const urls = bulkUrls
                          .split("\n")
                          .map((u) => applyImageKit(u.trim(), ik.endpoint, ik.transform))
                          .filter((u) => u.startsWith("http"));
                        if (!urls.length) return say("No valid URLs found");
                        setGallery([
                          ...content.galleryItems,
                          ...urls.map((url, n) => ({
                            id: `g_${Date.now()}_${n}`,
                            url,
                            caption: `New photo ${content.galleryItems.length + n + 1}`,
                            category: bulkCat,
                          })),
                        ]);
                        setBulkUrls("");
                        say(`${urls.length} photo(s) added`);
                      }}
                    >
                      <Plus className="h-4 w-4" /> Add photos
                    </GoldButton>
                  </div>
                </Grid>
                <Area
                  label="Image URLs"
                  rows={5}
                  value={bulkUrls}
                  onChange={setBulkUrls}
                  hint={`${ik.endpoint.replace(/\/$/, "")}/photo.jpg → ${sample}`}
                />
              </Card>

              <Card
                title="Gallery items"
                desc={`${content.galleryItems.length} photos. Wide tiles span two columns on desktop when the filter is "All".`}
                icon={<Camera className="h-4 w-4" />}
                aside={<GhostButton onClick={addGallery}><Plus className="h-3.5 w-3.5" /> Add one</GhostButton>}
              >
                <div className="space-y-4">
                  {content.galleryItems.map((g, i) => (
                    <div key={g.id} className="rounded-lg border border-cream/10 bg-ink-950/40 p-3">
                      <div className="flex items-start justify-between gap-3">
                        <span className="font-brand text-[10px] tracking-[0.2em] text-gold-500/80 uppercase">
                          #{i + 1}
                        </span>
                        <div className="flex gap-2">
                          <GhostButton onClick={() => moveGallery(i, -1)}>↑</GhostButton>
                          <GhostButton onClick={() => moveGallery(i, 1)}>↓</GhostButton>
                          <DangerButton onClick={() => setGallery(content.galleryItems.filter((_, x) => x !== i))}>
                            <Trash className="h-4 w-4" />
                          </DangerButton>
                        </div>
                      </div>
                      <div className="mt-3 grid gap-3">
                        <ImageField
                          label="Image URL"
                          value={g.url}
                          onChange={(v) => {
                            const list = [...content.galleryItems];
                            list[i] = { ...list[i], url: v };
                            setGallery(list);
                          }}
                          {...imgProps}
                        />
                        <Grid>
                          <Field
                            label="Caption"
                            value={g.caption}
                            onChange={(v) => {
                              const list = [...content.galleryItems];
                              list[i] = { ...list[i], caption: v };
                              setGallery(list);
                            }}
                          />
                          <Select
                            label="Category"
                            value={g.category}
                            onChange={(v) => {
                              const list = [...content.galleryItems];
                              list[i] = { ...list[i], category: v as Category };
                              setGallery(list);
                            }}
                            options={CATEGORIES}
                          />
                        </Grid>
                        <Toggle
                          label="Wide tile (spans 2 columns)"
                          checked={!!g.span}
                          onChange={(v) => {
                            const list = [...content.galleryItems];
                            list[i] = { ...list[i], span: v };
                            setGallery(list);
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </>
          )}

          {tab === "voices" && (
            <Card
              title="Guest testimonials"
              desc="Rotating quotes between the gallery and the booking form."
              icon={<Quote className="h-4 w-4" />}
              aside={
                <GhostButton
                  onClick={() =>
                    patch("testimonials.items", [
                      ...content.testimonials.items,
                      { id: `t_${Date.now()}`, quote: "New testimonial", name: "Guest name", event: "Wedding" },
                    ])
                  }
                >
                  <Plus className="h-3.5 w-3.5" /> Add
                </GhostButton>
              }
            >
              <Grid>
                <Field
                  label="Eyebrow"
                  value={content.testimonials.eyebrow}
                  onChange={(v) => patch("testimonials.eyebrow", v)}
                />
                <Field label="Title" value={content.testimonials.title} onChange={(v) => patch("testimonials.title", v)} />
              </Grid>
              <div className="space-y-4">
                {content.testimonials.items.map((t, i) => (
                  <div key={t.id} className="space-y-3 rounded-lg border border-cream/10 bg-ink-950/40 p-3">
                    <div className="flex items-center justify-between">
                      <span className="font-brand text-[10px] tracking-[0.2em] text-gold-500/80 uppercase">Quote {i + 1}</span>
                      <DangerButton
                        onClick={() =>
                          patch(
                            "testimonials.items",
                            content.testimonials.items.filter((_, x) => x !== i)
                          )
                        }
                      >
                        <Trash className="h-4 w-4" />
                      </DangerButton>
                    </div>
                    <Area
                      label="Quote"
                      rows={3}
                      value={t.quote}
                      onChange={(v) => patch(`testimonials.items.${i}.quote`, v)}
                    />
                    <Grid>
                      <Field label="Name" value={t.name} onChange={(v) => patch(`testimonials.items.${i}.name`, v)} />
                      <Field label="Event" value={t.event} onChange={(v) => patch(`testimonials.items.${i}.event`, v)} />
                    </Grid>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {tab === "contact" && (
            <>
              <Card title="Contact details" desc="Used in the navbar, contact card, drawer and footer." icon={<MapPin className="h-4 w-4" />}>
                <Grid>
                  <Field label="Address label" value={content.contact.addressLabel} onChange={(v) => patch("contact.addressLabel", v)} />
                  <Field label="Email" value={content.contact.email} onChange={(v) => patch("contact.email", v)} />
                </Grid>
                <Field label="Address" value={content.contact.address} onChange={(v) => patch("contact.address", v)} />
                <Grid>
                  <Field
                    label="WhatsApp number (digits only)"
                    value={content.contact.whatsapp}
                    onChange={(v) => patch("contact.whatsapp", v)}
                    hint="e.g. 94706396365"
                  />
                  <Field label="Facebook page URL" value={content.contact.facebook} onChange={(v) => patch("contact.facebook", v)} />
                </Grid>
                <Field label="Google Maps link" value={content.contact.mapUrl} onChange={(v) => patch("contact.mapUrl", v)} />
                <LinesArea
                  label="Phone numbers"
                  rows={4}
                  value={content.contact.phones}
                  onChange={(v) => patch("contact.phones", v)}
                  hint="One number per line — the first is used for the Call buttons."
                />
              </Card>

              <Card
                title="Opening hours"
                icon={<Sparkles className="h-4 w-4" />}
                aside={
                  <GhostButton
                    onClick={() =>
                      patch("contact.hours", [
                        ...content.contact.hours,
                        { id: `h_${Date.now()}`, label: "New slot", value: "—" },
                      ])
                    }
                  >
                    <Plus className="h-3.5 w-3.5" /> Add
                  </GhostButton>
                }
              >
                <div className="space-y-3">
                  {content.contact.hours.map((h, i) => (
                    <div key={h.id} className="flex items-end gap-3 rounded-lg border border-cream/10 bg-ink-950/40 p-3">
                      <div className="grid flex-1 gap-3 sm:grid-cols-2">
                        <Field label="Label" value={h.label} onChange={(v) => patch(`contact.hours.${i}.label`, v)} />
                        <Field label="Hours" value={h.value} onChange={(v) => patch(`contact.hours.${i}.value`, v)} />
                      </div>
                      <DangerButton onClick={() => patch("contact.hours", content.contact.hours.filter((_, x) => x !== i))}>
                        <Trash className="h-4 w-4" />
                      </DangerButton>
                    </div>
                  ))}
                </div>
              </Card>

              <Card title="Booking form" desc="Headline copy and the event type chips." icon={<MessageCircle className="h-4 w-4" />}>
                <Grid>
                  <Field label="Eyebrow" value={content.booking.eyebrow} onChange={(v) => patch("booking.eyebrow", v)} />
                  <Field label="Title" value={content.booking.title} onChange={(v) => patch("booking.title", v)} />
                </Grid>
                <Area label="Lead" rows={2} value={content.booking.lead} onChange={(v) => patch("booking.lead", v)} />
                <LinesArea label="Event types" value={content.booking.eventTypes} onChange={(v) => patch("booking.eventTypes", v)} />
                <Area label="Success message" rows={2} value={content.booking.success} onChange={(v) => patch("booking.success", v)} />
              </Card>
            </>
          )}

          {tab === "leads" && (
            <Card
              title="Inquiries"
              desc="Form submissions from this device's browser — export them or open each one in WhatsApp."
              icon={<Users className="h-4 w-4" />}
              aside={
                <div className="flex gap-2">
                  <GhostButton
                    onClick={() => {
                      if (!inquiries.length) return say("Nothing to export");
                      const csv = [
                        "received,name,phone,event,guests,date,message",
                        ...inquiries.map((i) =>
                          [i.createdAt, i.name, i.phone, i.eventType, i.guests, i.date, i.message]
                            .map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`)
                            .join(",")
                        ),
                      ].join("\n");
                      download("kethumathiya-inquiries.csv", csv, "text/csv");
                      say("CSV downloaded");
                    }}
                  >
                    <Download className="h-3.5 w-3.5" /> CSV
                  </GhostButton>
                  <GhostButton
                    onClick={() => {
                      if (window.confirm("Delete all stored inquiries?")) {
                        clearInquiries();
                        say("Inquiries cleared");
                      }
                    }}
                  >
                    <Trash className="h-3.5 w-3.5" /> Clear
                  </GhostButton>
                </div>
              }
            >
              {inquiries.length === 0 ? (
                <p className="rounded-lg border border-dashed border-cream/15 px-4 py-10 text-center text-[13px] text-cream/45">
                  No inquiries yet. Submissions from the booking form will appear here.
                </p>
              ) : (
                <div className="space-y-3">
                  {inquiries.map((inq) => (
                    <div key={inq.id} className="rounded-lg border border-cream/10 bg-ink-950/40 p-4">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <p className="font-display text-lg font-semibold text-cream">{inq.name}</p>
                          <p className="mt-0.5 text-[12px] text-cream/45">
                            {new Date(inq.createdAt).toLocaleString()} · {inq.eventType}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <a
                            href={waLink(
                              content.contact.whatsapp,
                              `Follow up with ${inq.name} (${inq.phone}) about their ${inq.eventType} enquiry.`
                            )}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="inline-flex items-center gap-1.5 rounded-lg border border-gold-500/40 px-3 py-2 text-[12px] font-semibold text-gold-300 transition-colors hover:bg-gold-500 hover:text-ink-950"
                          >
                            <MessageCircle className="h-3.5 w-3.5" /> WhatsApp
                          </a>
                          <DangerButton onClick={() => removeInquiry(inq.id)}>
                            <Trash className="h-4 w-4" />
                          </DangerButton>
                        </div>
                      </div>
                      <div className="mt-3 grid gap-2 text-[13px] text-cream/70 sm:grid-cols-3">
                        <span>
                          <b className="text-gold-500/80">Phone:</b> {inq.phone}
                        </span>
                        <span>
                          <b className="text-gold-500/80">Guests:</b> {inq.guests || "—"}
                        </span>
                        <span>
                          <b className="text-gold-500/80">Date:</b> {inq.date || "—"}
                        </span>
                      </div>
                      {inq.message && <p className="mt-2 text-[13px] leading-relaxed text-cream/55">“{inq.message}”</p>}
                    </div>
                  ))}
                </div>
              )}
            </Card>
          )}

          {tab === "data" && (
            <>
              <Card
                title="ImageKit setup"
                desc="Upload your photos to imagekit.io, then paste the URLs anywhere in this panel. If a URL starts with your endpoint, the transform below is applied automatically for faster mobile loads."
                icon={<ImagePlus className="h-4 w-4" />}
              >
                <Grid>
                  <Field
                    label="ImageKit URL endpoint"
                    value={ik.endpoint}
                    onChange={(v) => patch("imagekit.endpoint", v)}
                    hint="From ImageKit → Settings → URL-endpoint"
                  />
                  <Field
                    label="Default transform"
                    value={ik.transform}
                    onChange={(v) => patch("imagekit.transform", v)}
                    hint="e.g. tr:w-1200,q-80,fo-auto"
                  />
                </Grid>
                <div className="rounded-lg border border-cream/10 bg-ink-950/50 p-3 font-mono text-[11.5px] break-all text-cream/55">
                  <span className="text-gold-500">result → </span>
                  {sample}
                </div>
                <p className="text-[12.5px] leading-relaxed text-cream/45">
                  Any other host works too (Cloudinary, your own server, direct links) — those URLs are used exactly as
                  pasted.
                </p>
              </Card>

              <Card
                title="Backup & restore"
                desc="Export the whole site content as JSON, or restore a previous copy. Nothing leaves this browser."
                icon={<Settings className="h-4 w-4" />}
              >
                <div className="flex flex-wrap gap-3">
                  <GoldButton
                    onClick={() => {
                      download("kethumathiya-content.json", exportJSON());
                      say("JSON downloaded");
                    }}
                  >
                    <Download className="h-4 w-4" /> Export JSON
                  </GoldButton>
                  <GhostButton
                    onClick={async () => {
                      try {
                        await navigator.clipboard.writeText(exportJSON());
                        say("Copied to clipboard");
                      } catch {
                        say("Clipboard blocked — use Export JSON");
                      }
                    }}
                  >
                    Copy JSON
                  </GhostButton>
                  <GhostButton
                    onClick={() => {
                      if (window.confirm("Reset every field back to the original content?")) {
                        reset();
                        say("Content reset");
                      }
                    }}
                    className="border-red-500/35 text-red-300 hover:border-red-400 hover:bg-red-500/15"
                  >
                    <RotateCcw className="h-4 w-4" /> Reset to defaults
                  </GhostButton>
                </div>
                <Area
                  label="Import JSON"
                  rows={6}
                  value={importText}
                  onChange={setImportText}
                  hint="Paste an exported file here, then press Import."
                />
                <GhostButton
                  onClick={() => {
                    if (importJSON(importText)) {
                      setImportText("");
                      say("Content imported");
                    } else {
                      say("That JSON could not be parsed");
                    }
                  }}
                >
                  <Upload className="h-4 w-4" /> Import
                </GhostButton>
              </Card>

              <Card title="Original defaults" desc="Quick restore of any single section." icon={<RotateCcw className="h-4 w-4" />}>
                <div className="flex flex-wrap gap-2.5">
                  {(
                    [
                      ["hero", "Hero"],
                      ["about", "About"],
                      ["wings", "Wings"],
                      ["packages", "Package copy"],
                      ["pkgs", "Package tiers"],
                      ["galleryItems", "Gallery photos"],
                      ["testimonials", "Testimonials"],
                      ["booking", "Booking copy"],
                      ["contact", "Contact"],
                      ["stats", "Stats bar"],
                    ] as const
                  ).map(([key, label]) => (
                    <GhostButton
                      key={key}
                      onClick={() => {
                        patch(key, defaultContent[key]);
                        say(`${label} restored`);
                      }}
                    >
                      <RotateCcw className="h-3.5 w-3.5" /> {label}
                    </GhostButton>
                  ))}
                </div>
              </Card>
            </>
          )}
        </div>
      </div>

      {/* toast */}
      <div
        className={cn(
          "pointer-events-none fixed bottom-6 left-1/2 z-20 -translate-x-1/2 transition-all duration-300",
          toast ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
        )}
      >
        <div className="flex items-center gap-2 rounded-full border border-gold-500/40 bg-ink-900 px-5 py-3 text-[13px] font-semibold text-gold-200 shadow-2xl">
          <Save className="h-4 w-4" />
          {toast}
        </div>
      </div>
    </div>
  );
}
