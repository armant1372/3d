import { useRef } from "react";
import { useMagnetic, useReveal } from "../hooks";

/* Each letter lifts, tilts and glows amber as the cursor sweeps across it —
   a travelling wave of light under the pointer. */
function InteractiveWord({ text, delay = 0 }: { text: string; delay?: number }) {
  const wrapRef = useRef<HTMLSpanElement | null>(null);
  const letters: HTMLSpanElement[] = [];

  const onMove = (e: React.MouseEvent) => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const wr = wrap.getBoundingClientRect();
    const mx = e.clientX - wr.left;
    letters.forEach((el) => {
      const lr = el.getBoundingClientRect();
      const cx = lr.left - wr.left + lr.width / 2;
      const d = Math.abs(mx - cx);
      const inf = Math.max(0, 1 - d / 150);
      const e2 = inf * inf;
      el.style.transform = `translateY(${-e2 * 34}px) rotateX(${e2 * 22}deg) scale(${1 + e2 * 0.1})`;
      el.style.color = e2 > 0.02 ? `rgba(242,163,60,${0.3 + e2 * 0.7})` : "";
      el.style.textShadow = e2 > 0.02 ? `0 ${e2 * 16}px ${e2 * 40}px rgba(242,163,60,${e2 * 0.55})` : "";
    });
  };
  const onLeave = () => {
    letters.forEach((el) => {
      el.style.transform = "";
      el.style.color = "";
      el.style.textShadow = "";
    });
  };

  return (
    <span
      ref={wrapRef}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="hero-rise inline-block will-change-transform"
      style={{ animationDelay: `${delay}ms`, transformStyle: "preserve-3d", perspective: 900 }}
    >
      {text.split("").map((ch, i) => (
        <span
          key={i}
          ref={(el) => {
            if (el) letters[i] = el;
          }}
          className="inline-block transition-colors duration-150 will-change-transform"
          style={{ transformOrigin: "50% 100%" }}
        >
          {ch === " " ? "\u00A0" : ch}
        </span>
      ))}
    </span>
  );
}

const TAGS = ["Branding", "Strategy", "Creative Direction", "AI & Automation", "Digital Marketing", "WebGL"];

const MARQUEE = [
  "هویت برند",
  "استراتژی",
  "خلاقیت",
  "هوش مصنوعی",
  "WebGL",
  "Three.js",
  "تجربه تعاملی",
  "کمپین تبلیغاتی",
  "رشد دیجیتال",
];

export function HeroSection({ onEnergy }: { onEnergy: (v: number) => void }) {
  const ref = useReveal<HTMLElement>(0.1);
  const mag = useMagnetic<HTMLDivElement>(0.2);
  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      ref={ref}
      id="hero"
      data-chapter
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-5 pb-32 pt-28"
    >
      {/* chapter marker */}
      <span className="absolute right-5 top-24 hidden font-mono text-[10px] tracking-[0.5em] text-muted md:block sm:right-9" dir="ltr">
        ACT I — HORIZON — افق
      </span>
      <span className="absolute left-12 top-1/3 hidden font-display text-2xl text-teal/40 md:block">+</span>
      <span className="absolute bottom-36 right-1/4 hidden font-display text-3xl text-amber/40 md:block">+</span>

      {/* avatar + role */}
      <div
        ref={mag.ref}
        onMouseMove={mag.onMove}
        onMouseLeave={mag.onLeave}
        className="magnetic mb-8 flex items-center gap-5"
        data-reveal
      >
        <div className="relative grid h-20 w-20 shrink-0 place-items-center">
          <svg className="spin-slower absolute inset-0 h-full w-full text-amber/50" viewBox="0 0 80 80" fill="none">
            <circle cx="40" cy="40" r="38" stroke="currentColor" strokeWidth="1" strokeDasharray="4 8" />
          </svg>
          <div className="grid h-16 w-16 place-items-center rounded-full border border-amber/60 bg-panel/70 font-display text-4xl text-amber shadow-[0_0_40px_-8px_rgba(242,163,60,0.5)] backdrop-blur-md">
            A
          </div>
        </div>
        <div className="text-right">
          <p className="font-display text-2xl leading-tight text-fog sm:text-3xl">آرمان تیموری</p>
          <p className="mt-1 font-mono text-[10px] tracking-[0.24em] text-teal" dir="ltr">
            CEO · BRAND STRATEGIST · CREATIVE TECHNOLOGIST
          </p>
        </div>
      </div>

      {/* giant interactive name */}
      <h1
        className="text-center font-display leading-[0.95] text-fog"
        style={{ fontSize: "clamp(4rem, 16vw, 11rem)" }}
        aria-label="Arman Teimoori"
      >
        <InteractiveWord text="ARMAN" delay={120} />
        <br />
        <InteractiveWord text="TEIMOORI" delay={340} />
      </h1>

      {/* persian one-liner */}
      <p
        className="mt-8 max-w-2xl text-center text-base leading-8 text-fog/85 sm:text-xl sm:leading-9"
        data-reveal
        style={{ ["--d" as string]: "200ms" }}
      >
        بنیان‌گذار و مدیرعامل <span className="font-bold text-amber">Bight Branding Agency</span> — جایی که استراتژی
        برند، <span className="text-teal">هوش مصنوعی</span> و <span className="text-teal">WebGL</span> به خدمتِ
        ساختنِ برندهای فراموش‌نشدنی درمی‌آیند.
      </p>

      {/* CTAs + tags */}
      <div className="mt-9 flex flex-wrap items-center justify-center gap-4" data-reveal style={{ ["--d" as string]: "300ms" }}>
        <button
          data-hover
          onClick={() => go("works")}
          className="magnetic group relative overflow-hidden bg-amber px-8 py-4 font-bold text-ink transition-colors"
        >
          <span className="absolute inset-0 translate-y-full bg-gradient-to-l from-amber to-coral transition-transform duration-400 ease-out group-hover:translate-y-0" />
          <span className="relative z-10">دیدن آثار</span>
        </button>
        <button
          data-hover
          onClick={() => go("contact")}
          className="magnetic border border-line px-8 py-4 font-bold text-fog transition-all duration-300 hover:border-teal hover:text-teal"
        >
          شروع همکاری
        </button>
      </div>

      <div className="mt-8 flex flex-wrap justify-center gap-2.5" data-reveal style={{ ["--d" as string]: "400ms" }}>
        {TAGS.map((t) => (
          <span
            key={t}
            data-hover
            onMouseEnter={() => onEnergy(1)}
            onMouseLeave={() => onEnergy(0)}
            dir="ltr"
            className="border border-line bg-panel/50 px-3.5 py-1.5 font-mono text-[11px] tracking-widest text-muted transition-all duration-300 hover:-translate-y-1 hover:border-amber/70 hover:text-amber"
          >
            {t}
          </span>
        ))}
      </div>

      {/* scroll cue */}
      <button
        data-hover
        onClick={() => go("about")}
        className="absolute bottom-24 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-muted transition-colors hover:text-amber md:flex"
      >
        <span className="text-xs font-bold">اسکرول کنید؛ داستان شروع می‌شود</span>
        <span className="block h-12 w-px overflow-hidden bg-line">
          <span className="scroll-line block h-full w-full bg-gradient-to-b from-amber to-teal" />
        </span>
      </button>

      {/* marquee */}
      <div className="absolute bottom-0 right-0 left-0 overflow-hidden border-y border-line/70 bg-abyss/60 py-4 backdrop-blur-sm">
        <div className="marquee-track flex w-max items-center gap-10 whitespace-nowrap">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-10" aria-hidden={dup === 1}>
              {MARQUEE.map((w) => (
                <span key={w} className="flex items-center gap-10 font-display text-2xl text-fog/80">
                  {w}
                  <svg viewBox="0 0 20 20" className="h-3.5 w-3.5 text-amber">
                    <path d="M10 0l2.4 7.6L20 10l-7.6 2.4L10 20l-2.4-7.6L0 10l7.6-2.4z" fill="currentColor" />
                  </svg>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
