import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScroll({ start = true }) {
  const lenisRef = useRef(null);

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.1, // ✅ smooth feel — 0.065 was too sluggish
      smoothWheel: true,
      autoRaf: false, // ✅ MUST be false — GSAP ticker drives raf, not Lenis itself
      // Keep wheel smoothing enabled even when the OS requests reduced motion.
      // Lenis otherwise sets lerp to 1, which makes each wheel event jump instantly.
      respectReducedMotion: false,
      syncTouch: false,
      wheelMultiplier: 1,
      touchMultiplier: 2,
      anchors: {
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      },
    });

    lenisRef.current = lenis;
    window.__lenis = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const onRefresh = () => {
      lenis.resize();
    };
    ScrollTrigger.addEventListener("refresh", onRefresh);

    // GSAP ticker drives Lenis — time is in seconds, lenis.raf needs ms
    const updateTicker = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateTicker);
    gsap.ticker.lagSmoothing(0);
    ScrollTrigger.refresh();

    return () => {
      ScrollTrigger.removeEventListener("refresh", onRefresh);
      gsap.ticker.remove(updateTicker);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.off("scroll", ScrollTrigger.update);
      lenis.destroy();
      lenisRef.current = null;
      if (window.__lenis === lenis) {
        delete window.__lenis;
      }
    };
  }, []);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;

    if (start) {
      lenis.start();
    } else {
      lenis.stop();
    }
  }, [start]);

  return null;
}
