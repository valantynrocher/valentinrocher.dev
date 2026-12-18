import { useEffect, useRef, useState } from "react";
import { last, scenes } from "./story";

const start = { index: 0, acting: true, manual: false, revision: 0 };
export function usePlayback() {
  const stage = useRef<HTMLElement>(null);
  const [frame, setFrame] = useState(start);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState<boolean>();
  const { index } = frame;
  const playing = reduced === false && !paused && index < last;
  const running = playing && visible;

  useEffect(() => {
    const element = stage.current;
    if (!element) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    function preference() {
      setReduced(motion.matches);
      if (motion.matches) {
        setPaused(true);
        setFrame((current) => ({ ...current, acting: false, manual: true }));
      }
    }
    preference();
    motion.addEventListener("change", preference);
    let inView = false;
    const sync = () => setVisible(inView && !document.hidden);
    let observer: IntersectionObserver;
    function observe(target: HTMLElement) {
      observer?.disconnect();
      const threshold = Math.min(0.65, (0.85 * window.innerHeight) / target.offsetHeight);
      observer = new IntersectionObserver(
        ([entry]) => {
          inView = entry.intersectionRatio >= threshold;
          sync();
        },
        { threshold },
      );
      observer.observe(target);
    }
    const resize = () => observe(element);
    resize();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", preference);
    };
  }, []);

  // The clock owns one deadline. Visibility and pause only consume elapsed time.
  const remaining = useRef(0);
  useEffect(() => {
    const scene = scenes[frame.index];
    remaining.current = frame.acting ? scene.actionMs : scene.readMs;
  }, [frame]);
  useEffect(() => {
    if (!running) return;
    const { index, acting } = frame;
    const since = performance.now();
    const timer = window.setTimeout(() => {
      const next = acting ? index : index + 1;
      setFrame({
        ...frame,
        index: next,
        acting: !acting && scenes[next].actionMs > 0,
        manual: false,
      });
    }, remaining.current);
    return () => {
      window.clearTimeout(timer);
      remaining.current = Math.max(0, remaining.current - (performance.now() - since));
    };
  }, [running, frame]);

  // Restart the progress animation even when replaying the current scene.
  function seek(target: number, manual = true) {
    setPaused(manual);
    setFrame({ index: target, acting: !manual, manual, revision: frame.revision + 1 });
  }
  function replay() {
    seek(0, !!reduced);
  }
  return {
    stage,
    frame,
    reduced,
    playing,
    running,
    seek,
    replay,
    toggle: () => setPaused(!paused),
  };
}
