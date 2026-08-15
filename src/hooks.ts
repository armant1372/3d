import { useEffect, useRef, useState } from "react";

/** e.g. 48 -> «۴۸» */
export function fa(n: number | string): string {
  return Number(n).toLocaleString("fa-IR", { maximumFractionDigits: 1 });
}

/** adds .is-in when the element scrolls into view (once) */
export function useReveal<T extends HTMLElement = HTMLDivElement>(threshold = 0.18) {
  const ref = useRef<T | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold, rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);
    el.querySelectorAll("[data-reveal], .mask-line, .skill-wrap").forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, [threshold]);
  return ref;
}

/** counts up when visible */
export function useCounter(target: number, duration = 1600) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [val, setVal] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - p, 3);
          setVal(Math.round(target * eased));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.5 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [target, duration]);
  return { ref, val };
}

const GLYPHS = "ابپتثجچحخدرسشصطعفقکگلمنوهی✳◆";

/** scramble-decode text effect */
export function useScramble(text: string, startDelay = 0) {
  const [out, setOut] = useState("");
  useEffect(() => {
    let interval = 0;
    const timeout = window.setTimeout(() => {
      let frame = 0;
      const total = 34;
      interval = window.setInterval(() => {
        frame++;
        const revealed = Math.floor((frame / total) * text.length);
        if (frame >= total) {
          setOut(text);
          window.clearInterval(interval);
          return;
        }
        let s = text.slice(0, revealed);
        for (let i = revealed; i < text.length; i++) {
          s +=
            text[i] === " "
              ? " "
              : GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        }
        setOut(s);
      }, 42);
    }, startDelay);
    return () => {
      window.clearTimeout(timeout);
      window.clearInterval(interval);
    };
  }, [text, startDelay]);
  return out;
}

/** magnetic hover for buttons — returns handlers + style */
export function useMagnetic<T extends HTMLElement = HTMLDivElement>(strength = 0.35) {
  const ref = useRef<T | null>(null);
  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - (r.left + r.width / 2);
    const y = e.clientY - (r.top + r.height / 2);
    el.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
  };
  const onLeave = () => {
    const el = ref.current;
    if (el) el.style.transform = "translate(0,0)";
  };
  return { ref, onMove, onLeave };
}

/** 3D tilt for cards */
export function useTilt<T extends HTMLElement = HTMLDivElement>(max = 9) {
  const ref = useRef<T | null>(null);
  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateY(${px * -max}deg) rotateX(${py * max}deg) translateY(-6px)`;
    el.style.setProperty("--gx", `${(px + 0.5) * 100}%`);
    el.style.setProperty("--gy", `${(py + 0.5) * 100}%`);
  };
  const onLeave = () => {
    const el = ref.current;
    if (el) el.style.transform = "perspective(900px) rotateY(0deg) rotateX(0deg) translateY(0)";
  };
  return { ref, onMove, onLeave };
}
