import { useState, type ReactNode } from "react";
import { Check, ExternalLink, Image as ImageIcon, Link2, Trash2 } from "lucide-react";
import { applyImageKit } from "@/data/site";
import { cn } from "@/utils/cn";

/* ---------- shells ---------- */

export function Card({
  title,
  desc,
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
    <section className="rounded-lg border border-zinc-200 bg-white">
      <header className="flex items-start justify-between gap-4 border-b border-zinc-200 px-5 py-3.5">
        <div>
          <h3 className="text-sm font-semibold text-zinc-900">{title}</h3>
          {desc && <p className="mt-0.5 text-xs leading-relaxed text-zinc-500">{desc}</p>}
        </div>
        {aside}
      </header>
      <div className="space-y-4 p-5">{children}</div>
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

const labelCls = "mb-1.5 block text-xs font-medium text-zinc-700";
const inputCls =
  "w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 transition-colors focus:border-zinc-900 focus:outline-none focus:ring-1 focus:ring-zinc-900";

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
      {hint && <span className="mt-1 block text-xs text-zinc-500">{hint}</span>}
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
      {hint && <span className="mt-1 block text-xs text-zinc-500">{hint}</span>}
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
      <select value={value} onChange={(e) => onChange(e.target.value)} className={inputCls}>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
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
      className="flex items-center gap-2.5 text-sm text-zinc-700 hover:text-zinc-900"
    >
      <span
        className={cn(
          "relative inline-flex h-5 w-9 shrink-0 rounded-full border transition-colors",
          checked ? "border-zinc-900 bg-zinc-900" : "border-zinc-300 bg-zinc-200"
        )}
      >
        <span
          className={cn(
            "inline-block h-4 w-4 translate-y-[1px] rounded-full bg-white shadow-xs transition-transform",
            checked ? "translate-x-[17px]" : "translate-x-[1px]"
          )}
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
        <div className={cn("relative w-24 shrink-0 overflow-hidden rounded-md border border-zinc-200 bg-zinc-100", ratio)}>
          {value && !broken ? (
            <img
              src={value}
              alt=""
              className="h-full w-full object-cover"
              onError={() => setBroken(true)}
              loading="lazy"
            />
          ) : (
            <span className="grid h-full w-full place-items-center text-zinc-400">
              <ImageIcon className="h-4 w-4" />
            </span>
          )}
          {broken && (
            <span className="absolute inset-x-0 bottom-0 bg-red-600 py-0.5 text-center text-[10px] font-medium text-white">
              Broken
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
            className={cn(inputCls, "font-mono text-xs")}
          />
          <div className="mt-1.5 flex flex-wrap items-center gap-3 text-xs">
            {value && (
              <a
                href={value}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-1 text-zinc-600 hover:text-zinc-900 hover:underline"
              >
                <ExternalLink className="h-3 w-3" /> Open
              </a>
            )}
            {ok && (
              <span className="inline-flex items-center gap-1 text-emerald-600">
                <Check className="h-3 w-3" /> ImageKit transform applied
              </span>
            )}
            <span className="inline-flex items-center gap-1 text-zinc-400">
              <Link2 className="h-3 w-3" /> Paste an imagekit.io URL
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function DangerButton({ onClick, children }: { onClick: () => void; children?: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="grid h-8 w-8 place-items-center rounded-md border border-zinc-200 bg-white text-zinc-500 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-600"
      aria-label="Remove"
    >
      {children ?? <Trash2 className="h-4 w-4" />}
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
        "inline-flex items-center justify-center gap-1.5 rounded-md border border-zinc-300 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-900",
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
        "inline-flex items-center justify-center gap-1.5 rounded-md bg-zinc-900 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-zinc-800",
        className
      )}
    >
      {children}
    </button>
  );
}
