import { useEffect, useRef, useState } from "react";
import {
  Github,
  Instagram,
  Linkedin,
  Send,
  Twitter,
  ArrowUp,
  Plus,
  Check,
  Sparkles,
} from "lucide-react";
import { fa, useCounter, useMagnetic, useReveal, useScramble, useTilt } from "../hooks";

/* ================= shared ================= */

function SectionHead({
  num,
  title,
  en,
  ghost,
}: {
  num: string;
  title: string;
  en: string;
  ghost: string;
}) {
  return (
    <div className="relative mb-14 flex items-end justify-between gap-6 lg:mb-20">
      <div data-reveal>
        <div className="mb-5 flex items-center gap-4">
          <span className="font-display text-2xl leading-none text-amber">{num}</span>
          <span className="h-px w-16 bg-gradient-to-l from-amber to-transparent" />
          <span className="text-[11px] font-bold tracking-[0.4em] text-muted">{en}</span>
        </div>
        <h2 className="mask-line font-display text-5xl leading-[1.15] text-fog sm:text-7xl">
          <span>{title}</span>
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

/* ================= hero ================= */

const WORDS = ["تجربه‌های سه‌بعدی", "انیمیشن‌های اسکرول", "فروشگاه‌های آنلاین", "داشبوردهای زنده"];

function Rotator() {
  const [i, setI] = useState(0);
  const [leaving, setLeaving] = useState(false);
  useEffect(() => {
    const id = window.setInterval(() => {
      setLeaving(true);
      window.setTimeout(() => {
        setI((v) => (v + 1) % WORDS.length);
        setLeaving(false);
      }, 420);
    }, 2600);
    return () => window.clearInterval(id);
  }, []);
  return (
    <span className="inline-block overflow-hidden align-bottom">
      <span
        className="inline-block text-amber transition-all duration-500 ease-out"
        style={{
          transform: leaving ? "translateY(110%)" : "translateY(0)",
          opacity: leaving ? 0 : 1,
        }}
      >
        {WORDS[i]}
      </span>
    </span>
  );
}

const CHIPS = ["WebGL", "Three.js", "React", "Node.js", "GLSL", "GSAP"];

function CTAButton({
  children,
  primary,
  onClick,
}: {
  children: React.ReactNode;
  primary?: boolean;
  onClick: () => void;
}) {
  const mag = useMagnetic<HTMLButtonElement>(0.3);
  return (
    <button
      {...mag}
      onClick={onClick}
      data-hover
      className={`magnetic group relative overflow-hidden px-8 py-4 font-bold transition-colors duration-300 ${
        primary
          ? "bg-amber text-ink hover:text-ink"
          : "border border-line text-fog hover:border-teal hover:text-teal"
      }`}
    >
      {primary && (
        <span className="absolute inset-0 translate-y-full bg-gradient-to-l from-amber to-coral transition-transform duration-400 ease-out group-hover:translate-y-0" />
      )}
      <span className="relative z-10 flex items-center gap-2.5">
        {children}
        <Sparkles className="h-4 w-4 transition-transform duration-500 group-hover:rotate-90 group-hover:scale-125" />
      </span>
    </button>
  );
}

export function Hero({ onEnergy }: { onEnergy: (v: number) => void }) {
  const ref = useReveal();
  const name = useScramble("آرمان راد", 1500);
  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="hero" data-id="hero" data-accent="#f2a33c" className="relative min-h-screen">
      <div ref={ref} className="mx-auto grid min-h-screen max-w-7xl items-center gap-10 px-5 pb-28 pt-36 lg:grid-cols-[1.15fr_0.85fr] lg:px-10">
        <div>
          <div className="is-in mb-7 flex flex-wrap items-center gap-4" data-reveal>
            <span className="flex items-center gap-2.5 border border-teal/40 bg-teal/5 px-4 py-2 text-sm font-bold text-teal">
              <span className="blink h-2 w-2 rounded-full bg-teal" />
              آماده پروژه‌های جدید
            </span>
            <span className="text-sm text-muted">تهران — همکاری ریموت با تیم‌های سراسر جهان</span>
          </div>

          <p className="is-in mb-3 text-lg text-muted" data-reveal style={{ ["--d" as string]: "120ms" }}>
            سلام، من هستم
          </p>

          <h1 className="font-display text-[4.2rem] leading-[1.02] text-fog sm:text-[7rem] lg:text-[8.5rem]">
            <span dir="rtl" className="inline-block min-w-[6ch]">
              {name || " "}
            </span>
            <span className="block">
              <span className="text-amber">.</span>
            </span>
          </h1>

          <p className="mt-2 max-w-xl text-xl font-medium text-fog/90 sm:text-2xl" data-reveal style={{ ["--d" as string]: "200ms" }}>
            توسعه‌دهنده وب سه‌بعدی؛ من <Rotator /> می‌سازم.
          </p>

          <p className="mt-6 max-w-xl leading-8 text-muted" data-reveal style={{ ["--d" as string]: "280ms" }}>
            هفت سال است که کد و هنر را ترکیب می‌کنم تا وب‌سایت‌هایی بسازم که فقط دیده
            نمی‌شوند؛ لمس می‌شوند. با Three.js و WebGL، مرورگر را به یک صحنه سه‌بعدی
            زنده تبدیل می‌کنم که با هر اسکرول و هر حرکت موس، نفس می‌کشد.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4" data-reveal style={{ ["--d" as string]: "360ms" }}>
            <CTAButton primary onClick={() => go("work")}>
              دیدن پروژه‌ها
            </CTAButton>
            <CTAButton onClick={() => go("contact")}>شروع همکاری</CTAButton>
          </div>

          <div className="mt-10 flex flex-wrap gap-2.5" data-reveal style={{ ["--d" as string]: "440ms" }}>
            {CHIPS.map((c) => (
              <span
                key={c}
                data-hover
                onMouseEnter={() => onEnergy(1)}
                onMouseLeave={() => onEnergy(0)}
                className="group border border-line bg-panel/50 px-3.5 py-1.5 font-mono text-xs tracking-widest text-muted transition-all duration-300 hover:-translate-y-1 hover:border-amber/70 hover:text-amber"
              >
                {c}
              </span>
            ))}
          </div>
        </div>

        {/* decorative orbital composition */}
        <div className="relative hidden h-[520px] items-center justify-center lg:flex" aria-hidden>
          <svg className="spin-slow absolute h-[440px] w-[440px] text-teal/35" viewBox="0 0 200 200" fill="none">
            <circle cx="100" cy="100" r="96" stroke="currentColor" strokeWidth="0.6" strokeDasharray="3 7" />
            <circle cx="100" cy="4" r="3.4" fill="#f2a33c" />
          </svg>
          <svg className="spin-slower absolute h-[330px] w-[330px] text-amber/30" viewBox="0 0 200 200" fill="none">
            <circle cx="100" cy="100" r="94" stroke="currentColor" strokeWidth="0.8" strokeDasharray="30 14" />
            <circle cx="194" cy="100" r="2.6" fill="#2cc9ae" />
          </svg>
          <div className="floaty relative">
            <svg viewBox="0 0 120 120" className="h-40 w-40 drop-shadow-[0_0_36px_rgba(242,163,60,0.35)]">
              <defs>
                <linearGradient id="heroGem" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#f2a33c" />
                  <stop offset="1" stopColor="#ff6f61" />
                </linearGradient>
              </defs>
              <polygon points="60,6 112,36 112,84 60,114 8,84 8,36" fill="none" stroke="url(#heroGem)" strokeWidth="2" />
              <polygon points="60,24 96,44 96,78 60,98 24,78 24,44" fill="rgba(44,201,174,0.10)" stroke="#2cc9ae" strokeWidth="1" />
              <polygon points="60,42 80,53 80,71 60,82 40,71 40,53" fill="rgba(242,163,60,0.18)" stroke="#f2a33c" strokeWidth="0.8" />
            </svg>
          </div>
          <span className="absolute right-6 top-10 font-display text-2xl text-teal/50">+</span>
          <span className="absolute bottom-14 left-4 font-display text-3xl text-amber/50">+</span>
        </div>
      </div>

      {/* scroll cue */}
      <button
        data-hover
        onClick={() => go("about")}
        className="absolute bottom-32 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-3 text-muted transition-colors hover:text-amber md:flex"
      >
        <span className="text-xs font-bold text-inherit">اسکرول کنید؛ سفر شروع می‌شود</span>
        <span className="block h-14 w-px overflow-hidden bg-line">
          <span className="scroll-line block h-full w-full bg-gradient-to-b from-amber to-teal" />
        </span>
      </button>

      {/* marquee */}
      <div className="marquee absolute bottom-0 right-0 left-0 overflow-hidden border-y border-line/70 bg-abyss/60 py-4 backdrop-blur-sm">
        <div className="marquee-track flex w-max items-center gap-10 whitespace-nowrap">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-10" aria-hidden={dup === 1}>
              {["طراحی تعاملی", "WebGL", "Three.js", "شیدرنویسی GLSL", "React", "Node.js", "انیمیشن اسکرول", "تجربه کاربری", "گرافیک بی‌درنگ"].map((w) => (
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
  { y: "۱۳۹۶", t: "شروع مسیر", d: "اولین خط کد فرانت‌اند؛ عاشق ساختن چیزهایی شدم که مردم لمس می‌کنند." },
  { y: "۱۳۹۹", t: "ورود به بُعد سوم", d: "Three.js و شیدرنویسی؛ مرورگر برایم به یک صحنه گرافیکی زنده تبدیل شد." },
  { y: "۱۴۰۲", t: "تأسیس استودیو نُوا", d: "همراه با تیمی کوچک، شروع به ساخت تجربه‌های دیجیتال برای برندهای جسور کردیم." },
];

export function About() {
  const ref = useReveal();
  return (
    <section id="about" data-id="about" data-accent="#2cc9ae" className="relative py-28 lg:py-40">
      <div ref={ref} className="mx-auto max-w-7xl px-5 lg:px-10">
        <SectionHead num="۰۱" title="قصهٔ من" en="ABOUT ME" ghost="STORY" />
        <div className="grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <div>
            <p className="text-lg leading-9 text-fog/90" data-reveal>
              از کودکی بین دو دنیا بزرگ شدم: <span className="font-bold text-amber">نقاشی</span> و{" "}
              <span className="font-bold text-teal">کامپیوتر</span>. امروز آن دو را در یک نقطه به هم
              می‌رسانم — جایی که کد، بوم نقاشی من است.
            </p>
            <p className="mt-6 leading-8 text-muted" data-reveal style={{ ["--d" as string]: "120ms" }}>
              تخصص من ساخت وب‌سایت‌ها و اپلیکیشن‌هایی است که «حس» دارند: صحنه‌های سه‌بعدی که با
              اسکرول روایت می‌کنند، ذراتی که به موس پاسخ می‌دهند و رابط‌هایی که هر کلیک‌شان یک
              اتفاق کوچک و لذت‌بخش است. از شیدرهای GLSL تا APIهای مقیاس‌پذیر Node.js، تمام مسیر
              یک محصول دیجیتال را خودم می‌سازم.
            </p>
            <p className="mt-6 leading-8 text-muted" data-reveal style={{ ["--d" as string]: "220ms" }}>
              باور من ساده است: تکنولوژی وقتی ماندگار می‌شود که قصه بگوید. هر پروژه برای من یک
              سفر است — و شما هم‌سفر من.
            </p>

            {/* timeline */}
            <div className="mt-12 space-y-0 border-r border-line pr-6">
              {MILESTONES.map((m, i) => (
                <div
                  key={m.y}
                  data-reveal
                  style={{ ["--d" as string]: `${i * 140}ms` }}
                  className="group relative pb-8 last:pb-0"
                >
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
            <div className="grid grid-cols-2 gap-4">
              <Stat n={7} suffix="+" label="سال تجربه تخصصی" i={0} />
              <Stat n={48} label="پروژه موفق و تحویل‌شده" i={1} />
              <Stat n={21} label="مشتری و برند راضی" i={2} />
              <Stat n={950} suffix="+" label="فنجان قهوه تا امروز" i={3} />
            </div>

            <div
              data-reveal
              style={{ ["--d" as string]: "300ms" }}
              className="relative mt-6 overflow-hidden border border-line bg-gradient-to-l from-panel/80 to-abyss/60 p-7"
            >
              <svg className="spin-slow absolute -left-8 -top-8 h-32 w-32 text-teal/15" viewBox="0 0 100 100" fill="none">
                <circle cx="50" cy="50" r="46" stroke="currentColor" strokeDasharray="4 6" />
              </svg>
              <p className="font-display text-3xl leading-relaxed text-fog">
                «جزئیات، تفاوت بین یک سایت معمولی و یک{" "}
                <span className="text-amber">تجربهٔ فراموش‌نشدنی</span> است.»
              </p>
              <p className="mt-4 text-sm text-muted">— اصل شمارهٔ یک استودیو نُوا</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================= skills ================= */

const SKILLS = [
  { name: "Three.js و WebGL", tag: "گرافیک بی‌درنگ", pct: 95, c: "from-amber to-coral" },
  { name: "React و اکوسیستم آن", tag: "رابط کاربری", pct: 92, c: "from-teal to-sky" },
  { name: "Node.js و بک‌اند", tag: "سرور و API", pct: 90, c: "from-sky to-teal" },
  { name: "TypeScript", tag: "معماری کد", pct: 88, c: "from-coral to-amber" },
  { name: "انیمیشن و GSAP", tag: "موشن دیزاین", pct: 85, c: "from-amber to-teal" },
  { name: "GLSL و شیدرنویسی", tag: "جلوه‌های بصری", pct: 82, c: "from-teal to-coral" },
];

const TOOLS = ["Blender", "Vite", "Next.js", "Tailwind", "Express", "MongoDB", "Figma", "Docker", "WebSocket", "PostgreSQL"];

export function Skills({ onEnergy }: { onEnergy: (v: number) => void }) {
  const ref = useReveal();
  return (
    <section id="skills" data-id="skills" data-accent="#ff6f61" className="relative py-28 lg:py-40">
      <div ref={ref} className="mx-auto max-w-7xl px-5 lg:px-10">
        <SectionHead num="۰۲" title="تخصص‌های من" en="SKILLS" ghost="CRAFT" />
        <p className="-mt-8 mb-12 max-w-2xl leading-8 text-muted lg:-mt-12" data-reveal>
          روی هر ردیف مکث کنید؛ صحنهٔ سه‌بعدی پشت صفحه هم با شما همراه می‌شود. این‌ها ابزارهایی
          هستند که هر روز با آن‌ها نفس می‌کشم:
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
                  <span className="text-lg font-extrabold text-fog transition-transform duration-300 group-hover:-translate-x-1.5">
                    {s.name}
                  </span>
                  <span className="border border-line px-2 py-0.5 text-[11px] text-muted transition-colors group-hover:border-coral/50 group-hover:text-coral">
                    {s.tag}
                  </span>
                </div>
                <div className="skill-wrap mt-3">
                  <div className="h-[5px] overflow-hidden bg-line/60">
                    <div
                      className={`skill-fill h-full bg-gradient-to-l ${s.c}`}
                      style={{ width: `${s.pct}%` }}
                    />
                  </div>
                </div>
              </div>
              <div className="hidden h-[5px] overflow-hidden bg-line/60 md:block">
                <div className="skill-wrap h-full">
                  <div
                    className={`skill-fill h-full bg-gradient-to-l ${s.c}`}
                    style={{ width: `${s.pct}%` }}
                  />
                </div>
              </div>
              <span className="font-display text-3xl text-muted transition-all duration-300 group-hover:scale-110 group-hover:text-coral">
                {fa(s.pct)}٪
              </span>
            </div>
          ))}
        </div>

        <div className="mt-14" data-reveal>
          <p className="mb-5 text-sm font-bold text-muted">و جعبه‌ابزار روزانه</p>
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

/* ================= business ================= */

const SERVICES = [
  {
    t: "وب‌سایت‌های سه‌بعدی تعاملی",
    d: "ساخت تجربه‌های اسکرول‌محور با Three.js و WebGL؛ از لندینگ‌های برندهای لوکس تا گالری‌های مجازی که کاربر در آن‌ها قدم می‌زند.",
    tags: ["Three.js", "WebGL", "Scroll Animation", "GLSL"],
  },
  {
    t: "فروشگاه‌های اینترنتی پرسرعت",
    d: "فروشگاه‌هایی با سرعت بارگذاری زیر دو ثانیه، نمایش سه‌بعدی محصول و مسیر خرید بدون اصطکاک که نرخ تبدیل را واقعاً بالا می‌برد.",
    tags: ["React", "Node.js", "درگاه پرداخت", "SEO"],
  },
  {
    t: "اپلیکیشن‌های وب مقیاس‌پذیر",
    d: "داشبوردهای زنده، پنل‌های مدیریت و SaaS‌هایی که از روز اول برای رشد طراحی شده‌اند؛ از دیتابیس تا آخرین پیکسل رابط کاربری.",
    tags: ["TypeScript", "REST / GraphQL", "WebSocket", "Docker"],
  },
  {
    t: "هویت بصری و موشن",
    d: "لوگوموشن، موشن‌گرافیک و سیستم‌های طراحی که برند شما را در ذهن مخاطب حک می‌کند؛ چون حرکت، زبان مادری اینترنت است.",
    tags: ["برندینگ", "موشن‌گرافیک", "Design System"],
  },
  {
    t: "بهینه‌سازی و سئوی فنی",
    d: "زنده‌کردن سایت‌های کُند: کاهش زمان بارگذاری، بهبود Core Web Vitals و معماری‌ای که گوگل هم عاشقش می‌شود.",
    tags: ["Core Web Vitals", "Performance", "Technical SEO"],
  },
];

const WHY = [
  "تحویل به‌موقع؛ زمان شما سرمایهٔ ماست",
  "کد تمیز و قابل‌نگهداری، نه فقط ظاهر زیبا",
  "پشتیبانی واقعی حتی بعد از تحویل پروژه",
  "گزارش شفاف پیشرفت در هر مرحله از مسیر",
];

export function Business({ onEnergy }: { onEnergy: (v: number) => void }) {
  const ref = useReveal();
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="business" data-id="business" data-accent="#4fb8ff" className="relative py-28 lg:py-40">
      <div ref={ref} className="mx-auto max-w-7xl px-5 lg:px-10">
        <SectionHead num="۰۳" title="کسب‌وکار ما" en="BUSINESS" ghost="STUDIO" />
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <div data-reveal className="relative overflow-hidden border border-line bg-panel/40 p-8">
              <div className="mb-6 flex items-center gap-4">
                <svg viewBox="0 0 44 44" className="h-12 w-12">
                  <polygon points="22,3 41,14 41,30 22,41 3,30 3,14" fill="rgba(79,184,255,0.12)" stroke="#4fb8ff" strokeWidth="1.6" />
                  <polygon points="22,13 32,19 32,27 22,33 12,27 12,19" fill="none" stroke="#f2a33c" strokeWidth="1.2" />
                </svg>
                <div>
                  <h3 className="font-display text-4xl text-fog">
                    استودیو <span className="text-sky">نُوا</span>
                  </h3>
                  <p className="text-xs tracking-[0.3em] text-muted">NOVA DIGITAL STUDIO</p>
                </div>
              </div>
              <p className="leading-8 text-muted">
                نُوا یک استودیوی دیجیتال butik است؛ کوچک، چابک و وسواسی. ما برای برندهایی
                کار می‌کنیم که نمی‌خواهند «یک سایت دیگر» داشته باشند — می‌خواهند{" "}
                <span className="font-bold text-fog">مقصد</span> باشند. هر پروژه را مثل یک
                اثر هنری می‌سازیم، با مهندسی یک محصول جدی.
              </p>
              <div className="mt-7 grid grid-cols-2 gap-px bg-line/70">
                {[
                  ["۹۸٪", "تحویل به‌موقع"],
                  ["۲۴/۷", "پشتیبانی زنده"],
                  ["۴.۹", "امتیاز مشتریان"],
                  ["۱۲", "جایزه طراحی"],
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
            <p className="mb-7 text-sm font-bold text-muted">خدمات ما — روی هرکدام کلیک کنید</p>
            <div className="border-t border-line">
              {SERVICES.map((s, i) => {
                const isOpen = open === i;
                return (
                  <div
                    key={s.t}
                    className="border-b border-line"
                    onMouseEnter={() => onEnergy(isOpen ? 0.6 : 1)}
                    onMouseLeave={() => onEnergy(0)}
                  >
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

/* ================= projects ================= */

const PROJECTS = [
  {
    t: "گالری مجازی «آینه»",
    d: "نمایشگاه آنلاین آثار هنری معاصر؛ بازدیدکننده در یک صحنهٔ سه‌بعدی قدم می‌زند و آثار را از نزدیک می‌بیند.",
    tags: ["Three.js", "WebGL", "React"],
    year: "۱۴۰۴",
    g: "linear-gradient(135deg,#f2a33c 0%,#ff6f61 60%,#a13a2f 100%)",
    big: true,
  },
  {
    t: "فروشگاه «رُخ»",
    d: "فروشگاه مد با اتاق پرو مجازی و نمایش ۳۶۰ درجهٔ محصولات؛ نرخ تبدیل ۲.۴ برابر شد.",
    tags: ["React", "Node.js", "3D Viewer"],
    year: "۱۴۰۳",
    g: "linear-gradient(135deg,#2cc9ae 0%,#4fb8ff 70%,#1c5f8a 100%)",
  },
  {
    t: "داشبورد «تپش»",
    d: "تحلیل زندهٔ داده برای یک استارتاپ سلامت؛ ۵۰ هزار رویداد در ثانیه، بدون یک فریم لگ.",
    tags: ["TypeScript", "WebSocket", "D3"],
    year: "۱۴۰۳",
    g: "linear-gradient(135deg,#ff6f61 0%,#f2a33c 65%,#8a5a1c 100%)",
  },
  {
    t: "تجربهٔ «سیمرغ»",
    d: "روایت اسکرول‌محور برای یک برند گردشگری؛ کوه‌ها با اسکرولِ کاربر بالا می‌آیند.",
    tags: ["GLSL", "GSAP", "Storytelling"],
    year: "۱۴۰۲",
    g: "linear-gradient(135deg,#4fb8ff 0%,#2cc9ae 60%,#0f5f52 100%)",
    big: true,
  },
];

function ProjectCard({ p, i }: { p: (typeof PROJECTS)[number]; i: number }) {
  const tilt = useTilt<HTMLDivElement>(7);
  return (
    <div
      data-reveal="scale"
      style={{ ["--d" as string]: `${i * 120}ms` }}
      className={p.big ? "md:col-span-2" : ""}
    >
      <div
        {...tilt}
        data-cursor="باز کن"
        className="tilt group relative overflow-hidden border border-line bg-panel/40"
      >
        <div
          className="relative h-60 overflow-hidden sm:h-72"
          style={{ background: p.g }}
        >
          {/* geometric art */}
          <svg viewBox="0 0 400 240" className="absolute inset-0 h-full w-full opacity-30 transition-transform duration-700 ease-out group-hover:scale-110 group-hover:rotate-2">
            {i % 2 === 0 ? (
              <>
                <circle cx="300" cy="60" r="110" fill="none" stroke="#07101c" strokeWidth="1.4" />
                <circle cx="300" cy="60" r="70" fill="none" stroke="#07101c" strokeWidth="1" strokeDasharray="6 6" />
                <polygon points="40,220 150,40 260,220" fill="none" stroke="#07101c" strokeWidth="1.6" />
              </>
            ) : (
              <>
                <rect x="40" y="40" width="120" height="120" fill="none" stroke="#07101c" strokeWidth="1.4" transform="rotate(18 100 100)" />
                <rect x="230" y="70" width="90" height="90" fill="none" stroke="#07101c" strokeWidth="1.2" strokeDasharray="5 5" transform="rotate(-12 275 115)" />
                <line x1="0" y1="200" x2="400" y2="150" stroke="#07101c" strokeWidth="1.2" />
              </>
            )}
          </svg>
          <span className="absolute -bottom-7 left-3 select-none font-display text-[9rem] leading-none text-ink/20 transition-transform duration-700 group-hover:-translate-y-3">
            {fa(i + 1).padStart(2, "۰")}
          </span>
          <span className="absolute right-4 top-4 border border-ink/30 bg-ink/30 px-3 py-1 font-display text-lg text-fog backdrop-blur-sm">
            {p.year}
          </span>
          {/* glare following cursor */}
          <div
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            style={{
              background:
                "radial-gradient(22rem 22rem at var(--gx,50%) var(--gy,50%), rgba(7,13,22,0.5), transparent 60%)",
            }}
          />
        </div>
        <div className="flex items-start justify-between gap-4 p-6">
          <div>
            <h3 className="font-display text-3xl text-fog transition-colors duration-300 group-hover:text-amber">
              {p.t}
            </h3>
            <p className="mt-2 max-w-lg text-sm leading-7 text-muted">{p.d}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {p.tags.map((t) => (
                <span key={t} className="border border-line px-2.5 py-1 font-mono text-[11px] text-muted transition-colors duration-300 group-hover:border-amber/50 group-hover:text-amber">
                  {t}
                </span>
              ))}
            </div>
          </div>
          <span className="u-link mt-2 shrink-0 text-sm font-bold text-teal">
            کیس‌استادی
          </span>
        </div>
      </div>
    </div>
  );
}

export function Work() {
  const ref = useReveal();
  return (
    <section id="work" data-id="work" data-accent="#f2a33c" className="relative py-28 lg:py-40">
      <div ref={ref} className="mx-auto max-w-7xl px-5 lg:px-10">
        <SectionHead num="۰۴" title="پروژه‌های برگزیده" en="SELECTED WORK" ghost="WORKS" />
        <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
          {PROJECTS.map((p, i) => (
            <ProjectCard key={p.t} p={p} i={i} />
          ))}
        </div>
        <div data-reveal className="mt-12 text-center">
          <button
            data-hover
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            className="u-link font-display text-2xl text-muted transition-colors hover:text-amber"
          >
            و ده‌ها پروژهٔ دیگر — پروژهٔ بعدی، مال شماست ←
          </button>
        </div>
      </div>
    </section>
  );
}

/* ================= contact ================= */

const SOCIALS = [
  { icon: Github, label: "GitHub", href: "https://github.com" },
  { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com" },
  { icon: Twitter, label: "Twitter / X", href: "https://x.com" },
  { icon: Instagram, label: "Instagram", href: "https://instagram.com" },
  { icon: Send, label: "Telegram", href: "https://t.me" },
];

export function Contact({ onEnergy }: { onEnergy: (v: number) => void }) {
  const ref = useReveal();
  return (
    <section id="contact" data-id="contact" data-accent="#2cc9ae" className="relative pb-14 pt-28 lg:pt-40">
      <div ref={ref} className="mx-auto max-w-7xl px-5 lg:px-10">
        <SectionHead num="۰۵" title="تماس با من" en="CONTACT" ghost="HELLO" />
        <div className="relative overflow-hidden border border-line bg-panel/30 px-7 py-16 text-center sm:py-24" data-reveal>
          <svg className="spin-slower absolute -right-16 -top-16 h-64 w-64 text-amber/10" viewBox="0 0 100 100" fill="none">
            <circle cx="50" cy="50" r="46" stroke="currentColor" strokeWidth="0.8" strokeDasharray="2 6" />
          </svg>
          <svg className="spin-slow absolute -bottom-20 -left-20 h-72 w-72 text-teal/10" viewBox="0 0 100 100" fill="none">
            <circle cx="50" cy="50" r="46" stroke="currentColor" strokeWidth="0.8" strokeDasharray="10 8" />
          </svg>
          <p className="mb-4 text-sm font-bold text-teal">پروژهٔ بعدی شما</p>
          <h2 className="mask-line font-display text-4xl leading-[1.25] text-fog sm:text-6xl lg:text-7xl">
            <span>
              بیایید چیزی بسازیم
              <br />
              که <span className="text-amber">فراموش نمی‌شود</span>
            </span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl leading-8 text-muted">
            یک ایده، یک طرح نیمه‌تمام، یا فقط یک سوال؟ درِ استودیو همیشه باز است.
            معمولاً در کمتر از ۲۴ ساعت جواب می‌دهم.
          </p>
          <a
            href="mailto:hello@armanrad.dev"
            data-cursor="سلام!"
            onMouseEnter={() => onEnergy(1)}
            onMouseLeave={() => onEnergy(0)}
            className="group mt-10 inline-block"
          >
            <span dir="ltr" className="block font-display text-3xl text-fog transition-all duration-300 group-hover:tracking-wider group-hover:text-amber sm:text-5xl">
              hello@armanrad.dev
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
                className="group grid h-13 w-13 place-items-center border border-line p-3.5 text-muted transition-all duration-300 hover:-translate-y-1.5 hover:border-amber hover:text-amber hover:shadow-[0_14px_36px_-12px_rgba(242,163,60,0.5)]"
              >
                <s.icon className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
              </a>
            ))}
          </div>
        </div>

        {/* footer */}
        <footer className="mt-16 flex flex-col items-center justify-between gap-6 border-t border-line pt-8 pb-6 text-sm text-muted sm:flex-row">
          <p>
            © ۱۴۰۴ آرمان راد — ساخته‌شده با <span className="text-amber">Three.js</span>،{" "}
            <span className="text-teal">React</span> و کلی قهوه ☕
          </p>
          <button
            data-hover
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group flex items-center gap-2.5 font-bold text-fog transition-colors hover:text-amber"
          >
            بازگشت به قله
            <span className="grid h-10 w-10 place-items-center border border-line transition-all duration-300 group-hover:-translate-y-1 group-hover:border-amber">
              <ArrowUp className="h-4 w-4" />
            </span>
          </button>
        </footer>
      </div>
    </section>
  );
}
