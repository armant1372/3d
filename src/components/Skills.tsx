import { useState } from "react";
import { fa, useReveal } from "../hooks";

const SKILLS = [
  {
    t: "Brand Strategy",
    d: "طراحی استراتژی برند و جایگاه‌یابی بازار",
    pct: 98,
    c: "#f2a33c",
    grad: "from-amber to-gold",
  },
  {
    t: "Creative Direction",
    d: "هدایت خلاق پروژه‌های تبلیغاتی و هویت بصری",
    pct: 96,
    c: "#ff6f61",
    grad: "from-coral to-amber",
  },
  {
    t: "Adobe Creative Suite",
    d: "Photoshop، Illustrator، After Effects، Premiere Pro، Audition",
    pct: 95,
    c: "#2cc9ae",
    grad: "from-teal to-sky",
  },
  {
    t: "AI & Automation",
    d: "استفاده از هوش مصنوعی در تولید محتوا، طراحی و اتوماسیون",
    pct: 92,
    c: "#4fb8ff",
    grad: "from-sky to-teal",
  },
  {
    t: "Digital Marketing",
    d: "تبلیغات، سئو، شبکه‌های اجتماعی و رشد برند",
    pct: 94,
    c: "#7bd88f",
    grad: "from-mint to-teal",
  },
  {
    t: "WebGL & Interactive Experience",
    d: "طراحی تجربه‌های تعاملی با Three.js و تکنولوژی‌های مدرن",
    pct: 85,
    c: "#e8c15a",
    grad: "from-gold to-amber",
  },
];

/* The creative core — it spins faster and changes color for the hovered skill,
   and feeds energy into the 3D starfield behind the whole page. */
function Reactor({ active }: { active: number }) {
  const s = SKILLS[active];
  const speed = 26 - active * 3;
  return (
    <div className="relative mx-auto flex aspect-square w-full max-w-md flex-col items-center justify-center">
      <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full">
        <g className="spin-slow" style={{ transformOrigin: "200px 200px", animationDuration: `${speed}s` }}>
          <circle cx="200" cy="200" r="170" fill="none" stroke={s.c} strokeOpacity="0.5" strokeWidth="1.4" strokeDasharray="60 24" />
        </g>
        <g className="spin-slower" style={{ transformOrigin: "200px 200px", animationDuration: `${speed * 1.6}s` }}>
          <circle cx="200" cy="200" r="132" fill="none" stroke={s.c} strokeOpacity="0.35" strokeWidth="1" strokeDasharray="10 14" />
        </g>
        <g className="spin-slow" style={{ transformOrigin: "200px 200px", animationDuration: `${speed * 0.7}s` }}>
          <circle cx="200" cy="200" r="96" fill="none" stroke={s.c} strokeOpacity="0.6" strokeWidth="1.2" strokeDasharray="4 10" />
          <circle cx="296" cy="200" r="5" fill={s.c} />
        </g>
        <circle cx="200" cy="200" r="62" fill={s.c} fillOpacity="0.06" stroke={s.c} strokeOpacity="0.8" strokeWidth="1.4" />
      </svg>
      {/* core orb */}
      <div
        className="relative grid h-24 w-24 place-items-center rounded-full transition-all duration-500"
        style={{
          background: `radial-gradient(circle at 35% 30%, ${s.c}55, #0b1322 70%)`,
          boxShadow: `0 0 60px -6px ${s.c}88, inset 0 0 30px ${s.c}33`,
        }}
      >
        <span className="font-display text-3xl text-fog">{fa(s.pct)}٪</span>
      </div>
      <div className="relative mt-6 text-center">
        <p className="font-sans text-lg font-black text-fog" dir="ltr">
          {s.t}
        </p>
        <p className="mt-1 text-sm text-muted">{s.d}</p>
      </div>
      <span className="absolute right-2 top-2 font-mono text-[10px] tracking-[0.35em] text-muted" dir="ltr">
        CREATIVE CORE
      </span>
    </div>
  );
}

export function Skills({ onEnergy }: { onEnergy: (v: number) => void }) {
  const ref = useReveal();
  const [active, setActive] = useState(0);

  return (
    <section id="skills" data-chapter className="relative py-28 lg:py-36">
      <div ref={ref} className="mx-auto max-w-7xl px-5 lg:px-10">
        <div className="relative mb-14 flex items-end justify-between gap-6 lg:mb-20">
          <div data-reveal>
            <div className="mb-5 flex items-center gap-4">
              <span className="font-display text-2xl leading-none text-amber">۰۳</span>
              <span className="h-px w-16 bg-gradient-to-l from-amber to-transparent" />
              <span className="font-mono text-[11px] font-bold tracking-[0.4em] text-muted" dir="ltr">
                THE ARSENAL
              </span>
            </div>
            <h2 data-title className="font-display text-5xl leading-[1.15] text-fog sm:text-7xl">
              زرادخانهٔ مهارت‌ها
            </h2>
          </div>
          <span
            className="pointer-events-none hidden select-none pb-2 text-[7rem] font-black leading-none tracking-tight text-transparent lg:block"
            style={{ WebkitTextStroke: "1px rgba(142,163,189,0.16)" }}
            aria-hidden
          >
            SKILLS
          </span>
        </div>

        <p className="-mt-8 mb-12 max-w-2xl leading-8 text-muted lg:-mt-12" data-reveal>
          روی هر مهارت مکث کنید؛ <span className="text-amber">هستهٔ خلاقیت</span> با آن هم‌رنگ می‌شود و ستاره‌های صحنهٔ
          سه‌بعدی پشت صفحه انرژی می‌گیرند:
        </p>

        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          {/* skill rows */}
          <div className="space-y-3">
            {SKILLS.map((s, i) => (
              <div
                key={s.t}
                data-reveal
                data-hover
                onMouseEnter={() => {
                  setActive(i);
                  onEnergy(1);
                }}
                onMouseLeave={() => onEnergy(0)}
                style={{ ["--d" as string]: `${i * 90}ms` }}
                className={`group grid items-center gap-x-8 gap-y-3 border px-6 py-5 transition-all duration-500 hover:pr-8 md:grid-cols-[2.4rem_1fr_4.5rem] ${
                  active === i ? "border-line bg-panel/80" : "border-line/70 bg-panel/30 hover:bg-panel/70"
                }`}
              >
                <span className="font-display text-xl text-line transition-colors duration-300 group-hover:text-amber">
                  {fa(i + 1).padStart(2, "۰")}
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-sans text-lg font-black text-fog transition-transform duration-300 group-hover:-translate-x-1.5" dir="ltr" style={{ textAlign: "right" }}>
                      {s.t}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-muted">{s.d}</p>
                  <div className="skill-wrap mt-3">
                    <div className="h-[5px] overflow-hidden bg-line/60">
                      <div className={`skill-fill h-full bg-gradient-to-l ${s.grad}`} style={{ width: `${s.pct}%` }} />
                    </div>
                  </div>
                </div>
                <span
                  className="font-display text-3xl text-muted transition-all duration-300 group-hover:scale-110"
                  style={active === i ? { color: s.c } : undefined}
                >
                  {fa(s.pct)}٪
                </span>
              </div>
            ))}
          </div>

          {/* sticky reactor */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <Reactor active={active} />
          </div>
        </div>
      </div>
    </section>
  );
}
