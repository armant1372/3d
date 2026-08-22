import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { createScene, type SceneAPI } from "./three/scene";
import {
  ActRail,
  Cursor,
  IntroOverlay,
  NoiseVignette,
  ScrollHUD,
  SideMenu,
  TopBar,
} from "./components/Chrome";
import { HeroSection } from "./components/Hero";
import { About } from "./components/About";
import { Skills } from "./components/Skills";
import { Works } from "./components/Works";
import { Studio } from "./components/Studio";
import { Contact } from "./components/Contact";

gsap.registerPlugin(ScrollTrigger);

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
  const apiRef = useRef<SceneAPI | null>(null);
  const actsRef = useRef<number[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [hud, setHud] = useState({ fill: 0, act: 0 });
  const [energy, setEnergy] = useState(0);

  /* ---------- 3D scene + scroll wiring ---------- */
  useEffect(() => {
    let api: SceneAPI | null = null;
    if (canvasRef.current) {
      try {
        api = createScene(canvasRef.current);
      } catch (err) {
        console.warn("scene init failed:", err);
      }
    }
    apiRef.current = api;

    const measure = () => {
      actsRef.current = Array.from(document.querySelectorAll<HTMLElement>("[data-chapter]")).map(
        (el) => el.offsetTop + el.offsetHeight / 2
      );
    };

    let ticking = false;
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      api?.setProgress(p);
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(() => {
          ticking = false;
          const mid = window.scrollY + window.innerHeight / 2;
          let act = 0;
          actsRef.current.forEach((c, i) => {
            if (mid >= c) act = i;
          });
          setHud({ fill: p, act });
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
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("load", onResize);
      api?.dispose();
      apiRef.current = null;
    };
  }, []);

  /* ---------- energy -> starfield bloom ---------- */
  useEffect(() => {
    apiRef.current?.setEnergy(energy);
  }, [energy]);

  /* ---------- lock scroll during intro (with hard fail-safe) ---------- */
  useEffect(() => {
    document.documentElement.style.overflow = loaded ? "" : "hidden";
  }, [loaded]);

  useEffect(() => {
    if (loaded) return;
    const t = window.setTimeout(() => setLoaded(true), 4500);
    return () => window.clearTimeout(t);
  }, [loaded]);

  /* ---------- GSAP: word-mask titles + drift parallax ---------- */
  useEffect(() => {
    if (!loaded) return;
    const ctx = gsap.context(() => {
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
      ScrollTrigger.refresh();
    });
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    return () => {
      window.removeEventListener("load", onLoad);
      ctx.revert();
    };
  }, [loaded]);

  return (
    <div className="bg-abyss text-fog">
      {/* WebGL cosmos backdrop */}
      <canvas ref={canvasRef} className="fixed inset-0 z-0 h-full w-full" />
      <NoiseVignette />
      <Cursor />

      {!loaded && <IntroOverlay onDone={() => setLoaded(true)} />}

      <TopBar />
      <SideMenu />
      {loaded && <ActRail active={hud.act} />}

      <main className="relative z-10">
        <HeroSection onEnergy={setEnergy} />
        <About />
        <Skills onEnergy={setEnergy} />
        <SafeSection label="آثار">
          <Works />
        </SafeSection>
        <Studio onEnergy={setEnergy} />
        <Contact onEnergy={setEnergy} />
      </main>

      {loaded && <ScrollHUD fill={hud.fill} act={hud.act} />}
    </div>
  );
}
