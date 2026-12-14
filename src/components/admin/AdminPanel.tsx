import { useEffect, useMemo, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  Camera,
  Check,
  Crown,
  Download,
  Layers,
  LayoutDashboard,
  MapPin,
  MessageCircle,
  Plus,
  Quote,
  RotateCcw,
  Settings,
  Trash2,
  Upload,
  Users,
  X,
} from "lucide-react";
import { useSite } from "@/store/SiteContext";
import { applyImageKit, defaultContent, waLink, type Category, type GalleryItem } from "@/data/site";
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
    <div
      className="fixed inset-0 z-[100] flex flex-col bg-zinc-50 font-sans text-zinc-900"
      role="dialog"
      aria-modal="true"
      aria-label="Site editor"
    >
      {/* top bar */}
      <header className="flex shrink-0 items-center justify-between gap-4 border-b border-zinc-200 bg-white px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <h2 className="text-sm font-semibold text-zinc-900">Site Editor</h2>
          <span className="hidden text-zinc-300 sm:inline">/</span>
          <p className="hidden text-xs text-zinc-500 sm:block">
            Changes save automatically in this browser
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <span className="hidden items-center gap-1.5 text-xs text-zinc-500 md:inline-flex">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Saved locally
          </span>
          <GhostButton onClick={onClose}>
            <X className="h-3.5 w-3.5" /> Close
          </GhostButton>
        </div>
      </header>

      {/* mobile tabs */}
      <nav className="shrink-0 overflow-x-auto border-b border-zinc-200 bg-white px-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:hidden">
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
                  "flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors",
                  on ? "bg-zinc-900 text-white" : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900"
                )}
              >
                <t.icon className="h-3.5 w-3.5" />
                {t.label}
                {badge > 0 && (
                  <span
                    className={cn(
                      "rounded px-1.5 py-0.5 text-[10px] font-semibold",
                      on ? "bg-white/20 text-white" : "bg-zinc-200 text-zinc-700"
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

      {/* main layout */}
      <div className="flex min-h-0 flex-1">
        {/* desktop sidebar */}
        <aside className="hidden w-56 shrink-0 border-r border-zinc-200 bg-white p-3 md:block">
          <nav className="space-y-0.5">
            {TABS.map((t) => {
              const on = tab === t.key;
              const badge = t.key === "leads" ? inquiries.length : 0;
              return (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setTab(t.key)}
                  className={cn(
                    "flex w-full items-center justify-between gap-2 rounded-md px-3 py-2 text-left text-xs font-medium transition-colors",
                    on ? "bg-zinc-100 text-zinc-900" : "text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900"
                  )}
                >
                  <span className="flex items-center gap-2.5">
                    <t.icon className={cn("h-4 w-4", on ? "text-zinc-900" : "text-zinc-400")} />
                    {t.label}
                  </span>
                  {badge > 0 && (
                    <span className="rounded bg-zinc-200 px-1.5 py-0.5 text-[10px] font-semibold text-zinc-700">
                      {badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* content */}
        <div className="flex-1 overflow-y-auto">
          <div className="mx-auto max-w-4xl space-y-5 p-4 pb-24 sm:p-6">
            {tab === "hero" && (
              <>
                <Card title="Brand" desc="Shown in the navbar, drawer and footer.">
                  <Grid cols={3}>
                    <Field label="Brand name" value={content.brand.name} onChange={(v) => patch("brand.name", v)} />
                    <Field label="Monogram letter" value={content.brand.mark} onChange={(v) => patch("brand.mark", v)} />
                    <Field label="Sub line" value={content.brand.sub} onChange={(v) => patch("brand.sub", v)} />
                  </Grid>
                </Card>

                <Card title="Hero text" desc="Headline splits into two lines — line 2 highlights the words before ' in '.">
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

                <Card title="Hero images" desc="Full-bleed background plus the two floating cards.">
                  <ImageField label="Background (tall, wide)" value={content.hero.imageMain} onChange={(v) => patch("hero.imageMain", v)} {...imgProps} ratio="aspect-[3/4]" />
                  <ImageField label="Arch card (portrait)" value={content.hero.imageFloat} onChange={(v) => patch("hero.imageFloat", v)} {...imgProps} ratio="aspect-[3/4]" />
                  <ImageField label="Small chip (square)" value={content.hero.imageChip} onChange={(v) => patch("hero.imageChip", v)} {...imgProps} ratio="aspect-square" />
                </Card>

                <Card
                  title="Floating stats bar"
                  desc="Four quick proof points under the hero."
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
                      <div key={s.id} className="flex items-end gap-3 rounded-md border border-zinc-200 bg-zinc-50 p-3">
                        <div className="grid flex-1 gap-3 sm:grid-cols-2">
                          <Field label="Value" value={s.value} onChange={(v) => patch(`stats.${i}.value`, v)} />
                          <Field label="Label" value={s.label} onChange={(v) => patch(`stats.${i}.label`, v)} />
                        </div>
                        <DangerButton onClick={() => patch("stats", content.stats.filter((_, x) => x !== i))}>
                          <Trash2 className="h-4 w-4" />
                        </DangerButton>
                      </div>
                    ))}
                  </div>
                </Card>
              </>
            )}

            {tab === "wings" && (
              <>
                <Card title="About intro" desc="The sticky left column of the About section.">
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
                <Card title="Section copy">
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
                        <Plus className="h-3.5 w-3.5" /> Add photos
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
                  aside={<GhostButton onClick={addGallery}><Plus className="h-3.5 w-3.5" /> Add one</GhostButton>}
                >
                  <div className="space-y-3">
                    {content.galleryItems.map((g, i) => (
                      <div key={g.id} className="rounded-md border border-zinc-200 bg-zinc-50 p-3.5">
                        <div className="flex items-center justify-between gap-3">
                          <span className="text-xs font-medium text-zinc-500">
                            Item #{i + 1}
                          </span>
                          <div className="flex gap-1.5">
                            <GhostButton onClick={() => moveGallery(i, -1)}>
                              <ArrowUp className="h-3.5 w-3.5" />
                            </GhostButton>
                            <GhostButton onClick={() => moveGallery(i, 1)}>
                              <ArrowDown className="h-3.5 w-3.5" />
                            </GhostButton>
                            <DangerButton onClick={() => setGallery(content.galleryItems.filter((_, x) => x !== i))}>
                              <Trash2 className="h-4 w-4" />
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
                  <Field
                    label="Rating summary"
                    value={content.testimonials.rating ?? ""}
                    onChange={(v) => patch("testimonials.rating", v)}
                    placeholder="4.8 · 204 Google Reviews"
                  />
                  <Field
                    label="Google Review URL"
                    value={content.testimonials.reviewUrl ?? ""}
                    onChange={(v) => patch("testimonials.reviewUrl", v)}
                  />
                </Grid>
                <div className="space-y-3">
                  {content.testimonials.items.map((t, i) => (
                    <div key={t.id} className="space-y-3 rounded-md border border-zinc-200 bg-zinc-50 p-3.5">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-medium text-zinc-500">Quote {i + 1}</span>
                        <DangerButton
                          onClick={() =>
                            patch(
                              "testimonials.items",
                              content.testimonials.items.filter((_, x) => x !== i)
                            )
                          }
                        >
                          <Trash2 className="h-4 w-4" />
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
                <Card title="Contact details" desc="Used in the navbar, contact card, drawer and footer.">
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
                      <div key={h.id} className="flex items-end gap-3 rounded-md border border-zinc-200 bg-zinc-50 p-3">
                        <div className="grid flex-1 gap-3 sm:grid-cols-2">
                          <Field label="Label" value={h.label} onChange={(v) => patch(`contact.hours.${i}.label`, v)} />
                          <Field label="Hours" value={h.value} onChange={(v) => patch(`contact.hours.${i}.value`, v)} />
                        </div>
                        <DangerButton onClick={() => patch("contact.hours", content.contact.hours.filter((_, x) => x !== i))}>
                          <Trash2 className="h-4 w-4" />
                        </DangerButton>
                      </div>
                    ))}
                  </div>
                </Card>

                <Card title="Booking form" desc="Headline copy and the event type chips.">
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
                      <Trash2 className="h-3.5 w-3.5" /> Clear
                    </GhostButton>
                  </div>
                }
              >
                {inquiries.length === 0 ? (
                  <p className="rounded-md border border-dashed border-zinc-300 px-4 py-10 text-center text-xs text-zinc-500">
                    No inquiries yet. Submissions from the booking form will appear here.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {inquiries.map((inq) => (
                      <div key={inq.id} className="rounded-md border border-zinc-200 bg-zinc-50 p-4">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <p className="text-sm font-semibold text-zinc-900">{inq.name}</p>
                            <p className="mt-0.5 text-xs text-zinc-500">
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
                              className="inline-flex items-center gap-1.5 rounded-md border border-zinc-300 bg-white px-2.5 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-900"
                            >
                              <MessageCircle className="h-3.5 w-3.5" /> WhatsApp
                            </a>
                            <DangerButton onClick={() => removeInquiry(inq.id)}>
                              <Trash2 className="h-4 w-4" />
                            </DangerButton>
                          </div>
                        </div>
                        <div className="mt-3 grid gap-2 text-xs text-zinc-600 sm:grid-cols-3">
                          <span>
                            <strong className="font-medium text-zinc-900">Phone:</strong> {inq.phone}
                          </span>
                          <span>
                            <strong className="font-medium text-zinc-900">Guests:</strong> {inq.guests || "—"}
                          </span>
                          <span>
                            <strong className="font-medium text-zinc-900">Date:</strong> {inq.date || "—"}
                          </span>
                        </div>
                        {inq.message && <p className="mt-2 text-xs leading-relaxed text-zinc-600">“{inq.message}”</p>}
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
                  desc="Upload your photos to imagekit.io, then paste the URLs anywhere in this panel. If a URL starts with your endpoint, the transform below is applied automatically."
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
                  <div className="rounded-md border border-zinc-200 bg-zinc-50 p-3 font-mono text-xs break-all text-zinc-600">
                    <span className="font-semibold text-zinc-900">Output: </span>
                    {sample}
                  </div>
                  <p className="text-xs leading-relaxed text-zinc-500">
                    Any other host works too (Cloudinary, your own server, direct links) — those URLs are used as pasted.
                  </p>
                </Card>

                <Card
                  title="Backup & restore"
                  desc="Export the whole site content as JSON, or restore a previous copy. Nothing leaves this browser."
                >
                  <div className="flex flex-wrap gap-2.5">
                    <GoldButton
                      onClick={() => {
                        download("kethumathiya-content.json", exportJSON());
                        say("JSON downloaded");
                      }}
                    >
                      <Download className="h-3.5 w-3.5" /> Export JSON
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
                      className="border-red-200 text-red-600 hover:border-red-300 hover:bg-red-50 hover:text-red-700"
                    >
                      <RotateCcw className="h-3.5 w-3.5" /> Reset to defaults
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
                    <Upload className="h-3.5 w-3.5" /> Import
                  </GhostButton>
                </Card>

                <Card title="Original defaults" desc="Quick restore of any single section.">
                  <div className="flex flex-wrap gap-2">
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
      </div>

      {/* toast */}
      <div
        className={cn(
          "pointer-events-none fixed right-5 bottom-5 z-20 transition-all duration-200",
          toast ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
        )}
      >
        <div className="flex items-center gap-2 rounded-md bg-zinc-900 px-4 py-2.5 text-xs font-medium text-white shadow-lg">
          <Check className="h-3.5 w-3.5 text-emerald-400" />
          {toast}
        </div>
      </div>
    </div>
  );
}
