import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { fa } from "../hooks";

/* ------------------------------------------------------------------ */
/* ArcGallery — adapted from the FlipCard intro component:             */
/* scatter -> line -> circle -> bottom arc -> shuffle, driven by a     */
/* sticky 340vh scroll section + mouse parallax.                       */
/* ------------------------------------------------------------------ */

const IMAGES = [
  "https://image.qwenlm.ai/generated-images/741f4d28-9d08-45fb-8645-cec59b4f07b3/_result.png",
  "https://image.qwenlm.ai/generated-images/643ef2d0-df9d-4268-95a2-b535300fb56e/_result.png",
  "https://image.qwenlm.ai/generated-images/d22a5362-8f56-412a-a44b-e19c7e68c2a6/_result.png",
  "https://image.qwenlm.ai/generated-images/bc681821-a972-403f-bb50-42ef2e943fd7/_result.png",
  "https://image.qwenlm.ai/generated-images/1825c5ef-0362-4cad-9628-f8668228c0c8/_result.png",
  "https://image.qwenlm.ai/generated-images/47eab993-af78-4671-a317-32adc72bf28f/_result.png",
  "https://image.qwenlm.ai/generated-images/30a342ea-5987-4ff5-ac70-a774047fd4c1/_result.png",
  "https://image.qwenlm.ai/generated-images/c4553064-fb3c-497e-9f8f-10d8fd5d9905/_result.png",
];

const NAMES = [
  "گالری مجازی «آینه»",
  "دنیای نئونی «سیمرغ»",
  "فروشگاه مد «رُخ»",
  "ایستگاه مداری «مدار»",
  "داشبورد زنده «تپش»",
  "مجسمهٔ سیال «موج»",
  "سیارهٔ حلقه‌دار «کیوان»",
  "معماری شب «بلوک»",
  "هویت بصری «نُوا»",
  "اپ سفر «پرواز»",
  "پلتفرم آموزش «مدارس»",
  "کافهٔ برندها «رست»",
  "موزهٔ دیجیتال «تاریخ»",
  "رابط هوشمند «آوا»",
  "شهر بازی «رنگ»",
  "استارتاپ سلامت «نبض»",
];

const TOTAL = 16;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => t * t * (3 - 2 * t);
const seg = (p: number, a: number, b: number) => ease(Math.min(1, Math.max(0, (p - a) / (b - a))));

interface Target {
  x: number;
  y: number;
  rotation: number;
  scale: number;
  opacity: number;
}

function FlipCard({
  src,
  index,
  target,
}: {
  src: string;
  index: number;
  target: Target;
}) {
  return (
    <motion.div
      animate={{
        x: target.x,
        y: target.y,
        rotate: target.rotation,
        scale: target.scale,
        opacity: target.opacity,
      }}
      transition={{ type: "spring", stiffness: 42, damping: 15 }}
      style={{ position: "absolute", left: "50%", top: "50%", transformStyle: "preserve-3d", perspective: 1000 }}
      className="arc-card group"
    >
      <motion.div
        className="relative h-full w-full"
        style={{ transformStyle: "preserve-3d" }}
        whileHover={{ rotateY: 180 }}
        transition={{ duration: 0.55, type: "spring", stiffness: 240, damping: 20 }}
      >
        {/* front */}
        <div
          className="absolute inset-0 overflow-hidden rounded-xl shadow-[0_18px_50px_-12px_rgba(0,0,0,0.7)] ring-1 ring-white/10"
          style={{ backfaceVisibility: "hidden" }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-panel via-[#12233f] to-[#0a3b46]" />
          <img
            src={src}
            alt={NAMES[index % NAMES.length]}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).style.display = "none";
            }}
            className="relative h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-black/15 transition-colors duration-300 group-hover:bg-transparent" />
          <span className="absolute bottom-1.5 right-2 font-display text-xs text-fog/90 drop-shadow">
            {fa(index + 1).padStart(2, "۰")}
          </span>
        </div>
        {/* back */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 rounded-xl border border-amber/40 bg-[#0b1322] p-3 text-center shadow-[0_18px_50px_-12px_rgba(242,163,60,0.25)]"
          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
        >
          <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-teal" dir="ltr">
            PROJECT
          </p>
          <p className="font-display text-sm leading-snug text-fog">{NAMES[index % NAMES.length]}</p>
          <p className="mt-1 text-[10px] text-amber">مشاهدهٔ جزئیات ←</p>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function ArcGallery() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [parallax, setParallax] = useState(0);

  /* measure container */
  useEffect(() => {
    const el = innerRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() =>
      setSize({ w: el.offsetWidth, h: el.offsetHeight })
    );
    ro.observe(el);
    setSize({ w: el.offsetWidth, h: el.offsetHeight });
    return () => ro.disconnect();
  }, []);

  /* sticky progress */
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const wrap = wrapRef.current;
        if (!wrap) return;
        const r = wrap.getBoundingClientRect();
        if (r.top > innerHeight || r.bottom < 0) return;
        const total = r.height - innerHeight;
        setP(Math.min(1, Math.max(0, -r.top / Math.max(1, total))));
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  /* mouse parallax */
  useEffect(() => {
    const el = innerRef.current;
    if (!el) return;
    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
      setParallax(nx * 90);
    };
    el.addEventListener("mousemove", onMove, { passive: true });
    return () => el.removeEventListener("mousemove", onMove);
  }, []);

  /* preload images */
  useEffect(() => {
    IMAGES.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  const scatter = useMemo(
    () =>
      Array.from({ length: TOTAL }, () => ({
        x: (Math.random() - 0.5) * 1500,
        y: (Math.random() - 0.5) * 1000,
        rotation: (Math.random() - 0.5) * 180,
      })),
    []
  );

  const isMobile = size.w > 0 && size.w < 768;
  const minDim = Math.min(size.w || 360, size.h || 640);

  const targets: Target[] = useMemo(() => {
    return Array.from({ length: TOTAL }, (_, i) => {
      /* per-card stagger */
      const d = i * 0.008;

      /* 1) scatter -> line */
      const lineSpacing = isMobile ? 52 : 74;
      const lineX = i * lineSpacing - (TOTAL * lineSpacing) / 2;
      const t1 = seg(p + 0.02, d, 0.16 + d);
      let x = lerp(scatter[i].x, lineX, t1);
      let y = lerp(scatter[i].y, 0, t1);
      let rot = lerp(scatter[i].rotation, 0, t1);
      let scale = lerp(0.6, 1, t1);
      let opacity = Math.min(1, p * 9 + 0.15);

      /* 2) line -> circle */
      const circleRadius = Math.min(minDim * 0.36, 330);
      const ang = (i / TOTAL) * 360;
      const rad = (ang * Math.PI) / 180;
      const t2 = seg(p, 0.16 + d, 0.3 + d);
      x = lerp(x, Math.cos(rad) * circleRadius, t2);
      y = lerp(y, Math.sin(rad) * circleRadius, t2);
      rot = lerp(rot, ang + 90, t2);

      /* 3) circle -> bottom arc */
      const baseRadius = Math.min(size.w || 800, (size.h || 700) * 1.5);
      const arcRadius = baseRadius * (isMobile ? 1.5 : 1.12);
      const apexY = (size.h || 700) * (isMobile ? 0.38 : 0.28);
      const arcCenterY = apexY + arcRadius;
      const spread = isMobile ? 100 : 132;
      const startAngle = -90 - spread / 2;
      const step = spread / (TOTAL - 1);
      const rotP = seg(p, 0.55, 1);
      const boundedRotation = -rotP * spread * 0.8;
      const arcAngle = startAngle + i * step + boundedRotation;
      const arcRad = (arcAngle * Math.PI) / 180;
      const arcX = Math.cos(arcRad) * arcRadius + parallax;
      const arcY = Math.sin(arcRad) * arcRadius + arcCenterY;
      const t3 = seg(p, 0.3 + d, 0.52 + d);
      x = lerp(x, arcX, t3);
      y = lerp(y, arcY, t3);
      rot = lerp(rot, arcAngle + 90, t3);
      scale = lerp(scale, isMobile ? 1.35 : 1.8, t3);

      return { x, y, rotation: rot, scale, opacity };
    });
  }, [p, size, isMobile, minDim, scatter, parallax]);

  const formed = seg(p, 0.42, 0.56);
  const hint = 1 - seg(p, 0.04, 0.14);

  return (
    <section id="works" ref={wrapRef} className="relative h-[340vh]">
      <div ref={innerRef} className="sticky top-0 h-screen overflow-hidden">
        {/* section tag */}
        <div className="absolute right-5 top-24 z-10 flex items-center gap-3 sm:right-9">
          <span className="font-display text-xl text-amber">۰۴</span>
          <span className="h-px w-10 bg-gradient-to-l from-amber to-transparent" />
          <span className="text-[11px] font-bold text-muted">کهکشانِ پروژه‌ها — GALAXY</span>
        </div>

        {/* center content revealed when the arc forms */}
        <div
          className="pointer-events-none absolute inset-x-0 top-[12%] z-0 flex flex-col items-center px-6 text-center"
          style={{ opacity: formed, transform: `translateY(${(1 - formed) * 30}px)` }}
        >
          <h2 className="font-display text-5xl leading-tight text-fog sm:text-7xl">
            کهکشانِ <span className="text-amber">پروژه‌ها</span>
          </h2>
          <p className="mt-4 max-w-xl leading-8 text-muted">
            هر کارت یک جهان است؛ نشانگر را رویش نگه دارید تا برگردد و قصه‌اش را ببینید.
            با اسکرول، کارت‌ها در مدار می‌چرخند.
          </p>
        </div>

        {/* cards */}
        {targets.map((t, i) => (
          <FlipCard key={i} src={IMAGES[i % IMAGES.length]} index={i} target={t} />
        ))}

        {/* bottom hint + progress */}
        <div
          className="absolute bottom-24 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3"
          style={{ opacity: hint }}
        >
          <span className="text-xs font-bold text-muted">اسکرول کنید تا کارت‌ها شکل بگیرند</span>
          <span className="block h-10 w-px overflow-hidden bg-line">
            <span className="scroll-line block h-full w-full bg-gradient-to-b from-amber to-teal" />
          </span>
        </div>
        <div className="absolute bottom-24 right-5 z-10 hidden items-center gap-3 sm:right-9 lg:flex">
          <span className="font-mono text-[10px] tracking-[0.4em] text-muted" dir="ltr">
            ORBIT {Math.round(p * 100)}%
          </span>
          <span className="block h-px w-24 bg-line">
            <span className="block h-full bg-teal transition-[width] duration-150" style={{ width: `${p * 100}%` }} />
          </span>
        </div>
      </div>
    </section>
  );
}
