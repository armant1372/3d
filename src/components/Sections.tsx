import { useState } from "react";
import {
  ArrowUp,
  Check,
  Github,
  Instagram,
  Linkedin,
  Plus,
  Send,
  Twitter,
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

/* ================= chapter (vaalentin style full-screen) ================= */

export function Chapter({
  id,
  num,
  title,
  en,
  l1,
  l2,
  tail,
}: {
  id: string;
  num: string;
  title: string;
  en: string;
  l1: string;
  l2: string;
  tail?: React.ReactNode;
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
          <span data-reveal className="line-mask inline-block">
            <span className="line-in font-mono text-xs tracking-[0.6em] text-teal" dir="ltr">
              {en}
            </span>
          </span>
        </p>
        <h2
          data-title
          data-drift
          className="font-display text-[24vw] leading-[0.95] text-fog sm:text-[19vw] lg:text-[15rem]"
        >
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
        {tail && <div className="mt-10">{tail}</div>}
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
    <section id="about" className="relative py-28 lg:py-36">
      <div ref={ref} className="mx-auto max-w-7xl px-5 lg:px-10">
        <SectionHead num="۰۲" title="قصهٔ من" en="STORY" ghost="ORIGIN" />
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
            <div className="grid grid-cols-2 gap-4">
              <Stat n={7} suffix="+" label="سال تجربه تخصصی" i={0} />
              <Stat n={48} label="پروژه موفق و تحویل‌شده" i={1} />
              <Stat n={21} label="مشتری و برند راضی" i={2} />
              <Stat n={950} suffix="+" label="فنجان قهوه تا امروز" i={3} />
            </div>
            <div data-reveal style={{ ["--d" as string]: "300ms" }} className="relative mt-6 overflow-hidden border border-line bg-gradient-to-l from-panel/80 to-abyss/60 p-7">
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
    <section id="skills" className="relative py-28 lg:py-36">
      <div ref={ref} className="mx-auto max-w-7xl px-5 lg:px-10">
        <SectionHead num="۰۳" title="کیهانِ مهارت‌ها" en="COSMOS OF SKILLS" ghost="SKILLS" />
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
                  <span className="text-lg font-extrabold text-fog transition-transform duration-300 group-hover:-translate-x-1.5">
                    {s.name}
                  </span>
                  <span className="border border-line px-2 py-0.5 text-[11px] text-muted transition-colors group-hover:border-coral/50 group-hover:text-coral">
                    {s.tag}
                  </span>
                </div>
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
    <section id="business" className="relative py-28 lg:py-36">
      <div ref={ref} className="mx-auto max-w-7xl px-5 lg:px-10">
        <SectionHead num="۰۵" title="استودیو نُوا" en="THE STUDIO" ghost="NOVA" />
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
                  <p className="font-mono text-[10px] tracking-[0.3em] text-muted" dir="ltr">
                    NOVA DIGITAL STUDIO
                  </p>
                </div>
              </div>
              <p className="leading-8 text-muted">
                نُوا یک استودیوی دیجیتال butik است؛ کوچک، چابک و وسواسی. ما برای برندهایی کار
                می‌کنیم که نمی‌خواهند «یک سایت دیگر» داشته باشند — می‌خواهند{" "}
                <span className="font-bold text-fog">مقصد</span> باشند. هر پروژه را مثل یک اثر
                هنری می‌سازیم، با مهندسی یک محصول جدی.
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
  { icon: Github, label: "GitHub", href: "https://github.com" },
  { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com" },
  { icon: Twitter, label: "Twitter / X", href: "https://x.com" },
  { icon: Instagram, label: "Instagram", href: "https://instagram.com" },
  { icon: Send, label: "Telegram", href: "https://t.me" },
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
            INFINITY — فصل آخر
          </p>
          <h2 data-title className="font-display text-4xl leading-[1.3] text-fog sm:text-6xl lg:text-7xl">
            بیایید به بی‌نهایت برسیم
          </h2>
          <p className="mx-auto mt-6 max-w-xl leading-8 text-muted">
            یک ایده، یک طرح نیمه‌تمام، یا فقط یک سوال؟ درِ استودیو همیشه باز است.
            معمولاً در کمتر از ۲۴ ساعت جواب می‌دهم.
          </p>
          <a
            href="mailto:hello@armanrad.dev"
            data-cursor="سلام!"
            data-hover
            ref={mag.ref}
            onMouseMove={mag.onMove}
            onMouseEnter={() => onEnergy(1)}
            onMouseLeave={() => {
              mag.onLeave();
              onEnergy(0);
            }}
            className="magnetic group mt-10 inline-block"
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
                className="group grid place-items-center border border-line p-3.5 text-muted transition-all duration-300 hover:-translate-y-1.5 hover:border-amber hover:text-amber hover:shadow-[0_14px_36px_-12px_rgba(242,163,60,0.5)]"
              >
                <s.icon className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
              </a>
            ))}
          </div>
        </div>

        <footer className="mt-16 flex flex-col items-center justify-between gap-6 border-t border-line pt-8 pb-16 text-sm text-muted sm:flex-row">
          <p>
            © ۱۴۰۴ آرمان راد — ساخته‌شده با <span className="text-amber">Three.js</span>،{" "}
            <span className="text-teal">GSAP</span> و <span className="text-sky">React</span> ☕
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
