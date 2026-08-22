import { ArrowUp, Github, Linkedin, Send } from "lucide-react";
import { useMagnetic, useReveal } from "../hooks";

const SOCIALS = [
  { icon: Github, label: "GitHub", handle: "armant1372", href: "https://github.com/armant1372" },
  { icon: Linkedin, label: "LinkedIn", handle: "arman-teimoori", href: "https://www.linkedin.com/in/arman-teimoori/" },
  { icon: Send, label: "Telegram", handle: "ArmanTeimoori", href: "https://t.me/ArmanTeimoori" },
];

export function Contact({ onEnergy }: { onEnergy: (v: number) => void }) {
  const ref = useReveal();
  const mag = useMagnetic<HTMLAnchorElement>(0.25);

  return (
    <section id="contact" data-chapter className="relative pb-10 pt-16 lg:pt-24">
      <div ref={ref} className="mx-auto max-w-7xl px-5 lg:px-10">
        <div className="relative overflow-hidden border border-line bg-panel/20 px-7 py-16 text-center backdrop-blur-[2px] sm:py-24" data-reveal>
          <svg className="spin-slower absolute -right-16 -top-16 h-64 w-64 text-amber/10" viewBox="0 0 100 100" fill="none">
            <circle cx="50" cy="50" r="46" stroke="currentColor" strokeWidth="0.8" strokeDasharray="2 6" />
          </svg>
          <svg className="spin-slow absolute -bottom-20 -left-20 h-72 w-72 text-teal/10" viewBox="0 0 100 100" fill="none">
            <circle cx="50" cy="50" r="46" stroke="currentColor" strokeWidth="0.8" strokeDasharray="10 8" />
          </svg>

          <p className="mb-4 font-mono text-xs tracking-[0.5em] text-teal" dir="ltr">
            ACT VI — INFINITY
          </p>
          <h2 data-title className="font-display text-6xl leading-[1.2] text-fog sm:text-8xl">
            بی‌نهایت
          </h2>
          <p className="mx-auto mt-6 max-w-xl leading-8 text-muted">
            داستان هر برندِ بزرگ با یک گفت‌وگوی کوچک شروع می‌شود. ایده‌ای در سر دارید؟ بیایید با هم به بی‌نهایتِ آن
            فکر کنیم — معمولاً در کمتر از ۲۴ ساعت جواب می‌دهم.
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
            <span dir="ltr" className="block font-display text-2xl text-fog transition-all duration-300 group-hover:tracking-wider group-hover:text-amber sm:text-5xl">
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
                style={{ ["--d" as string]: `${i * 70}ms` }}
                className="group flex items-center gap-3 border border-line px-5 py-3 text-muted transition-all duration-300 hover:-translate-y-1.5 hover:border-amber hover:text-amber hover:shadow-[0_14px_36px_-12px_rgba(242,163,60,0.5)]"
              >
                <s.icon className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
                <span dir="ltr" className="font-mono text-xs tracking-widest">
                  {s.handle}
                </span>
              </a>
            ))}
          </div>
        </div>

        <footer className="mt-14 flex flex-col items-center justify-between gap-6 border-t border-line pt-8 pb-16 text-sm text-muted sm:flex-row">
          <p dir="ltr" className="font-mono text-xs tracking-wider">
            Designed & Developed by <span className="text-amber">Arman Teimoori</span> © 2026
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
