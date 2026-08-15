import { useEffect, useRef, useState } from "react";
import { fa } from "../hooks";

/* ---------------- custom cursor ---------------- */
export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let rx = x;
    let ry = y;
    let raf = 0;
    const move = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (dotRef.current)
        dotRef.current.style.transform = `translate(${x}px, ${y}px)`;
    };
    const over = (e: MouseEvent) => {
      const ring = ringRef.current;
      if (!ring) return;
      const t = e.target as HTMLElement;
      const labeled = t.closest("[data-cursor]") as HTMLElement | null;
      const hoverable = t.closest("a, button, [data-hover]");
      if (labeled) {
        ring.classList.add("is-label");
        ring.classList.remove("is-hover");
        if (labelRef.current)
          labelRef.current.textContent = labeled.dataset.cursor || "";
      } else if (hoverable) {
        ring.classList.add("is-hover");
        ring.classList.remove("is-label");
      } else {
        ring.classList.remove("is-hover", "is-label");
      }
    };
    const loop = () => {
      rx += (x - rx) * 0.16;
      ry += (y - ry) * 0.16;
      if (ringRef.current)
        ringRef.current.style.transform = `translate(${rx}px, ${ry}px)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div ref={ringRef} className="cursor-ring">
        <span ref={labelRef} className="cursor-label" />
      </div>
      <div ref={dotRef} className="cursor-dot" />
    </>
  );
}

/* ---------------- scroll progress bar ---------------- */
export function ProgressBar() {
  const barRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <div className="fixed top-0 right-0 left-0 z-[80] h-[3px] bg-line/40">
      <div
        ref={barRef}
        className="h-full origin-right bg-gradient-to-l from-amber via-coral to-teal"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
}

/* ---------------- top header ---------------- */
const NAV = [
  { id: "hero", label: "خانه" },
  { id: "about", label: "درباره من" },
  { id: "skills", label: "تخصص‌ها" },
  { id: "business", label: "کسب‌وکار" },
  { id: "work", label: "پروژه‌ها" },
  { id: "contact", label: "تماس" },
];

export function Header({ active }: { active: string }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-[70] transition-all duration-500 ${
        scrolled ? "bg-ink/70 backdrop-blur-md border-b border-line/60" : ""
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-10">
        <button
          onClick={() => go("hero")}
          data-hover
          className="group flex items-center gap-2.5"
        >
          <svg
            viewBox="0 0 32 32"
            className="h-8 w-8 transition-transform duration-500 group-hover:rotate-180"
          >
            <polygon points="16,3 29,24 3,24" fill="#f2a33c" />
            <polygon points="16,29 7,14 25,14" fill="#2cc9ae" opacity=".8" />
          </svg>
          <span className="font-display text-2xl leading-none text-fog">
            آرمان<span className="text-amber">راد</span>
          </span>
        </button>

        <nav className="hidden items-center gap-7 md:flex">
          {NAV.slice(1).map((n, i) => (
            <button
              key={n.id}
              data-hover
              onClick={() => go(n.id)}
              className={`group relative text-sm font-medium transition-colors ${
                active === n.id ? "text-amber" : "text-muted hover:text-fog"
              }`}
            >
              <span className="me-1.5 font-display text-[11px] opacity-60">
                {fa(i + 1).padStart(2, "۰")}
              </span>
              {n.label}
              <span
                className={`absolute -bottom-1.5 right-0 h-px bg-amber transition-all duration-400 ${
                  active === n.id ? "w-full" : "w-0 group-hover:w-full"
                }`}
              />
            </button>
          ))}
        </nav>

        <button
          data-hover
          onClick={() => go("contact")}
          className="magnetic group relative overflow-hidden border border-teal/50 px-4 py-2 text-sm font-bold text-teal transition-colors duration-300 hover:text-ink"
        >
          <span className="absolute inset-0 -z-0 translate-y-full bg-teal transition-transform duration-400 ease-out group-hover:translate-y-0" />
          <span className="relative z-10 flex items-center gap-2">
            <span className="blink inline-block h-2 w-2 rounded-full bg-current" />
            آماده همکاری
          </span>
        </button>
      </div>
    </header>
  );
}

/* ---------------- side rail ---------------- */
export function Rail({ active }: { active: string }) {
  const go = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  return (
    <div className="fixed left-6 top-1/2 z-[70] hidden -translate-y-1/2 flex-col gap-5 min-[1440px]:flex">
      {NAV.map((n) => (
        <button
          key={n.id}
          data-hover
          onClick={() => go(n.id)}
          className="group flex items-center gap-3"
          aria-label={n.label}
        >
          <span
            className={`text-[11px] font-bold transition-all duration-300 ${
              active === n.id
                ? "text-amber opacity-100"
                : "text-muted opacity-0 group-hover:opacity-100"
            }`}
          >
            {n.label}
          </span>
          <span
            className={`block h-px transition-all duration-400 ${
              active === n.id
                ? "w-8 bg-amber"
                : "w-4 bg-line group-hover:w-6 group-hover:bg-muted"
            }`}
          />
        </button>
      ))}
    </div>
  );
}

/* ---------------- ambient CSS backdrop ---------------- */
export function BackdropFX() {
  return (
    <div className="pointer-events-none fixed inset-0 z-[1]">
      <div
        className="absolute inset-0 opacity-[0.16]"
        style={{
          background:
            "radial-gradient(52rem 36rem at 85% -6%, rgba(44,201,174,0.5), transparent 62%), radial-gradient(46rem 34rem at 8% 108%, rgba(242,163,60,0.42), transparent 60%), radial-gradient(38rem 28rem at 50% 55%, rgba(79,184,255,0.14), transparent 65%)",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120rem 70rem at 50% 45%, transparent 55%, rgba(4,8,14,0.72) 100%)",
        }}
      />
    </div>
  );
}

/* ---------------- intro overlay ---------------- */
export function Intro({ onDone }: { onDone: () => void }) {
  const [phase, setPhase] = useState<0 | 1 | 2>(0);
  useEffect(() => {
    const t1 = window.setTimeout(() => setPhase(1), 1500);
    const t2 = window.setTimeout(() => {
      setPhase(2);
      onDone();
    }, 2400);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [onDone]);

  if (phase === 2) return null;
  const name = "آرمان راد";
  return (
    <div className={`intro-overlay ${phase === 1 ? "done" : ""}`}>
      <div className="text-center">
        <div className="font-display text-6xl text-fog sm:text-8xl" dir="rtl">
          {name.split("").map((ch, i) => (
            <span
              key={i}
              className="intro-letter"
              style={{ animationDelay: `${0.08 * i + 0.15}s` }}
            >
              {ch === " " ? "\u00A0" : ch}
            </span>
          ))}
        </div>
        <div className="mx-auto mt-6 h-px w-56 overflow-hidden bg-line">
          <div className="intro-bar h-full w-full bg-gradient-to-l from-amber to-teal" />
        </div>
        <p
          className="intro-letter mt-5 text-sm text-muted"
          style={{ animationDelay: "0.9s" }}
        >
          وب‌سایت سه‌بعدی تعاملی
        </p>
      </div>
    </div>
  );
}
