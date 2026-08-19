import { useState } from "react";
import { Check, Plus } from "lucide-react";
import { fa, useReveal } from "../hooks";

const SERVICES = [
  {
    t: "هویت بصری برند",
    d: "لوگو، سیستم بصری، بسته‌بندی و راهنمای جامع برند — چهره‌ای که هیچ‌وقت فراموش نمی‌شود.",
    tags: ["Brand Identity", "Logo", "Guidelines"],
  },
  {
    t: "استراتژی برند و جایگاه‌یابی",
    d: "تحقیق بازار، شخصیت برند، معماری برند و پیام — قطب‌نمایی که هر تصمیم را هدایت می‌کند.",
    tags: ["Strategy", "Positioning", "Research"],
  },
  {
    t: "تبلیغات خلاق و کمپین",
    d: "از ایده‌پردازی تا اجرای کمپین‌های ۳۶۰ درجه — حرف‌هایی که دیده می‌شوند و شنیده می‌شوند.",
    tags: ["Campaign", "Creative", "Media"],
  },
  {
    t: "بازاریابی دیجیتال و رشد",
    d: "سئو، شبکه‌های اجتماعی و تبلیغات عملکردی — رشدی که با عدد و نمودار ثابت می‌شود.",
    tags: ["SEO", "Social", "Performance"],
  },
  {
    t: "هوش مصنوعی و اتوماسیون",
    d: "تولید محتوا با AI و اتوماسیون فرایندهای بازاریابی — سرعت ماشین با ذائقهٔ انسان.",
    tags: ["AI", "Automation", "Content"],
  },
];

const WHY = [
  "نگاه استراتژیک؛ زیبایی بدون جهت، فقط تزئین است",
  "تحویل به‌موقع؛ زمان شما سرمایهٔ ماست",
  "تیم چندتخصصی: طراح، استراتژیست و توسعه‌دهنده زیر یک سقف",
  "پشتیبانی واقعی حتی بعد از تحویل پروژه",
];

export function Studio({ onEnergy }: { onEnergy: (v: number) => void }) {
  const ref = useReveal();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="studio" data-chapter className="relative py-28 lg:py-36">
      <div ref={ref} className="mx-auto max-w-7xl px-5 lg:px-10">
        <div className="relative mb-14 flex items-end justify-between gap-6 lg:mb-20">
          <div data-reveal>
            <div className="mb-5 flex items-center gap-4">
              <span className="font-display text-2xl leading-none text-amber">۰۵</span>
              <span className="h-px w-16 bg-gradient-to-l from-amber to-transparent" />
              <span className="font-mono text-[11px] font-bold tracking-[0.4em] text-muted" dir="ltr">
                THE BASE
              </span>
            </div>
            <h2 data-title className="font-display text-5xl leading-[1.15] text-fog sm:text-7xl">
              پایگاه فرماندهی: <span className="text-sky">Bight</span>
            </h2>
          </div>
          <span
            className="pointer-events-none hidden select-none pb-2 text-[7rem] font-black leading-none tracking-tight text-transparent lg:block"
            style={{ WebkitTextStroke: "1px rgba(142,163,189,0.16)" }}
            aria-hidden
          >
            STUDIO
          </span>
        </div>

        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          {/* manifesto */}
          <div>
            <div data-reveal className="relative overflow-hidden border border-line bg-panel/40 p-8">
              <div className="mb-6 flex items-center gap-4">
                <svg viewBox="0 0 44 44" className="h-12 w-12">
                  <polygon points="22,3 41,14 41,30 22,41 3,30 3,14" fill="rgba(79,184,255,0.12)" stroke="#4fb8ff" strokeWidth="1.6" />
                  <path d="M15 13v18h8a6 6 0 0 0 0-12h-8m0 0h6" fill="none" stroke="#f2a33c" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
                <div>
                  <h3 className="font-display text-4xl text-fog" dir="ltr" style={{ textAlign: "right" }}>
                    Bight <span className="text-sky">Branding</span>
                  </h3>
                  <p className="font-mono text-[10px] tracking-[0.3em] text-muted" dir="ltr">
                    AGENCY — EST. 1401
                  </p>
                </div>
              </div>
              <p className="leading-8 text-muted">
                «Bight» یعنی خلیج — جایی که دریا آرام می‌گیرد اما عمقش را حفظ می‌کند. آژانس ما هم همین است: بستری آرام
                برای کسب‌وکارهایی که می‌خواهند عمیق شوند. ما برند را فقط طراحی نمی‌کنیم؛{" "}
                <span className="font-bold text-fog">مهندسی می‌کنیم</span> — با استراتژی، با داده، با خلاقیت و حالا با
                هوش مصنوعی.
              </p>
              <div className="mt-7 grid grid-cols-2 gap-px bg-line/70">
                {[
                  ["۹۸٪", "رضایت مشتریان"],
                  ["۲۴/۷", "همراهی برند"],
                  ["۴.۹", "امتیاز همکاری"],
                  ["۱۲", "جایزه و افتخار"],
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

          {/* services accordion */}
          <div data-reveal="left">
            <p className="mb-7 text-sm font-bold text-muted">خدمات آژانس — روی هرکدام کلیک کنید</p>
            <div className="border-t border-line">
              {SERVICES.map((s, i) => {
                const isOpen = open === i;
                return (
                  <div
                    key={s.t}
                    className="border-b border-line"
                    onMouseEnter={() => onEnergy(isOpen ? 0.5 : 1)}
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
                      <span
                        className={`grid h-10 w-10 shrink-0 place-items-center border transition-all duration-500 ${
                          isOpen ? "rotate-45 border-sky bg-sky text-ink" : "border-line text-muted group-hover:border-sky group-hover:text-sky"
                        }`}
                      >
                        <Plus className="h-5 w-5" />
                      </span>
                    </button>
                    <div className={`acc-body ${isOpen ? "open" : ""}`}>
                      <div>
                        <div className="pb-7 pr-[3.4rem]">
                          <p className="max-w-xl leading-8 text-muted">{s.d}</p>
                          <div className="mt-4 flex flex-wrap gap-2">
                            {s.tags.map((t) => (
                              <span key={t} className="border border-line px-2.5 py-1 font-mono text-[11px] text-sky/80" dir="ltr">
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
