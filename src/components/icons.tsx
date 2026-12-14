import type { SVGProps } from "react";

/** Brand glyphs & ornaments that lucide-react doesn't ship. */

export function FacebookIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.87.24-1.46 1.49-1.46h1.59V4.46A21.3 21.3 0 0 0 14.26 4.3c-2.3 0-3.88 1.4-3.88 3.98v2.22H7.75v3h2.63V21h3.12Z" />
    </svg>
  );
}

export function KandyanDivider({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 24" className={className} fill="none" aria-hidden="true">
      <path d="M0 12h112" stroke="currentColor" strokeWidth="1" strokeOpacity=".35" />
      <path d="M208 12h112" stroke="currentColor" strokeWidth="1" strokeOpacity=".35" />
      <path
        d="M160 2.5 168 12l-8 9.5L152 12l8-9.5Z"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeOpacity=".9"
      />
      <circle cx="160" cy="12" r="2.4" fill="currentColor" />
      <path
        d="M132 12c6-7 12-7 18 0M170 12c6 7 12 7 18 0"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity=".55"
      />
      <circle cx="126" cy="12" r="1.6" fill="currentColor" fillOpacity=".7" />
      <circle cx="194" cy="12" r="1.6" fill="currentColor" fillOpacity=".7" />
    </svg>
  );
}

/** Circular rotating seal used in the hero */
export function GoldSeal({ text, className = "" }: { text: string; className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <defs>
        <path id="sealCircle" d="M100,100 m-72,0 a72,72 0 1,1 144,0 a72,72 0 1,1 -144,0" />
      </defs>
      <circle cx="100" cy="100" r="88" fill="none" stroke="currentColor" strokeOpacity=".3" />
      <circle cx="100" cy="100" r="60" fill="none" stroke="currentColor" strokeOpacity=".45" />
      <g className="animate-spin-slow" style={{ transformOrigin: "100px 100px" }}>
        <text
          fill="currentColor"
          fontFamily="Cinzel, serif"
          fontSize="13.5"
          letterSpacing="4.6"
        >
          <textPath href="#sealCircle" startOffset="0%">
            {text}
          </textPath>
        </text>
      </g>
      <path d="M100 78 L112 100 L100 122 L88 100 Z" fill="currentColor" fillOpacity=".85" />
    </svg>
  );
}
