import { useState, type ReactNode } from "react";
import { Check, ExternalLink, Image as ImageIcon, Link2, Trash } from "lucide-react";
import { applyImageKit } from "@/data/site";
import { cn } from "@/utils/cn";

/* ---------- shells ---------- */

export function Card({
  title,
  desc,
  icon,
  children,
  aside,
}: {
  title: string;
  desc?: string;
  icon?: ReactNode;
  children: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <section className="overflow-hidden rounded-xl border border-cream/12 bg-ink-900/70">
      <header className="flex items-start justify-between gap-4 border-b border-cream/10 bg-ink-950/50 px-5 py-4">
        <div className="flex items-start gap-3">
          {icon && (
            <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-gold-500/35 bg-gold-500/10 text-gold-400">
              {icon}
            </span>
          )}
          <div>
            <h3 className="font-display text-lg leading-tight font-semibold text-cream">{title}</h3>
            {desc && <p className="mt-1 text-[12.5px] leading-relaxed text-cream/50">{desc}</p>}
          </div>
        </div>
        {aside}
      </header>
      <div className="space-y-5 p-5">{children}</div>
    </section>
  );
}

export function Grid({ cols = 2, children }: { cols?: 1 | 2 | 3; children: ReactNode }) {
  return (
    <div
      className={cn(
        "grid gap-4",
        cols === 2 && "sm:grid-cols-2",
        cols === 3 && "sm:grid-cols-2 lg:grid-cols-3"
      )}
    >
      {children}
    </div>
  );
}

const labelCls = "mb-1.5 block text-[11px] font-bold tracking-[0.16em] text-gold-500/90 uppercase";
const inputCls =
  "w-full rounded-lg border border-cream/15 bg-ink-950/70 px-3.5 py-2.5 text-[14px] text-cream placeholder:text-cream/25 transition-colors duration-200 focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500/20";

/* ---------- inputs ---------- */

export function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  hint,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  hint?: string;
}) {
  return (
    <label className="block">
      <span className={labelCls}>{label}</span>
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className={inputCls}
      />
      {hint && <span className="mt-1 block text-[11.5px] text-cream/35">{hint}</span>}
    </label>
  );
}

export function Area({
  label,
  value,
  onChange,
  rows = 4,
  hint,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  rows?: number;
  hint?: string;
}) {
  return (
    <label className="block">
      <span className={labelCls}>{label}</span>
      <textarea
        rows={rows}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={cn(inputCls, "resize-y leading-relaxed")}
      />
      {hint && <span className="mt-1 block text-[11.5px] text-cream/35">{hint}</span>}
    </label>
  );
}

/** array-of-strings edited as one line per item */
export function LinesArea({
  label,
  value,
  onChange,
  rows = 6,
  hint,
}: {
  label: string;
  value: string[];
  onChange: (v: string[]) => void;
  rows?: number;
  hint?: string;
}) {
  return (
    <Area
      label={label}
      rows={rows}
      hint={hint ?? "One item per line."}
      value={value.join("\n")}
      onChange={(v) => onChange(v.split("\n").filter((l) => l.trim() !== ""))}
    />
  );
}

export function Select({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <label className="block">
      <span className={labelCls}>{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)} className={cn(inputCls, "appearance-none")}>
        {options.map((o) => (
          <option key={o.value} value={o.value} className="bg-ink-900">
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}

export function Toggle({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className="flex items-center gap-3 text-[13px] text-cream/75 transition-colors hover:text-cream"
    >
      <span
        className={cn(
          "relative h-6 w-11 rounded-full border transition-colors duration-300",
          checked ? "border-gold-500 bg-gold-500/30" : "border-cream/20 bg-ink-950"
        )}
      >
        <span
          className={cn(
            "absolute top-0.5 h-4.5 w-4.5 rounded-full transition-all duration-300",
            checked ? "left-[22px] bg-gold-400" : "left-0.5 bg-cream/40"
          )}
          style={{ height: 18, width: 18 }}
        />
      </span>
      {label}
    </button>
  );
}

/** URL image picker with live preview + ImageKit optimisation */
export function ImageField({
  label,
  value,
  onChange,
  endpoint,
  transform,
  ratio = "aspect-video",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  endpoint: string;
  transform: string;
  ratio?: string;
}) {
  const [ok, setOk] = useState(false);
  const [broken, setBroken] = useState(false);

  const commit = (raw: string) => {
    const next = applyImageKit(raw, endpoint, transform);
    onChange(next);
    setBroken(false);
    setOk(next !== raw.trim());
    window.setTimeout(() => setOk(false), 1800);
  };

  return (
    <div>
      <span className={labelCls}>{label}</span>
      <div className="flex gap-3">
        <div className={cn("relative w-28 shrink-0 overflow-hidden rounded-lg border border-cream/15 bg-ink-950", ratio)}>
          {value && !broken ? (
            <img
              src={value}
              alt=""
              className="h-full w-full object-cover"
              onError={() => setBroken(true)}
              loading="lazy"
            />
          ) : (
            <span className="grid h-full w-full place-items-center text-cream/25">
              <ImageIcon className="h-5 w-5" />
            </span>
          )}
          {broken && (
            <span className="absolute inset-x-0 bottom-0 bg-red-500/85 py-0.5 text-center text-[9px] font-bold tracking-wider text-white uppercase">
              broken link
            </span>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <input
            type="url"
            value={value}
            placeholder="https://ik.imagekit.io/your_id/hall.jpg"
            onChange={(e) => {
              onChange(e.target.value);
              setBroken(false);
            }}
            onBlur={(e) => commit(e.target.value)}
            className={cn(inputCls, "font-mono text-[12.5px]")}
          />
          <div className="mt-1.5 flex items-center gap-3 text-[11px]">
            {value && (
              <a
                href={value}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-1 text-cream/45 transition-colors hover:text-gold-400"
              >
                <ExternalLink className="h-3 w-3" /> open
              </a>
            )}
            {ok && (
              <span className="inline-flex items-center gap-1 text-green-400">
                <Check className="h-3 w-3" /> ImageKit transform applied
              </span>
            )}
            <span className="inline-flex items-center gap-1 text-cream/30">
              <Link2 className="h-3 w-3" /> paste an imagekit.io URL
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function DangerButton({ onClick, children }: { onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="grid h-8 w-8 place-items-center rounded-lg border border-red-500/30 text-red-400/80 transition-colors hover:border-red-400 hover:bg-red-500/15 hover:text-red-300"
      aria-label="Remove"
    >
      {children ?? <Trash className="h-4 w-4" />}
    </button>
  );
}

export function GhostButton({
  onClick,
  children,
  className,
  type = "button",
}: {
  onClick?: () => void;
  children: ReactNode;
  className?: string;
  type?: "button" | "submit";
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-lg border border-cream/18 px-3.5 py-2 text-[12.5px] font-semibold text-cream/75 transition-all duration-200 hover:border-gold-500/60 hover:bg-gold-500/10 hover:text-gold-200 active:scale-95",
        className
      )}
    >
      {children}
    </button>
  );
}

export function GoldButton({ onClick, children, className }: { onClick?: () => void; children: ReactNode; className?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-lg bg-gold-500 px-4 py-2.5 text-[12.5px] font-bold tracking-wide text-ink-950 uppercase transition-all duration-200 hover:bg-gold-400 active:scale-95",
        className
      )}
    >
      {children}
    </button>
  );
}
