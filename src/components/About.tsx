import { fa, useCounter, useReveal } from "../hooks";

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

/* living constellation — the "mind" visual */
function Constellation() {
  return (
    <svg viewBox="0 0 400 400" className="h-full w-full">
      <g className="spin-slow" style={{ transformOrigin: "200px 200px" }}>
        <circle cx="200" cy="200" r="150" fill="none" stroke="#1c2a44" strokeWidth="1" strokeDasharray="3 9" />
        <circle cx="200" cy="50" r="4" fill="#f2a33c" />
        <circle cx="330" cy="125" r="3" fill="#2cc9ae" />
        <circle cx="330" cy="275" r="4" fill="#4fb8ff" />
        <circle cx="200" cy="350" r="3" fill="#ff6f61" />
        <circle cx="70" cy="275" r="4" fill="#2cc9ae" />
        <circle cx="70" cy="125" r="3" fill="#f2a33c" />
      </g>
      <g className="spin-slower" style={{ transformOrigin: "200px 200px" }}>
        <circle cx="200" cy="200" r="95" fill="none" stroke="#1c2a44" strokeWidth="1" strokeDasharray="20 12" />
        <circle cx="200" cy="105" r="3.5" fill="#4fb8ff" />
        <circle cx="282" cy="247" r="3.5" fill="#f2a33c" />
        <circle cx="118" cy="247" r="3.5" fill="#ff6f61" />
      </g>
      <g stroke="#1c2a44" strokeWidth="0.8">
        <line x1="200" y1="50" x2="330" y2="125" />
        <line x1="330" y1="125" x2="330" y2="275" />
        <line x1="330" y1="275" x2="200" y2="350" />
        <line x1="200" y1="350" x2="70" y2="275" />
        <line x1="70" y1="275" x2="70" y2="125" />
        <line x1="70" y1="125" x2="200" y2="50" />
        <line x1="200" y1="105" x2="282" y2="247" />
        <line x1="282" y1="247" x2="118" y2="247" />
        <line x1="118" y1="247" x2="200" y2="105" />
      </g>
      <circle cx="200" cy="200" r="26" fill="rgba(242,163,60,0.08)" stroke="#f2a33c" strokeWidth="1" />
      <circle cx="200" cy="200" r="8" fill="#f2a33c" className="blink" />
    </svg>
  );
}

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
  { y: "۱۳۹۳", t: "اولین جرقه", d: "شروع مسیر طراحی گرافیک و هویت بصری؛ جایی که نقطه و خط تبدیل به زبان من شدند." },
  { y: "۱۳۹۷", t: "جهش دیجیتال", d: "ورود به بازاریابی دیجیتال و کمپین‌های رشد؛ آموختم که برند فقط تصویر نیست، حرکت است." },
  { y: "۱۴۰۱", t: "تولد Bight", d: "Bight Branding Agency تأسیس شد — استودیویی برای برندهایی که می‌خواهند مقصد باشند." },
  { y: "امروز", t: "مرز تکنولوژی", d: "ادغام هوش مصنوعی و WebGL در برندینگ؛ تجربه‌هایی که دیده نمی‌شوند، لمس می‌شوند." },
];

export function About() {
  const ref = useReveal();
  return (
    <section id="about" data-chapter className="relative py-28 lg:py-36">
      <div ref={ref} className="mx-auto max-w-7xl px-5 lg:px-10">
        <SectionHead num="۰۲" title="اندیشهٔ پشت برند" en="THE MIND" ghost="MIND" />
        <div className="grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          {/* story */}
          <div>
            <p className="text-lg leading-9 text-fog/90" data-reveal>
              من <span className="font-bold text-amber">آرمان تیموری</span>، بنیان‌گذار و مدیرعامل آژانس برندینگ{" "}
              <span className="font-bold text-fog">Bight Branding Agency</span> هستم. تمرکز اصلی من بر طراحی هویت برند،
              استراتژی کسب‌وکار، تبلیغات خلاق، بازاریابی دیجیتال و استفاده از هوش مصنوعی برای توسعهٔ برندهاست. طی سال‌های
              فعالیت، پروژه‌های متنوعی را از مرحلهٔ ایده تا اجرا مدیریت کرده‌ام.
            </p>
            <p className="mt-6 leading-8 text-muted" data-reveal style={{ ["--d" as string]: "140ms" }}>
              باور دارم برندهای قدرتمند تنها با طراحی زیبا ساخته نمی‌شوند؛ بلکه ترکیبی از{" "}
              <span className="text-teal">استراتژی</span>، <span className="text-teal">تجربهٔ کاربری</span>،{" "}
              <span className="text-teal">تکنولوژی</span> و <span className="text-teal">خلاقیت</span> هستند. علاقه‌مندم مرز
              میان طراحی، برنامه‌نویسی، سه‌بعدی، WebGL و هوش مصنوعی را از بین ببرم و تجربه‌های دیجیتال متفاوت خلق کنم.
            </p>

            {/* quote */}
            <div data-reveal style={{ ["--d" as string]: "240ms" }} className="relative mt-10 overflow-hidden border border-line bg-gradient-to-l from-panel/80 to-abyss/60 p-7">
              <svg className="spin-slow absolute -left-8 -top-8 h-32 w-32 text-teal/15" viewBox="0 0 100 100" fill="none">
                <circle cx="50" cy="50" r="46" stroke="currentColor" strokeDasharray="4 6" />
              </svg>
              <p className="font-display text-3xl leading-relaxed text-fog">
                «برند قدرتمند فقط دیده نمی‌شود؛ <span className="text-amber">حس می‌شود</span>، به یاد می‌ماند و حرکت
                می‌سازد.»
              </p>
              <p className="mt-4 text-sm text-muted">— آرمان تیموری</p>
            </div>

            {/* timeline */}
            <div className="mt-12 border-r border-line pr-6">
              {MILESTONES.map((m, i) => (
                <div key={m.y} data-reveal style={{ ["--d" as string]: `${i * 130}ms` }} className="group relative pb-8 last:pb-0">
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

          {/* sticky visual + stats */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div data-reveal="scale" className="relative mx-auto aspect-square max-w-md border border-line bg-panel/30 p-6">
              <Constellation />
              <span className="absolute right-4 top-4 font-mono text-[10px] tracking-[0.4em] text-muted" dir="ltr">
                BRAND CONSTELLATION
              </span>
              <span className="absolute bottom-4 left-4 font-mono text-[10px] tracking-[0.3em] text-amber" dir="ltr">
                STRATEGY ✦ CREATIVITY ✦ TECH
              </span>
            </div>
            <div className="mt-6 grid grid-cols-3 gap-4">
              <Stat n={8} suffix="+" label="سال تجربه" i={0} />
              <Stat n={120} suffix="+" label="پروژهٔ تکمیل‌شده" i={1} />
              <Stat n={70} suffix="+" label="مشتری راضی" i={2} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
