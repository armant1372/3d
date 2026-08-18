import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import type { CosmosAPI } from "./three/cosmos";
import {
  Cursor,
  IntroOverlay,
  NoiseVignette,
  ScrollHUD,
  SideMenu,
  TopBar,
} from "./components/Chrome";
import { About, Business, Chapter, Contact, HeroSection, Projects, Skills } from "./components/Sections";

/* If a subtree crashes, show a calm fallback instead of a blank page */
class SafeSection extends Component<{ children: ReactNode; label: string }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(err: unknown) {
    console.warn("section fallback:", err);
  }
  render() {
    if (this.state.failed) {
      return (
        <section className="relative flex min-h-[60vh] items-center justify-center">
          <p className="font-display text-3xl text-muted">{this.props.label} — به‌زودی</p>
        </section>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const apiRef = useRef<CosmosAPI | null>(null);
  const lastProgress = useRef(0);
  const chaptersRef = useRef<number[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [hud, setHud] = useState({ fill: 0, chapter: 0 });
  const [energy, setEnergy] = useState(0);

  /* ---------- cosmos engine (lazy: site mounts even if WebGL fails) ---------- */
  useEffect(() => {
    let disposed = false;
    import("./three/cosmos")
      .then((m) => {
        if (disposed || !canvasRef.current) return;
        try {
          const api = m.createCosmos(canvasRef.current);
          apiRef.current = api;
          api.onScroll(lastProgress.current);
          api.setEnergy(0);
        } catch (err) {
          console.warn("WebGL init failed:", err);
        }
      })
      .catch((err) => console.warn("cosmos chunk unavailable:", err));

    const measure = () => {
      chaptersRef.current = Array.from(
        document.querySelectorAll<HTMLElement>("[data-chapter]")
      ).map((el) => el.offsetTop + el.offsetHeight / 2);
    };

    let ticking = false;
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      lastProgress.current = p;
      apiRef.current?.onScroll(p);
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(() => {
          ticking = false;
          const mid = window.scrollY + window.innerHeight / 2;
          let ch = 0;
          chaptersRef.current.forEach((c, i) => {
            if (mid >= c) ch = i;
          });
          setHud({ fill: p, chapter: ch });
        });
      }
    };

    const onResize = () => {
      measure();
      onScroll();
    };

    measure();
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    window.addEventListener("load", onResize);

    return () => {
      disposed = true;
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("load", onResize);
      apiRef.current?.dispose();
      apiRef.current = null;
    };
  }, []);

  /* ---------- energy -> cosmos ---------- */
  useEffect(() => {
    apiRef.current?.setEnergy(energy);
  }, [energy]);

  /* ---------- intro lock + fail-safe ---------- */
  useEffect(() => {
    document.documentElement.style.overflow = loaded ? "" : "hidden";
  }, [loaded]);

  useEffect(() => {
    if (loaded) return;
    const t = window.setTimeout(() => setLoaded(true), 5000);
    return () => window.clearTimeout(t);
  }, [loaded]);

  /* ---------- GSAP (lazy): word-mask titles + drift parallax ---------- */
  useEffect(() => {
    if (!loaded) return;
    let cancel = false;
    let ctx: { revert: () => void } | null = null;
    let onLoad: (() => void) | null = null;

    import("gsap")
      .then(async (g) => {
        const st = await import("gsap/ScrollTrigger");
        if (cancel) return;
        const gsap = g.default ?? (g as unknown as typeof g.gsap);
        gsap.registerPlugin(st.ScrollTrigger);
        ctx = gsap.context(() => {
          document.querySelectorAll<HTMLElement>("[data-title]").forEach((el) => {
            const words = (el.textContent || "").trim().split(/\s+/);
            el.innerHTML = words
              .map((w) => `<span class="w-mask"><span class="w-in">${w}</span></span>`)
              .join(" ");
            gsap.from(el.querySelectorAll(".w-in"), {
              yPercent: 130,
              opacity: 0,
              duration: 1.2,
              stagger: 0.09,
              ease: "power4.out",
              scrollTrigger: { trigger: el, start: "top 85%" },
            });
          });
          document.querySelectorAll<HTMLElement>("[data-drift]").forEach((el) => {
            gsap.to(el, {
              y: -90,
              ease: "none",
              scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
            });
          });
          st.ScrollTrigger.refresh();
        });
        onLoad = () => st.ScrollTrigger.refresh();
        window.addEventListener("load", onLoad);
      })
      .catch((err) => console.warn("gsap unavailable:", err));

    return () => {
      cancel = true;
      if (onLoad) window.removeEventListener("load", onLoad);
      ctx?.revert();
    };
  }, [loaded]);

  return (
    <div className="bg-abyss text-fog">
      {/* WebGL cosmos backdrop (lazy-loaded) */}
      <canvas ref={canvasRef} className="fixed inset-0 z-0 h-full w-full" />
      <NoiseVignette />
      <Cursor />

      {!loaded && <IntroOverlay onDone={() => setLoaded(true)} />}

      <TopBar />
      <SideMenu />

      <main className="relative z-10">
        <HeroSection />

        <About />

        <Chapter
          id="cosmos-chapter"
          num="02"
          title="کیهان"
          en="COSMOS"
          l1="فراسوی مرزهای خیال،"
          l2="جهانی از امکان‌ها نهفته است."
        />

        <Skills onEnergy={setEnergy} />

        <SafeSection label="پروژه‌ها">
          <Projects />
        </SafeSection>

        <Business onEnergy={setEnergy} />

        <Chapter
          id="infinity-chapter"
          num="03"
          title="بی‌نهایت"
          en="INFINITY"
          l1="در فضای میانِ اندیشه و آفرینش،"
          l2="جوهرهٔ نوآوریِ واقعی را می‌یابیم."
        />

        <Contact onEnergy={setEnergy} />
      </main>

      {loaded && <ScrollHUD fill={hud.fill} chapter={hud.chapter} total={3} />}
    </div>
  );
}
