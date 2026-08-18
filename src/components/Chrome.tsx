import { useEffect, useRef, useState } from "react";
import { fa } from "../hooks";

/* ================= custom cursor ================= */

export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    document.documentElement.classList.add("has-cursor");
    const dot = dotRef.current!;
    const ring = ringRef.current!;
    const label = labelRef.current!;
    let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y, hover = false, down = false;

    const move = (e: MouseEvent) => { x = e.clientX; y = e.clientY; };
    const over = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      const interactive = t.closest("a, button, [data-hover], [data-cursor]");
      const tagged = t.closest("[data-cursor]") as HTMLElement | null;
      hover = !!interactive;
      ring.classList.toggle("cursor-hover", hover);
      dot.classList.toggle("cursor-hover", hover);
      if (tagged?.dataset.cursor) {
        label.textContent = tagged.dataset.cursor;
        ring.classList.add("cursor-label");
      } else {
        ring.classList.remove("cursor-label");
      }
    };
    const dn = () => { down = true; ring.classList.add("cursor-down"); };
    const up = () => { down = false; ring.classList.remove("cursor-down"); };
    window.addEventListener("mousemove", move, { passive: true });
    window.addEventListener("mouseover", over, { passive: true });
    window.addEventListener("mousedown", dn);
    window.addEventListener("mouseup", up);

    let raf = 0;
    const loop = () => {
      raf = requestAnimationFrame(loop);
      rx += (x - rx) * (hover ? 0.2 : 0.12);
      ry += (y - ry) * (hover ? 0.2 : 0.12);
      const s = down ? 0.8 : 1;
      dot.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%,-50%) scale(${s})`;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%,-50%) scale(${s})`;
    };
    loop();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
      window.removeEventListener("mousedown", dn);
      window.removeEventListener("mouseup", up);
      document.documentElement.classList.remove("has-cursor");
    };
  }, []);

  return (
    <>
      <div ref={ringRef} className="cursor-ring">
        <span ref={labelRef} className="cursor-label-text" />
      </div>
      <div ref={dotRef} className="cursor-dot" />
    </>
  );
}

/* ================= intro overlay ================= */

export function IntroOverlay({ onDone }: { onDone: () => void }) {
  const [pct, setPct] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const doneRef = useRef(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finish = () => {
      if (doneRef.current) return;
      doneRef.current = true;
      if (reduced) {
        onDone();
        return;
      }
      setLeaving(true);
      window.setTimeout(onDone, 900);
    };
    if (reduced) {
      finish();
      return;
    }
    /* fail-safe: whatever happens, the page must open */
    const failsafe = window.setTimeout(finish, 3600);
    const start = performance.now();
    const dur = 1800;
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / dur);
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      setPct(Math.round(eased * 100));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        window.clearTimeout(failsafe);
        window.setTimeout(finish, 450);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => {
      window.clearTimeout(failsafe);
      cancelAnimationFrame(raf);
    };
  }, [onDone]);

  return (
    <div
      className={`fixed inset-0 z-[100] grid place-items-center bg-abyss transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
        leaving ? "-translate-y-full" : ""
      }`}
    >
      <div className="flex w-full max-w-xl flex-col items-center px-6 text-center">
        <div className="mb-8 overflow-hidden">
          <span className="intro-rise inline-block font-sans text-6xl font-black leading-none text-fog sm:text-8xl" dir="ltr">
            ARMAN<span className="text-amber">.</span>
          </span>
        </div>
        <div className="mb-10 overflow-hidden">
          <span
            className="intro-rise inline-block font-mono text-xs tracking-[0.5em] text-muted"
            style={{ animationDelay: "180ms" }}
            dir="ltr"
          >
            BIGHT — BRAND · AI · WEBGL
          </span>
        </div>
        <div className="mb-3 h-px w-64 overflow-hidden bg-line">
          <div
            className="h-full bg-gradient-to-l from-amber via-coral to-teal transition-[width] duration-150 ease-out"
            style={{ width: `${pct}%` }}
          />
        </div>
        <span className="font-display text-3xl text-fog">{fa(pct)}</span>
      </div>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 overflow-hidden">
        <span className="intro-rise inline-block text-xs text-muted" style={{ animationDelay: "300ms" }}>
          در حال آماده‌سازی صحنه سه‌بعدی…
        </span>
      </div>
    </div>
  );
}

/* ================= side menu + overlay nav ================= */

const NAV = [
  { id: "hero", label: "خانه", en: "HOME", num: "۰۱" },
  { id: "about", label: "دربارهٔ من", en: "ABOUT", num: "۰۲" },
  { id: "skills", label: "مهارت‌ها", en: "SKILLS", num: "۰۳" },
  { id: "works", label: "پروژه‌ها", en: "PROJECTS", num: "۰۴" },
  { id: "business", label: "آژانس Bight", en: "AGENCY", num: "۰۵" },
  { id: "contact", label: "تماس", en: "CONTACT", num: "۰۶" },
];

export function SideMenu() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, 350);
  };

  return (
    <>
      {/* burger + vertical label */}
      <div className="fixed left-5 top-5 z-[90] flex flex-col items-center gap-5 sm:left-7 sm:top-7">
        <button
          data-hover
          data-open={open ? "1" : "0"}
          aria-label="منو"
          onClick={() => setOpen((v) => !v)}
          className={`burger grid h-12 w-12 place-items-center border backdrop-blur-md transition-colors duration-300 ${
            open ? "border-amber bg-amber/10" : "border-line bg-abyss/50 hover:border-amber/70"
          }`}
        >
          <span className="burger-box">
            <span />
            <span />
            <span />
          </span>
        </button>
        <span className="vertical-text hidden select-none font-mono text-[10px] tracking-[0.5em] text-muted md:block" dir="ltr">
          SPACE — فضا
        </span>
      </div>

      {/* overlay nav */}
      <div className={`nav-overlay ${open ? "open" : ""}`}>
        <div className="flex h-full flex-col justify-between px-6 pb-8 pt-24 sm:px-14">
          <nav className="flex flex-col gap-1">
            {NAV.map((n, i) => (
              <button
                key={n.id}
                data-hover
                onClick={() => go(n.id)}
                className="nav-link group flex items-baseline gap-5 border-b border-line/50 py-4 text-right transition-all duration-500 hover:pr-5 sm:py-5"
                style={{ transitionDelay: open ? `${120 + i * 60}ms` : "0ms" }}
              >
                <span className="font-display text-lg text-amber/70">{n.num}</span>
                <span className="font-display text-4xl leading-tight text-fog transition-colors duration-300 group-hover:text-amber sm:text-6xl">
                  {n.label}
                </span>
                <span className="mr-auto font-mono text-[10px] tracking-[0.4em] text-muted opacity-0 transition-all duration-300 group-hover:opacity-100" dir="ltr">
                  {n.en}
                </span>
              </button>
            ))}
          </nav>
          <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-muted">
            <span>
              ساخته‌شده با <span className="text-amber">Three.js</span> و{" "}
              <span className="text-teal">GSAP</span> — الهام از vaalentin/2015
            </span>
            <a dir="ltr" href="mailto:hello@armanrad.dev" data-hover className="u-link font-mono text-xs tracking-widest text-fog">
              hello@armanrad.dev
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

/* ================= top bar ================= */

export function TopBar() {
  return (
    <div className="fixed right-5 top-5 z-[80] flex items-center gap-4 sm:right-7 sm:top-7">
      <div className="text-left sm:text-right">
        <a href="#hero" data-hover className="block font-sans text-xl font-black leading-none text-fog transition-colors hover:text-amber" dir="ltr">
          Arman <span className="text-amber">Teimoori</span>
        </a>
        <span className="mt-1 hidden text-[11px] text-muted sm:block">CEO · Brand Strategist · Creative Technologist</span>
      </div>
      <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-amber/60 bg-panel/70 font-display text-xl text-amber backdrop-blur-md">
        A
      </div>
    </div>
  );
}

/* ================= scroll HUD (vaalentin style) ================= */

export function ScrollHUD({ fill, chapter, total }: { fill: number; chapter: number; total: number }) {
  return (
    <div className="pointer-events-none fixed bottom-5 left-1/2 z-[60] flex -translate-x-1/2 items-center gap-4 border border-line/60 bg-abyss/60 px-5 py-3 backdrop-blur-md">
      <span className="text-[11px] font-bold text-muted">اسکرول</span>
      <span className="block h-px w-32 overflow-hidden bg-line sm:w-44">
        <span
          className="block h-full bg-gradient-to-l from-amber via-coral to-teal transition-[width] duration-150 ease-out"
          style={{ width: `${fill * 100}%` }}
        />
      </span>
      <span className="font-display text-lg leading-none text-fog">
        {fa(chapter + 1).padStart(2, "۰")}
        <span className="mx-1 text-muted">/</span>
        <span className="text-muted">{fa(total).padStart(2, "۰")}</span>
      </span>
    </div>
  );
}

/* ================= noise + vignette ================= */

export function NoiseVignette() {
  return (
    <>
      <div className="noise" />
      <div className="vignette" />
    </>
  );
}
