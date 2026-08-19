import { useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { fa, useReveal, useTilt } from "../hooks";

gsap.registerPlugin(ScrollTrigger);

const PROJECTS = [
  {
    t: "Bight Branding Agency",
    tag: "Brand Identity",
    d: "طراحی هویت برند و استراتژی تبلیغاتی برای کسب‌وکارها — از لوگو و سیستم بصری تا کمپین‌های ۳۶۰ درجه.",
    img: "https://image.qwenlm.ai/generated-images/eb0d52a7-3999-45ca-ba95-4d6a6d7b886a/_result.png",
    g: "linear-gradient(135deg,#f2a33c 0%,#ff6f61 60%,#a13a2f 100%)",
    chips: ["هویت بصری", "استراتژی", "کمپین"],
  },
  {
    t: "Zahedan Marketplace Platform",
    tag: "E-Commerce",
    d: "پلتفرم آنلاین برای توسعهٔ فروش کسب‌وکارهای چهارراه رسولی زاهدان — بازار سنتی، به وسعت اینترنت.",
    img: "https://image.qwenlm.ai/generated-images/8ef999d1-e55f-4cc6-99d8-b3b36d0d5160/_result.png",
    g: "linear-gradient(135deg,#2cc9ae 0%,#4fb8ff 70%,#1c5f8a 100%)",
    chips: ["فروشگاه", "رشد", "UI/UX"],
  },
  {
    t: "AI Creative Lab",
    tag: "Artificial Intelligence",
    d: "توسعهٔ راهکارهای مبتنی بر هوش مصنوعی برای تولید محتوا و برندینگ — خلاقیت با سرعت ماشین.",
    img: "https://image.qwenlm.ai/generated-images/2bd36f54-8881-4801-955c-764d7c91ced0/_result.png",
    g: "linear-gradient(135deg,#ff6f61 0%,#f2a33c 65%,#8a5a1c 100%)",
    chips: ["AI", "اتوماسیون", "محتوا"],
  },
  {
    t: "Interactive Portfolio",
    tag: "WebGL Experience",
    d: "طراحی وب‌سایت شخصی سه‌بعدی و تعاملی با Three.js — همین صفحه‌ای که الان در آن هستید.",
    img: "https://image.qwenlm.ai/generated-images/a97f78f8-90eb-4720-a9b5-e471b35cf7ed/_result.png",
    g: "linear-gradient(135deg,#4fb8ff 0%,#2cc9ae 60%,#0f5f52 100%)",
    chips: ["Three.js", "GSAP", "WebGL"],
  },
];

function StackCard({ p, i }: { p: (typeof PROJECTS)[number]; i: number }) {
  const tilt = useTilt<HTMLDivElement>(5);
  const [ready, setReady] = useState(false);
  return (
    <article className="stack-card sticky top-0 flex h-[92vh] items-center lg:h-screen" style={{ zIndex: i + 1 }}>
      <div
        ref={tilt.ref}
        onMouseMove={tilt.onMove}
        onMouseLeave={tilt.onLeave}
        data-cursor="مشاهده"
        className="relative mx-auto grid w-full max-w-6xl overflow-hidden border border-line bg-card shadow-[0_-20px_80px_-30px_rgba(0,0,0,0.8)] lg:grid-cols-2"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* image side */}
        <div className="relative h-56 overflow-hidden sm:h-72 lg:h-auto lg:min-h-[540px]" style={{ background: p.g }}>
          <img
            src={p.img}
            alt={p.t}
            loading="lazy"
            onLoad={() => setReady(true)}
            onError={() => setReady(true)}
            className="h-full w-full object-cover transition-all duration-700 ease-out lg:absolute lg:inset-0"
            style={{ opacity: ready ? 1 : 0 }}
          />
          <span className="absolute -bottom-6 left-2 select-none font-display text-[8rem] leading-none text-ink/25">
            {fa(i + 1).padStart(2, "۰")}
          </span>
          <span
            className="absolute right-4 top-4 border border-ink/30 bg-ink/40 px-3 py-1 font-mono text-[10px] tracking-widest text-fog backdrop-blur-sm"
            dir="ltr"
          >
            {p.tag}
          </span>
          <div
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            style={{ background: "radial-gradient(22rem 22rem at var(--gx,50%) var(--gy,50%), rgba(7,13,22,0.55), transparent 60%)" }}
          />
        </div>

        {/* text side */}
        <div className="relative flex flex-col justify-center gap-5 p-8 sm:p-12">
          <span className="font-mono text-[11px] tracking-[0.45em] text-amber" dir="ltr">
            PROJECT {fa(i + 1).padStart(2, "۰")} / {fa(PROJECTS.length).padStart(2, "۰")}
          </span>
          <h3 className="font-display text-4xl leading-tight text-fog sm:text-5xl" dir="ltr" style={{ textAlign: "right" }}>
            {p.t}
          </h3>
          <p className="max-w-md leading-8 text-muted">{p.d}</p>
          <div className="flex flex-wrap gap-2">
            {p.chips.map((c) => (
              <span key={c} className="border border-line px-3 py-1 text-xs text-muted transition-colors duration-300 hover:border-amber/60 hover:text-amber">
                {c}
              </span>
            ))}
          </div>
          <a href="#contact" data-hover className="u-link mt-2 w-fit font-bold text-teal">
            گفت‌وگو دربارهٔ پروژه‌ای مشابه ←
          </a>
        </div>
      </div>
    </article>
  );
}

export function Works() {
  const headRef = useReveal();

  /* scroll storytelling: as the next card arrives, the current one
     shrinks and dims — a deck being dealt by the scroll. */
  useEffect(() => {
    const cards = gsap.utils.toArray<HTMLElement>(".stack-card");
    const tweens = cards.slice(0, -1).map((card, i) =>
      gsap.to(card, {
        scale: 0.9,
        opacity: 0.35,
        transformOrigin: "50% 0%",
        ease: "none",
        scrollTrigger: {
          trigger: cards[i + 1],
          start: "top 90%",
          end: "top 15%",
          scrub: true,
        },
      })
    );
    return () => {
      tweens.forEach((tw) => {
        tw.scrollTrigger?.kill();
        tw.kill();
      });
    };
  }, []);

  return (
    <section id="works" data-chapter className="relative">
      <div ref={headRef} className="mx-auto max-w-7xl px-5 pb-10 pt-28 lg:px-10 lg:pt-36">
        <div className="relative mb-8 flex items-end justify-between gap-6">
          <div data-reveal>
            <div className="mb-5 flex items-center gap-4">
              <span className="font-display text-2xl leading-none text-amber">۰۴</span>
              <span className="h-px w-16 bg-gradient-to-l from-amber to-transparent" />
              <span className="font-mono text-[11px] font-bold tracking-[0.4em] text-muted" dir="ltr">
                SELECTED WORKS
              </span>
            </div>
            <h2 data-title className="font-display text-5xl leading-[1.15] text-fog sm:text-7xl">
              آثاری که روایت می‌کنند
            </h2>
          </div>
          <span
            className="pointer-events-none hidden select-none pb-2 text-[7rem] font-black leading-none tracking-tight text-transparent lg:block"
            style={{ WebkitTextStroke: "1px rgba(142,163,189,0.16)" }}
            aria-hidden
          >
            WORKS
          </span>
        </div>
        <p className="max-w-2xl leading-8 text-muted" data-reveal>
          هر کارت یک فصل از داستان است؛ با اسکرول، کارت‌ها مثل ورق‌های یک دستِ برنده روی هم سوار می‌شوند. نشانگر را
          رویشان حرکت دهید تا بُعد سوم را حس کنید.
        </p>
      </div>

      <div className="relative px-4 sm:px-6">
        {PROJECTS.map((p, i) => (
          <StackCard key={p.t} p={p} i={i} />
        ))}
      </div>
    </section>
  );
}
