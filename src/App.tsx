import { useCallback, useEffect, useRef, useState } from "react";
import { createExperience, type ExperienceHandle } from "./three/experience";
import {
  BackdropFX,
  CustomCursor,
  Header,
  Intro,
  ProgressBar,
  Rail,
} from "./components/Chrome";
import { About, Business, Contact, Hero, Skills, Work } from "./components/Sections";

export default function App() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const expRef = useRef<ExperienceHandle | null>(null);
  const [active, setActive] = useState("hero");
  const [introDone, setIntroDone] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const exp = createExperience(canvas);
    expRef.current = exp;

    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        exp.setProgress(max > 0 ? window.scrollY / max : 0);
      });
    };
    const onMouse = (e: MouseEvent) => {
      exp.setMouse(
        (e.clientX / window.innerWidth) * 2 - 1,
        -((e.clientY / window.innerHeight) * 2 - 1)
      );
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("mousemove", onMouse, { passive: true });

    /* section watcher -> active nav + accent light + pulse */
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("section[data-id]")
    );
    let lastId = "";
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          const el = en.target as HTMLElement;
          const id = el.dataset.id || "";
          if (id === lastId) return;
          lastId = id;
          setActive(id);
          exp.setAccent(el.dataset.accent || "#f2a33c");
          exp.pulse();
        });
      },
      { rootMargin: "-42% 0px -42% 0px", threshold: 0 }
    );
    sections.forEach((s) => io.observe(s));

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousemove", onMouse);
      if (raf) cancelAnimationFrame(raf);
      io.disconnect();
      exp.dispose();
      expRef.current = null;
    };
  }, []);

  const onEnergy = useCallback((v: number) => {
    expRef.current?.setEnergy(v);
  }, []);
  const onIntroDone = useCallback(() => setIntroDone(true), []);

  return (
    <div className="noise relative min-h-screen bg-ink font-body text-fog">
      {/* WebGL journey */}
      <canvas ref={canvasRef} className="fixed inset-0 z-0" aria-hidden />
      <BackdropFX />

      <ProgressBar />
      <Header active={active} />
      <Rail active={active} />

      <main className="relative z-10">
        <Hero onEnergy={onEnergy} />
        <About />
        <Skills onEnergy={onEnergy} />
        <Business onEnergy={onEnergy} />
        <Work />
        <Contact onEnergy={onEnergy} />
      </main>

      <CustomCursor />
      {!introDone && <Intro onDone={onIntroDone} />}
    </div>
  );
}
