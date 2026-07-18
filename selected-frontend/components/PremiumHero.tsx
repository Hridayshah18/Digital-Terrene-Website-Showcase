import { ArrowRight, Boxes, CircleDot, Film, Layers3, Map, Megaphone, Mic2, Palette, SearchCheck, Sparkles, TerminalSquare } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/Motion";

const terrainMarkers = [
  { label: "Web", x: "18%", y: "28%", icon: TerminalSquare },
  { label: "Brand", x: "42%", y: "18%", icon: Palette },
  { label: "Ads", x: "70%", y: "30%", icon: Megaphone },
  { label: "Video", x: "78%", y: "58%", icon: Film },
  { label: "SEO", x: "52%", y: "72%", icon: SearchCheck },
  { label: "Studio", x: "25%", y: "66%", icon: Mic2 },
  { label: "Software", x: "44%", y: "44%", icon: Boxes }
];

const trustStats = ["30 Creative & Digital Services", "Brand Systems Built End-to-End", "Strategy to Execution"];

export function PremiumHero() {
  return (
    <section className="brand-terrain-hero container grid min-h-[calc(100dvh-76px)] items-center gap-10 overflow-hidden py-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(440px,1.05fr)] lg:py-14">
      <div className="terrain-noise" aria-hidden="true" />
      <Reveal className="relative z-10 max-w-3xl">
        <p className="terrain-eyebrow">
          <span />
          AI-Powered Brand, Web & Growth Studio
        </p>
        <h1 className="terrain-title mt-5">We build brand systems that people notice, trust, and remember.</h1>
        <p className="body-copy mt-5 max-w-2xl text-base sm:text-lg">
          Digital Terrene creates websites, identities, campaigns, videos, software, studio content, and marketing systems for businesses ready to look sharper and grow faster.
        </p>
        <p className="mt-5 max-w-xl border-l border-red-400/50 pl-4 text-sm font-semibold leading-7 text-zinc-300">
          Your brand needs more than visibility. It needs memory.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Link className="btn-primary min-h-[50px] px-5" href="/book-consultation">
            Book Free Consultation <ArrowRight className="h-4 w-4" />
          </Link>
          <Link className="btn-secondary min-h-[50px] px-5" href="/services">
            Explore Services
          </Link>
        </div>
        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          {trustStats.map((item) => (
            <div key={item} className="terrain-stat">
              <CircleDot className="h-4 w-4 text-red-300" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal className="relative z-10">
        <div className="brand-map-panel">
          <div className="mb-5 flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.2em] text-red-300">Brand Terrain</p>
              <h2 className="mt-2 max-w-md text-2xl font-black text-white">A mapped ecosystem for launch, content, campaigns, and growth.</h2>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-3 py-2 text-xs font-black text-zinc-200">
              <Map className="h-4 w-4 text-red-300" /> Digital Terrene
            </span>
          </div>

          <div className="brand-map-canvas" aria-label="Brand terrain map showing service markers connected by a route">
            <svg className="terrain-lines" viewBox="0 0 720 520" preserveAspectRatio="none" aria-hidden="true">
              <path d="M34 170 C130 118 215 128 300 83 C408 25 545 65 680 38" />
              <path d="M18 290 C122 244 221 282 331 218 C450 150 573 179 704 135" />
              <path d="M42 426 C155 367 260 395 373 326 C493 252 581 290 706 234" />
              <path d="M70 92 C135 184 111 291 196 398" />
              <path d="M363 36 C326 152 358 247 314 480" />
              <path d="M612 76 C548 198 575 304 520 474" />
              <path className="route-line" d="M132 146 C220 92 274 237 360 228 S470 104 535 156 S583 310 400 375 S205 354 192 330" />
            </svg>
            <div className="terrain-grid" aria-hidden="true" />
            {terrainMarkers.map(({ label, x, y, icon: Icon }) => (
              <Link key={label} href="/services" className="terrain-marker" style={{ left: x, top: y }}>
                <Icon className="h-4 w-4" />
                <span>{label}</span>
              </Link>
            ))}
            <div className="terrain-core">
              <Sparkles className="h-6 w-6 text-red-200" />
              <strong>Brand World</strong>
              <small>mapped to market</small>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
