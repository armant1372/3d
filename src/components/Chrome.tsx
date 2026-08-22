import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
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
  const rootRef = useRef<HTMLDivElement>(null);
  const pctRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      gsap.to(rootRef.current, {
        yPercent: -100,
        duration: 0.85,
        ease: "power4.inOut",
        onComplete: onDone,
      });
    };
    /* fail-safe: whatever happens, the page must load */
    const failsafe = window.setTimeout(finish, 3600);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      window.clearTimeout(failsafe);
      onDone();
      return;
    }
    const obj = { p: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        window.clearTimeout(failsafe);
        finish();
      },
    });
    tl.to(obj, {
      p: 100,
      duration: 1.8,
      ease: "power2.inOut",
      onUpdate: () => {
        if (pctRef.current) pctRef.current.textContent = fa(Math.round(obj.p));
        if (barRef.current) barRef.current.style.width = `${obj.p}%`;
      },
    })
      .fromTo(
        ".intro-word",
        { yPercent: 130 },
        { yPercent: 0, duration: 1.1, stagger: 0.14, ease: "power4.out" },
        0.35
      );
    return () => {
      window.clearTimeout(failsafe);
      tl.kill();
    };
  }, [onDone]);

  return (
    <div ref={rootRef} className="fixed inset-0 z-[100] grid place-items-center bg-abyss">
      <div className="flex w-full max-w-xl flex-col items-center px-6 text-center">
        <div className="mb-8 overflow-hidden font-display text-8xl leading-none text-fog sm:text-9xl">
          <span className="intro-word inline-block text-amber">افق</span>
        </div>
        <div className="mb-10 overflow-hidden">
          <span className="intro-word inline-block font-mono text-xs tracking-[0.6em] text-muted" dir="ltr">
            HORIZON — 2026
          </span>
        </div>
        <div className="mb-3 h-px w-64 overflow-hidden bg-line">
          <div ref={barRef} className="h-full w-0 bg-gradient-to-l from-amber via-coral to-teal" />
        </div>
        <span ref={pctRef} className="font-display text-3xl text-fog">۰</span>
      </div>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 overflow-hidden">
        <span className="intro-word inline-block text-xs text-muted">در حال آماده‌سازی صحنهٔ سه‌بعدی…</span>
      </div>
    </div>
  );
}

/* ================= acts registry ================= */

export const ACTS = [
  { id: "hero", num: "۰۱", fa: "افق", en: "HORIZON" },
  { id: "about", num: "۰۲", fa: "اندیشه", en: "MIND" },
  { id: "skills", num: "۰۳", fa: "زرادخانه", en: "ARSENAL" },
  { id: "works", num: "۰۴", fa: "آثار", en: "WORKS" },
  { id: "studio", num: "۰۵", fa: "پایگاه", en: "BASE" },
  { id: "contact", num: "۰۶", fa: "بی‌نهایت", en: "INFINITY" },
];

const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

/* ================= top bar ================= */

export function TopBar() {
  return (
    <div className="fixed right-4 top-4 z-[80] flex items-center gap-4 sm:right-6 sm:top-6">
      <div className="hidden text-left sm:block sm:text-right">
        <a href="#hero" data-hover className="block font-display text-2xl leading-none text-fog transition-colors hover:text-amber" dir="ltr">
          Arman <span className="text-amber">Teimoori</span>
        </a>
        <span className="mt-1 hidden text-[11px] text-muted lg:block">CEO · Brand Strategist · Creative Technologist</span>
      </div>
      <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-amber/60 bg-panel/70 font-display text-xl text-amber shadow-[0_0_30px_-6px_rgba(242,163,60,0.5)] backdrop-blur-md">
        A
      </div>
    </div>
  );
}

/* ================= side menu + overlay nav ================= */

export function SideMenu() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <div className="fixed left-4 top-4 z-[90] flex flex-col items-center gap-5 sm:left-6 sm:top-6">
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
        <span className="hidden select-none font-mono text-[10px] tracking-[0.5em] text-muted md:block" style={{ writingMode: "vertical-rl" }} dir="ltr">
          SPACE — فضا
        </span>
      </div>

      <div className={`nav-overlay ${open ? "open" : ""}`}>
        <div className="flex h-full flex-col justify-between px-6 pb-8 pt-24 sm:px-14">
          <nav className="flex flex-col gap-1">
            {ACTS.map((n, i) => (
              <button
                key={n.id}
                data-hover
                onClick={() => {
                  setOpen(false);
                  window.setTimeout(() => go(n.id), 350);
                }}
                className="nav-link group flex items-baseline gap-5 border-b border-line/50 py-4 text-right transition-all duration-500 hover:pr-5 sm:py-5"
                style={{ transitionDelay: open ? `${120 + i * 60}ms` : "0ms" }}
              >
                <span className="font-display text-lg text-amber/70">{n.num}</span>
                <span className="font-display text-4xl leading-tight text-fog transition-colors duration-300 group-hover:text-amber sm:text-6xl">
                  {n.fa}
                </span>
                <span className="mr-auto font-mono text-[10px] tracking-[0.4em] text-muted opacity-0 transition-all duration-300 group-hover:opacity-100" dir="ltr">
                  {n.en}
                </span>
              </button>
            ))}
          </nav>
          <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-muted">
            <span>
              ساخته‌شده با <span className="text-amber">Three.js</span>، <span className="text-teal">GSAP</span> و{" "}
              <span className="text-sky">React</span>
            </span>
            <a dir="ltr" href="mailto:elite.1372@gmail.com" data-hover className="u-link font-mono text-xs tracking-widest text-fog">
              elite.1372@gmail.com
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

/* ================= act rail (chapter navigation) ================= */

export function ActRail({ active }: { active: number }) {
  return (
    <div className="fixed left-6 top-1/2 z-[70] hidden -translate-y-1/2 flex-col gap-4 xl:flex">
      {ACTS.map((a, i) => (
        <button
          key={a.id}
          data-hover
          onClick={() => go(a.id)}
          className="group flex items-center gap-3"
          title={a.fa}
        >
          <span
            className={`block transition-all duration-500 ${
              active === i ? "h-8 w-[3px] bg-amber shadow-[0_0_12px_rgba(242,163,60,0.8)]" : "h-4 w-[2px] bg-line group-hover:bg-muted"
            }`}
          />
          <span
            className={`font-display text-sm transition-all duration-300 ${
              active === i ? "text-amber opacity-100" : "text-muted opacity-0 group-hover:opacity-100"
            }`}
          >
            {a.fa}
          </span>
        </button>
      ))}
    </div>
  );
}

/* ================= scroll HUD ================= */

export function ScrollHUD({ fill, act }: { fill: number; act: number }) {
  return (
    <div className="pointer-events-none fixed bottom-5 left-1/2 z-[60] flex -translate-x-1/2 items-center gap-4 border border-line/60 bg-abyss/60 px-5 py-3 backdrop-blur-md">
      <span className="text-[11px] font-bold text-muted">اسکرول</span>
      <span className="block h-px w-28 overflow-hidden bg-line sm:w-44">
        <span
          className="block h-full bg-gradient-to-l from-amber via-coral to-teal transition-[width] duration-150 ease-out"
          style={{ width: `${fill * 100}%` }}
        />
      </span>
      <span className="font-display text-base leading-none text-amber">{ACTS[act]?.fa}</span>
      <span className="font-display text-lg leading-none text-fog">
        {fa(act + 1).padStart(2, "۰")}
        <span className="mx-1 text-muted">/</span>
        <span className="text-muted">{fa(ACTS.length).padStart(2, "۰")}</span>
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
