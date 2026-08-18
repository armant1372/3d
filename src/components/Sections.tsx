import { useEffect, useRef, useState } from "react";
import {
  ArrowUp,
  Check,
  Github,
  Linkedin,
  Plus,
  Send,
  Mail,
} from "lucide-react";
import { fa, useCounter, useMagnetic, useReveal } from "../hooks";

/* ================= shared head ================= */

function SectionHead({ num, title, en, ghost }: { num: string; title: string; en: string; ghost: string }) {
  return (
    <div className="relative mb-14 flex items-end justify-between gap-6 lg:mb-20">
      <div data-reveal>
        <div className="mb-5 flex items-center gap-4">
          <span className="font-display text-2xl leading-none text-amber">{num}</span>
          <span className="h-px w-16 bg-gradient-to-l from-amber to-transparent" />
          <span className="font-mono text-[11px] font-bold tracking-[0.4em] text-muted" dir="ltr">
            {en}
          </span>
        </div>
        <h2 data-title className="font-display text-5xl leading-[1.15] text-fog sm:text-7xl">
          {title}
        </h2>
      </div>
      <span
        className="pointer-events-none hidden select-none pb-2 text-[7rem] font-black leading-none tracking-tight text-transparent lg:block"
        style={{ WebkitTextStroke: "1px rgba(142,163,189,0.16)" }}
        aria-hidden
      >
        {ghost}
      </span>
    </div>
  );
}

/* ================= interactive name (hero) ================= */

/* Each letter lifts, tilts and glows amber as the cursor sweeps across it —
   a travelling wave of light under the pointer. */
function InteractiveWord({ text, delay = 0 }: { text: string; delay?: number }) {
  const wrapRef = useRef<HTMLSpanElement>(null);
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const onMove = (e: React.MouseEvent) => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const wr = wrap.getBoundingClientRect();
    const mx = e.clientX - wr.left;
    letterRefs.current.forEach((el) => {
      if (!el) return;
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
    letterRefs.current.forEach((el) => {
      if (!el) return;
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
            letterRefs.current[i] = el;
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

const HERO_TAGS = ["Branding", "Strategy", "Creative Direction", "AI & Automation", "Digital Marketing", "WebGL"];

export function HeroSection() {
  const ref = useReveal<HTMLElement>(0.1);
  const mag = useMagnetic<HTMLDivElement>(0.2);
  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      ref={ref}
      id="hero"
      data-chapter
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-5 pb-28 pt-32"
    >
      <span className="absolute right-8 top-24 hidden font-mono text-[10px] tracking-[0.5em] text-muted md:block" dir="ltr">
        PORTFOLIO — 2026
      </span>
      <span className="absolute left-10 top-1/3 hidden font-display text-2xl text-teal/40 md:block">+</span>
      <span className="absolute bottom-32 right-1/4 hidden font-display text-3xl text-amber/40 md:block">+</span>

      {/* avatar + role */}
      <div ref={mag.ref} onMouseMove={mag.onMove} onMouseLeave={mag.onLeave} className="magnetic mb-9 flex items-center gap-5" data-reveal>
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
          <p className="mt-1 font-mono text-[10px] tracking-[0.28em] text-teal" dir="ltr">
            CEO · BRAND STRATEGIST · CREATIVE TECHNOLOGIST
          </p>
        </div>
      </div>

      {/* giant interactive name */}
      <h1 className="text-center font-sans text-[19vw] font-black leading-[0.92] tracking-tight text-fog sm:text-[15vw] lg:text-[11.5rem]">
        <InteractiveWord text="ARMAN" delay={100} />
        <br />
        <InteractiveWord text="TEIMOORI" delay={320} />
      </h1>

      {/* persian one-liner */}
      <p className="mt-9 max-w-2xl text-center text-lg leading-8 text-fog/85 sm:text-xl" data-reveal style={{ ["--d" as string]: "200ms" }}>
        بنیان‌گذار و مدیرعامل <span className="font-bold text-amber">Bight Branding Agency</span> — برندها را با
        استراتژی، طراحی و تکنولوژی می‌سازم؛ جایی که <span className="text-teal">هوش مصنوعی</span> و{" "}
        <span className="text-teal">WebGL</span> به خدمت هویت برند درمی‌آیند.
      </p>

      {/* keyword chips */}
      <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5" data-reveal style={{ ["--d" as string]: "320ms" }}>
        {HERO_TAGS.map((t) => (
          <span
            key={t}
            data-hover
            className="group border border-line bg-panel/40 px-4 py-1.5 font-mono text-xs tracking-widest text-muted backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-amber/70 hover:text-amber"
          >
            {t}
          </span>
        ))}
      </div>

      {/* CTA */}
      <div className="mt-11 flex flex-wrap items-center justify-center gap-4" data-reveal style={{ ["--d" as string]: "440ms" }}>
        <button
          data-hover
          onClick={() => go("works")}
          className="group relative overflow-hidden border border-amber bg-amber px-8 py-4 font-bold text-ink transition-colors duration-300"
        >
          <span className="absolute inset-0 translate-y-full bg-gradient-to-l from-coral to-amber transition-transform duration-400 ease-out group-hover:translate-y-0" />
          <span className="relative z-10">مشاهده پروژه‌ها</span>
        </button>
        <button
          data-hover
          onClick={() => go("contact")}
          className="border border-line px-8 py-4 font-bold text-fog transition-all duration-300 hover:border-teal hover:text-teal"
        >
          شروع همکاری
        </button>
      </div>

      {/* scroll cue */}
      <button
        data-hover
        onClick={() => go("about")}
        className="absolute bottom-9 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3 text-muted transition-colors hover:text-amber"
      >
        <span className="text-xs font-bold">اسکرول کنید؛ سفر شروع می‌شود</span>
        <span className="block h-12 w-px overflow-hidden bg-line">
          <span className="scroll-line block h-full w-full bg-gradient-to-b from-amber to-teal" />
        </span>
      </button>
    </section>
  );
}

/* ================= cinematic chapter break ================= */

export function Chapter({
  id,
  num,
  title,
  en,
  l1,
  l2,
}: {
  id: string;
  num: string;
  title: string;
  en: string;
  l1: string;
  l2: string;
}) {
  const ref = useReveal<HTMLElement>(0.15);
  return (
    <section ref={ref} id={id} data-chapter className="relative flex min-h-screen items-center justify-center overflow-hidden px-5">
      <span className="absolute right-8 top-24 hidden font-mono text-[10px] tracking-[0.5em] text-muted md:block" dir="ltr">
        CHAPTER {num} — {en}
      </span>
      <span className="absolute left-10 top-1/3 hidden font-display text-2xl text-teal/40 md:block">+</span>
      <span className="absolute bottom-28 right-1/4 hidden font-display text-3xl text-amber/40 md:block">+</span>

      <div className="text-center">
        <p className="mb-6 overflow-hidden">
          <span className="line-mask inline-block">
            <span className="line-in font-mono text-xs tracking-[0.6em] text-teal" dir="ltr">
              {en}
            </span>
          </span>
        </p>
        <h2 data-title data-drift className="font-display text-[24vw] leading-[0.95] text-fog sm:text-[19vw] lg:text-[15rem]">
          {title}
        </h2>
        <div data-reveal className="mt-8 space-y-1.5 text-lg text-fog/85 sm:text-2xl">
          <span className="line-mask block">
            <span className="line-in block">{l1}</span>
          </span>
          <span className="line-mask block">
            <span className="line-in block text-muted">{l2}</span>
          </span>
        </div>
      </div>
    </section>
  );
}

/* ================= about ================= */

function Stat({ n, suffix, label, i }: { n: number; suffix?: string; label: string; i: number }) {
  const { ref, val } = useCounter(n);
  return (
    <div
      data-hover
      data-reveal="scale"
      style={{ ["--d" as string]: `${i * 110}ms` }}
      className="group relative border border-line bg-panel/40 p-6 transition-all duration-500 hover:-translate-y-2 hover:border-amber/60 hover:bg-panel/80 hover:shadow-[0_18px_50px_-18px_rgba(242,163,60,0.35)]"
    >
      <span className="absolute left-4 top-4 font-display text-sm text-line transition-colors group-hover:text-amber/60">
        {fa(i + 1).padStart(2, "۰")}
      </span>
      <div className="font-display text-5xl text-fog transition-colors duration-300 group-hover:text-amber">
        <span ref={ref}>{fa(val)}</span>
        <span className="text-amber">{suffix}</span>
      </div>
      <p className="mt-2 text-sm text-muted">{label}</p>
    </div>
  );
}

const MILESTONES = [
  { y: "۱۳۹۷", t: "شروع مسیر", d: "ورود به دنیای طراحی و برندینگ؛ از ایده تا اجرای اولین پروژه‌های هویت بصری." },
  { y: "۱۴۰۰", t: "تأسیس Bight", d: "راه‌اندازی Bight Branding Agency و مدیریت پروژه‌های برند از استراتژی تا اجرا." },
  { y: "۱۴۰۴", t: "مرز تکنولوژی", d: "تلفیق هوش مصنوعی، سه‌بعدی و WebGL برای خلق تجربه‌های دیجیتال متفاوت." },
];

export function About() {
  const ref = useReveal();
  return (
    <section id="about" className="relative py-28 lg:py-36">
      <div ref={ref} className="mx-auto max-w-7xl px-5 lg:px-10">
        <SectionHead num="۰۲" title="دربارهٔ آرمان" en="ABOUT ME" ghost="BIO" />
        <div className="grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <div>
            <p className="text-lg leading-9 text-fog/90" data-reveal>
              من <span className="font-bold text-amber">آرمان تیموری</span>، بنیان‌گذار و مدیرعامل آژانس برندینگ{" "}
              <span className="font-bold text-teal">Bight Branding Agency</span> هستم. تمرکز اصلی من بر طراحی هویت
              برند، استراتژی کسب‌وکار، تبلیغات خلاق، بازاریابی دیجیتال و استفاده از هوش مصنوعی برای توسعهٔ برندهاست.
              طی سال‌های فعالیت، پروژه‌های متنوعی را از مرحلهٔ ایده تا اجرا مدیریت کرده‌ام.
            </p>
            <p className="mt-6 leading-8 text-muted" data-reveal style={{ ["--d" as string]: "140ms" }}>
              باور دارم برندهای قدرتمند تنها با طراحی زیبا ساخته نمی‌شوند؛ بلکه ترکیبی از{" "}
              <span className="text-fog">استراتژی، تجربهٔ کاربری، تکنولوژی و خلاقیت</span> هستند. علاقه‌مندم مرز میان
              طراحی، برنامه‌نویسی، سه‌بعدی، WebGL و هوش مصنوعی را از بین ببرم و تجربه‌های دیجیتال متفاوت خلق کنم.
            </p>

            <div className="mt-12 border-r border-line pr-6">
              {MILESTONES.map((m, i) => (
                <div key={m.y} data-reveal style={{ ["--d" as string]: `${i * 140}ms` }} className="group relative pb-8 last:pb-0">
                  <span className="absolute -right-[29px] top-1.5 h-3 w-3 rotate-45 border-2 border-amber bg-ink transition-all duration-300 group-hover:rotate-[135deg] group-hover:bg-amber" />
                  <div className="flex flex-wrap items-baseline gap-3">
                    <span className="font-display text-2xl text-amber">{m.y}</span>
                    <span className="font-bold text-fog">{m.t}</span>
                  </div>
                  <p className="mt-1.5 text-sm leading-7 text-muted">{m.d}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="grid grid-cols-3 gap-4">
              <Stat n={8} suffix="+" label="سال تجربه" i={0} />
              <Stat n={120} suffix="+" label="پروژهٔ تکمیل‌شده" i={1} />
              <Stat n={70} suffix="+" label="مشتری راضی" i={2} />
            </div>

            <div data-reveal style={{ ["--d" as string]: "300ms" }} className="relative mt-6 overflow-hidden border border-line bg-gradient-to-l from-panel/80 to-abyss/60 p-7">
              <svg className="spin-slow absolute -left-8 -top-8 h-32 w-32 text-teal/15" viewBox="0 0 100 100" fill="none">
                <circle cx="50" cy="50" r="46" stroke="currentColor" strokeDasharray="4 6" />
              </svg>
              <p className="font-display text-3xl leading-relaxed text-fog">
                «برند قدرتمند ترکیبی است از استراتژی، تجربه، تکنولوژی و{" "}
                <span className="text-amber">خلاقیت</span> — نه فقط یک طرح زیبا.»
              </p>
              <p className="mt-4 font-mono text-xs tracking-widest text-muted" dir="ltr">
                — ARMAN TEIMOORI · BIGHT
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================= skills ================= */

const SKILLS = [
  { name: "Brand Strategy", tag: "طراحی استراتژی برند و جایگاه‌یابی بازار", pct: 98, c: "from-amber to-coral" },
  { name: "Creative Direction", tag: "هدایت خلاق پروژه‌های تبلیغاتی و هویت بصری", pct: 96, c: "from-teal to-sky" },
  { name: "Adobe Creative Suite", tag: "Photoshop، Illustrator، After Effects، Premiere Pro، Audition", pct: 95, c: "from-sky to-teal" },
  { name: "Digital Marketing", tag: "تبلیغات، سئو، شبکه‌های اجتماعی و رشد برند", pct: 94, c: "from-coral to-amber" },
  { name: "AI & Automation", tag: "هوش مصنوعی در تولید محتوا، طراحی و اتوماسیون", pct: 92, c: "from-amber to-teal" },
  { name: "WebGL & Interactive", tag: "تجربه‌های تعاملی با Three.js و تکنولوژی‌های مدرن", pct: 85, c: "from-teal to-coral" },
];

const TOOLS = ["Photoshop", "Illustrator", "After Effects", "Premiere Pro", "Audition", "Figma", "Three.js", "React", "Node.js", "GSAP"];

export function Skills({ onEnergy }: { onEnergy: (v: number) => void }) {
  const ref = useReveal();
  return (
    <section id="skills" className="relative py-28 lg:py-36">
      <div ref={ref} className="mx-auto max-w-7xl px-5 lg:px-10">
        <SectionHead num="۰۳" title="مهارت‌های من" en="MY SKILLS" ghost="SKILLS" />
        <p className="-mt-8 mb-12 max-w-2xl leading-8 text-muted lg:-mt-12" data-reveal>
          روی هر ردیف مکث کنید؛ ستاره‌های صحنهٔ سه‌بعدی پشت صفحه هم با شما همراه می‌شوند و Bloom
          صحنه قوی‌تر می‌شود:
        </p>
        <div className="space-y-3">
          {SKILLS.map((s, i) => (
            <div
              key={s.name}
              data-reveal
              data-hover
              onMouseEnter={() => onEnergy(1)}
              onMouseLeave={() => onEnergy(0)}
              style={{ ["--d" as string]: `${i * 90}ms` }}
              className="group grid items-center gap-x-8 gap-y-3 border border-line/70 bg-panel/30 px-6 py-5 transition-all duration-500 hover:border-coral/50 hover:bg-panel/70 hover:pr-8 md:grid-cols-[2.4rem_1fr_16rem_4.5rem]"
            >
              <span className="font-display text-xl text-line transition-colors duration-300 group-hover:text-coral">
                {fa(i + 1).padStart(2, "۰")}
              </span>
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-lg font-extrabold text-fog transition-transform duration-300 group-hover:-translate-x-1.5" dir="ltr">
                    {s.name}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-6 text-muted">{s.tag}</p>
                <div className="skill-wrap mt-3">
                  <div className="h-[5px] overflow-hidden bg-line/60">
                    <div className={`skill-fill h-full bg-gradient-to-l ${s.c}`} style={{ width: `${s.pct}%` }} />
                  </div>
                </div>
              </div>
              <div className="hidden h-[5px] overflow-hidden bg-line/60 md:block">
                <div className="skill-wrap h-full">
                  <div className={`skill-fill h-full bg-gradient-to-l ${s.c}`} style={{ width: `${s.pct}%` }} />
                </div>
              </div>
              <span className="font-display text-3xl text-muted transition-all duration-300 group-hover:scale-110 group-hover:text-coral">
                {fa(s.pct)}٪
              </span>
            </div>
          ))}
        </div>

        <div className="mt-14" data-reveal>
          <p className="mb-5 text-sm font-bold text-muted">جعبه‌ابزار روزانه</p>
          <div className="flex flex-wrap gap-2.5">
            {TOOLS.map((t, i) => (
              <span
                key={t}
                data-hover
                style={{ ["--d" as string]: `${i * 40}ms` }}
                className="group relative overflow-hidden border border-line px-4 py-2 text-sm text-muted transition-all duration-300 hover:-translate-y-1 hover:text-ink"
              >
                <span className="absolute inset-0 translate-y-full bg-gradient-to-l from-amber to-coral transition-transform duration-300 ease-out group-hover:translate-y-0" />
                <span className="relative z-10 font-mono tracking-wider">{t}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================= projects ================= */

const PROJECTS = [
  {
    t: "Bight Branding Agency",
    tag: "Brand Identity",
    d: "طراحی هویت برند و استراتژی تبلیغاتی برای کسب‌وکارها.",
    img: "https://image.qwenlm.ai/generated-images/741f4d28-9d08-45fb-8645-cec59b4f07b3/_result.png",
    g: "linear-gradient(135deg,#f2a33c 0%,#ff6f61 60%,#a13a2f 100%)",
    big: true,
  },
  {
    t: "Zahedan Marketplace Platform",
    tag: "E-Commerce",
    d: "پلتفرم آنلاین برای توسعهٔ فروش کسب‌وکارهای چهارراه رسولی زاهدان.",
    img: "https://image.qwenlm.ai/generated-images/1825c5ef-0362-4cad-9628-f8668228c0c8/_result.png",
    g: "linear-gradient(135deg,#2cc9ae 0%,#4fb8ff 70%,#1c5f8a 100%)",
  },
  {
    t: "AI Creative Lab",
    tag: "Artificial Intelligence",
    d: "توسعهٔ راهکارهای مبتنی بر هوش مصنوعی برای تولید محتوا و برندینگ.",
    img: "https://image.qwenlm.ai/generated-images/30a342ea-5987-4ff5-ac70-a774047fd4c1/_result.png",
    g: "linear-gradient(135deg,#ff6f61 0%,#f2a33c 65%,#8a5a1c 100%)",
  },
  {
    t: "Interactive Portfolio",
    tag: "WebGL Experience",
    d: "طراحی وب‌سایت شخصی سه‌بعدی و تعاملی با Three.js.",
    img: "https://image.qwenlm.ai/generated-images/643ef2d0-df9d-4268-95a2-b535300fb56e/_result.png",
    g: "linear-gradient(135deg,#4fb8ff 0%,#2cc9ae 60%,#0f5f52 100%)",
    big: true,
  },
];

function ProjectCard({ p, i }: { p: (typeof PROJECTS)[number]; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = ((e.clientX - r.left) / r.width) * 100;
    const py = ((e.clientY - r.top) / r.height) * 100;
    el.style.transform = `perspective(1000px) rotateX(${(py - 50) / -9}deg) rotateY(${(px - 50) / 9}deg) translateY(-6px)`;
    el.style.setProperty("--gx", `${px}%`);
    el.style.setProperty("--gy", `${py}%`);
  };
  const onLeave = () => {
    const el = ref.current;
    if (el) el.style.transform = "";
  };
  return (
    <div data-reveal="scale" style={{ ["--d" as string]: `${i * 120}ms` }} className={p.big ? "md:col-span-2" : ""}>
      <div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        data-cursor="مشاهده"
        className="tilt group relative overflow-hidden border border-line bg-panel/40"
      >
        <div className="relative h-60 overflow-hidden sm:h-72" style={{ background: p.g }}>
          <div className="absolute inset-0" style={{ background: p.g, opacity: ready ? 0 : 1 }} />
          <img
            src={p.img}
            alt={p.t}
            loading="lazy"
            onLoad={() => setReady(true)}
            onError={() => setReady(true)}
            className="h-full w-full object-cover opacity-0 transition-all duration-700 ease-out group-hover:rotate-1 group-hover:scale-110"
            style={{ opacity: ready ? 1 : 0 }}
          />
          <span className="absolute -bottom-7 left-3 select-none font-display text-[9rem] leading-none text-ink/25 transition-transform duration-700 group-hover:-translate-y-3">
            {fa(i + 1).padStart(2, "۰")}
          </span>
          <span className="absolute right-4 top-4 border border-ink/30 bg-ink/40 px-3 py-1 font-mono text-[10px] tracking-widest text-fog backdrop-blur-sm" dir="ltr">
            {p.tag}
          </span>
          <div
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            style={{ background: "radial-gradient(22rem 22rem at var(--gx,50%) var(--gy,50%), rgba(7,13,22,0.55), transparent 60%)" }}
          />
        </div>
        <div className="flex items-start justify-between gap-4 p-6">
          <div>
            <h3 className="font-sans text-2xl font-black text-fog transition-colors duration-300 group-hover:text-amber" dir="ltr">
              {p.t}
            </h3>
            <p className="mt-2 max-w-lg text-sm leading-7 text-muted">{p.d}</p>
          </div>
          <span className="u-link mt-2 shrink-0 text-sm font-bold text-teal">کیس‌استادی</span>
        </div>
      </div>
    </div>
  );
}

export function Projects() {
  const ref = useReveal();
  return (
    <section id="works" className="relative py-28 lg:py-36">
      <div ref={ref} className="mx-auto max-w-7xl px-5 lg:px-10">
        <SectionHead num="۰۴" title="پروژه‌های برگزیده" en="SELECTED WORK" ghost="WORKS" />
        <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
          {PROJECTS.map((p, i) => (
            <ProjectCard key={p.t} p={p} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================= agency (business) ================= */

const SERVICES = [
  {
    t: "هویت برند و استراتژی",
    d: "طراحی هویت بصری یکپارچه و تدوین استراتژی برند و جایگاه‌یابی بازار؛ از لوگو تا سیستم کامل برند.",
    tags: ["Brand Identity", "Strategy", "Positioning"],
  },
  {
    t: "تبلیغات خلاق",
    d: "هدایت خلاق کمپین‌های تبلیغاتی و ساخت محتوایی که برند شما را در ذهن مخاطب ماندگار می‌کند.",
    tags: ["Creative Direction", "Campaign", "Content"],
  },
  {
    t: "بازاریابی دیجیتال",
    d: "تبلیغات آنلاین، سئو، شبکه‌های اجتماعی و استراتژی رشد برای توسعهٔ پایدار برند شما.",
    tags: ["SEO", "Social Media", "Growth"],
  },
  {
    t: "راهکارهای هوش مصنوعی",
    d: "استفاده از هوش مصنوعی در تولید محتوا، طراحی و اتوماسیون فرایندهای برندینگ.",
    tags: ["AI", "Automation", "Content Gen"],
  },
  {
    t: "تجربه‌های تعاملی و سه‌بعدی",
    d: "طراحی وب‌سایت‌ها و تجربه‌های تعاملی با Three.js و WebGL که برند شما را متمایز می‌کنند.",
    tags: ["WebGL", "Three.js", "Interactive"],
  },
];

const WHY = [
  "نگاه استراتژیک؛ برند فقط زیبایی نیست، جایگاه است",
  "تلفیق هنر، تکنولوژی و هوش مصنوعی",
  "اجرای کامل از ایده تا تحویل نهایی",
  "همراهی بلندمدت با برندها، نه پروژهٔ یک‌باره",
];

export function Business({ onEnergy }: { onEnergy: (v: number) => void }) {
  const ref = useReveal();
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="business" className="relative py-28 lg:py-36">
      <div ref={ref} className="mx-auto max-w-7xl px-5 lg:px-10">
        <SectionHead num="۰۵" title="آژانس برندینگ Bight" en="THE AGENCY" ghost="BIGHT" />
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <div data-reveal className="relative overflow-hidden border border-line bg-panel/40 p-8">
              <div className="mb-6 flex items-center gap-4">
                <svg viewBox="0 0 44 44" className="h-12 w-12">
                  <polygon points="22,3 41,14 41,30 22,41 3,30 3,14" fill="rgba(79,184,255,0.12)" stroke="#4fb8ff" strokeWidth="1.6" />
                  <polygon points="22,13 32,19 32,27 22,33 12,27 12,19" fill="none" stroke="#f2a33c" strokeWidth="1.2" />
                </svg>
                <div>
                  <h3 className="font-sans text-3xl font-black text-fog">
                    Bight <span className="text-sky">Branding</span>
                  </h3>
                  <p className="font-mono text-[10px] tracking-[0.3em] text-muted" dir="ltr">
                    BRANDING AGENCY
                  </p>
                </div>
              </div>
              <p className="leading-8 text-muted">
                در <span className="font-bold text-fog">Bight Branding Agency</span> ما برندها را از صفر می‌سازیم؛
                از استراتژی و جایگاه‌یابی تا هویت بصری، تبلیغات خلاق و حضور دیجیتال. باور ما این است که برند
                قدرتمند، ترکیب استراتژی، تجربهٔ کاربری، تکنولوژی و خلاقیت است — و با هوش مصنوعی و تجربه‌های
                تعاملی، این ترکیب را به سطح تازه‌ای می‌بریم.
              </p>
              <div className="mt-7 grid grid-cols-2 gap-px bg-line/70">
                {[
                  ["۱۲۰+", "پروژهٔ برند"],
                  ["۷۰+", "مشتری فعال"],
                  ["۸+", "سال تجربه"],
                  ["AI", "رویکرد آینده"],
                ].map(([v, l]) => (
                  <div key={l} className="bg-abyss/90 p-4 transition-colors duration-300 hover:bg-panel">
                    <div className="font-display text-3xl text-sky">{v}</div>
                    <div className="mt-1 text-xs text-muted">{l}</div>
                  </div>
                ))}
              </div>
            </div>

            <ul className="mt-8 space-y-4">
              {WHY.map((w, i) => (
                <li key={w} data-reveal style={{ ["--d" as string]: `${i * 100}ms` }} className="group flex items-start gap-3.5">
                  <span className="mt-1 grid h-6 w-6 shrink-0 place-items-center border border-teal/50 text-teal transition-all duration-300 group-hover:rotate-12 group-hover:bg-teal group-hover:text-ink">
                    <Check className="h-3.5 w-3.5" strokeWidth={3} />
                  </span>
                  <span className="leading-7 text-fog/85">{w}</span>
                </li>
              ))}
            </ul>
          </div>

          <div data-reveal="left">
            <p className="mb-7 text-sm font-bold text-muted">خدمات آژانس — روی هرکدام کلیک کنید</p>
            <div className="border-t border-line">
              {SERVICES.map((s, i) => {
                const isOpen = open === i;
                return (
                  <div key={s.t} className="border-b border-line" onMouseEnter={() => onEnergy(isOpen ? 0.5 : 1)} onMouseLeave={() => onEnergy(0)}>
                    <button
                      data-hover
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="group flex w-full items-center gap-5 py-6 text-right transition-all duration-300 hover:pr-3"
                    >
                      <span className={`font-display text-2xl transition-colors ${isOpen ? "text-sky" : "text-line group-hover:text-sky/70"}`}>
                        {fa(i + 1).padStart(2, "۰")}
                      </span>
                      <span className={`flex-1 font-display text-2xl leading-snug transition-all duration-300 sm:text-3xl ${isOpen ? "text-fog" : "text-muted group-hover:text-fog"}`}>
                        {s.t}
                      </span>
                      <span className={`grid h-10 w-10 shrink-0 place-items-center border transition-all duration-500 ${isOpen ? "rotate-45 border-sky bg-sky text-ink" : "border-line text-muted group-hover:border-sky group-hover:text-sky"}`}>
                        <Plus className="h-5 w-5" />
                      </span>
                    </button>
                    <div className={`acc-body ${isOpen ? "open" : ""}`}>
                      <div>
                        <div className="pb-7 pr-[3.4rem]">
                          <p className="max-w-xl leading-8 text-muted">{s.d}</p>
                          <div className="mt-4 flex flex-wrap gap-2">
                            {s.tags.map((t) => (
                              <span key={t} className="border border-line px-2.5 py-1 font-mono text-[11px] text-sky/80">
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================= contact ================= */

const SOCIALS = [
  { icon: Github, label: "GitHub", href: "https://github.com/armant1372" },
  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/arman-teimoori/" },
  { icon: Send, label: "Telegram", href: "https://t.me/ArmanTeimoori" },
];

export function Contact({ onEnergy }: { onEnergy: (v: number) => void }) {
  const ref = useReveal();
  const mag = useMagnetic<HTMLAnchorElement>(0.25);
  return (
    <section id="contact" className="relative pb-14 pt-10 lg:pt-16">
      <div ref={ref} className="mx-auto max-w-7xl px-5 lg:px-10">
        <div className="relative overflow-hidden border border-line bg-panel/20 px-7 py-16 text-center backdrop-blur-[2px] sm:py-24" data-reveal>
          <svg className="spin-slower absolute -right-16 -top-16 h-64 w-64 text-amber/10" viewBox="0 0 100 100" fill="none">
            <circle cx="50" cy="50" r="46" stroke="currentColor" strokeWidth="0.8" strokeDasharray="2 6" />
          </svg>
          <svg className="spin-slow absolute -bottom-20 -left-20 h-72 w-72 text-teal/10" viewBox="0 0 100 100" fill="none">
            <circle cx="50" cy="50" r="46" stroke="currentColor" strokeWidth="0.8" strokeDasharray="10 8" />
          </svg>
          <p className="mb-4 font-mono text-xs tracking-[0.5em] text-teal" dir="ltr">
            LET&apos;S BUILD YOUR BRAND
          </p>
          <h2 data-title className="font-display text-4xl leading-[1.3] text-fog sm:text-6xl lg:text-7xl">
            بیایید برند شما را بسازیم
          </h2>
          <p className="mx-auto mt-6 max-w-xl leading-8 text-muted">
            یک ایده، یک برند نوپا، یا یک کسب‌وکارِ آمادهٔ رشد؟ از استراتژی تا اجرا، همراه شماییم.
            معمولاً در کمتر از ۲۴ ساعت پاسخ می‌دهم.
          </p>
          <a
            href="mailto:elite.1372@gmail.com"
            data-cursor="سلام!"
            data-hover
            ref={mag.ref}
            onMouseMove={mag.onMove}
            onMouseLeave={() => {
              mag.onLeave();
              onEnergy(0);
            }}
            onMouseEnter={() => onEnergy(1)}
            className="magnetic group mt-10 inline-block"
          >
            <span dir="ltr" className="flex items-center gap-3 font-sans text-2xl font-black text-fog transition-all duration-300 group-hover:tracking-wide group-hover:text-amber sm:text-4xl">
              <Mail className="h-7 w-7 text-amber" />
              elite.1372@gmail.com
            </span>
            <span className="mx-auto mt-4 block h-px w-full max-w-md bg-gradient-to-l from-amber via-coral to-teal transition-transform duration-500 group-hover:scale-x-110" />
          </a>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
            {SOCIALS.map((s, i) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                data-hover
                title={s.label}
                style={{ ["--d" as string]: `${i * 70}ms` }}
                className="group flex items-center gap-2.5 border border-line px-5 py-3 text-muted transition-all duration-300 hover:-translate-y-1.5 hover:border-amber hover:text-amber hover:shadow-[0_14px_36px_-12px_rgba(242,163,60,0.5)]"
              >
                <s.icon className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
                <span className="text-sm font-bold">{s.label}</span>
              </a>
            ))}
          </div>
        </div>

        <footer className="mt-16 flex flex-col items-center justify-between gap-6 border-t border-line pt-8 pb-16 text-sm text-muted sm:flex-row">
          <p dir="ltr">
            Designed &amp; Developed by <span className="font-bold text-amber">Arman Teimoori</span> © 2026
          </p>
          <button
            data-hover
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group flex items-center gap-2.5 font-bold text-fog transition-colors hover:text-amber"
          >
            بازگشت به افق
            <span className="grid h-10 w-10 place-items-center border border-line transition-all duration-300 group-hover:-translate-y-1 group-hover:border-amber">
              <ArrowUp className="h-4 w-4" />
            </span>
          </button>
        </footer>
      </div>
    </section>
  );
}
