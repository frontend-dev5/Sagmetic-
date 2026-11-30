import { useEffect, useRef } from "react";
import lottie from "lottie-web";
import animationData from "../../assets/lottie-logo-animation.json";

/**
 * LottieLogoAnimation
 * Renders the Lottie "Infinite SVG Logo Stroke Draw" animation.
 *
 * Props:
 *   className  – extra Tailwind classes on the wrapper div
 *   size       – pixel size for width/height (default 160)
 *   loop       – whether to loop (default true)
 *   autoplay   – whether to autoplay (default true)
 */
export default function LottieLogoAnimation({
  className = "",
  size = 160,
  loop = true,
  autoplay = true,
}) {
  const containerRef = useRef(null);
  const animRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    animRef.current = lottie.loadAnimation({
      container: containerRef.current,
      renderer: "svg",
      loop,
      autoplay,
      animationData,
    });

    return () => {
      animRef.current?.destroy();
      animRef.current = null;
    };
  }, [loop, autoplay]);

  return (
    <div
      ref={containerRef}
      className={className}
      style={{ width: size, height: size }}
      aria-hidden="true"
    />
  );
}
