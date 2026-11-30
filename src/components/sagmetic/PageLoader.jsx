import { useEffect, useState } from "react";
import LottieLogoAnimation from "./LottieLogoAnimation";

export default function PageLoader() {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    const duration = 5000;
    const exitDuration = 2000;

    let animationFrame;
    let exitTimer;
    let removeTimer;

    const startTime = performance.now();

    const updateProgress = (currentTime) => {
      const elapsed = currentTime - startTime;
      const value = Math.min((elapsed / duration) * 100, 100);

      setProgress(Math.floor(value));

      if (value < 100) {
        animationFrame = requestAnimationFrame(updateProgress);
      }
    };

    animationFrame = requestAnimationFrame(updateProgress);

    // Start horizontal split after 3 seconds
    exitTimer = setTimeout(() => {
      setProgress(100);
      setIsExiting(true);
    }, duration);

    // Remove loader after exit animation
    removeTimer = setTimeout(() => {
      setIsDone(true);
    }, duration + exitDuration);

    return () => {
      cancelAnimationFrame(animationFrame);
      clearTimeout(exitTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (isDone) return null;

  return (
    <div className="fixed inset-0 z-[9999] h-screen w-full overflow-hidden " >
      {/* Background flash */}
      {/* <div className="pointer-events-none absolute inset-0 bg-black">
        <div className="absolute inset-0 animate-loader-flash bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.3)_0%,transparent_65%)]" />
      </div> */}

      {/* Top half */}
 <div
  className={`absolute left-0 top-0 z-20 h-1/2 w-full 
  bg-gradient-to-b from-black to-[#DE2D26]
  transition-transform duration-1000 ease-[cubic-bezier(0.76,0,0.24,1)] ${
    isExiting ? "-translate-y-full" : "translate-y-0"
  }`}
/>

      {/* Bottom half */}
  <div
  className={`absolute bottom-0 left-0 z-20 h-1/2 w-full 
  bg-gradient-to-t from-black to-[#DE2D26]
  transition-transform duration-1000 ease-[cubic-bezier(0.76,0,0.24,1)] ${
    isExiting ? "translate-y-full" : "translate-y-0"
  }`}
/>
      {/* Loader content */}
      <div
        className={`absolute inset-0 z-30 flex items-center justify-center transition-opacity duration-300 ${
          isExiting ? "opacity-0" : "opacity-100"
        }`}
      >
        {/* Lottie logo */}
        {/* Lottie logo - appears immediately */}
        <div className="relative z-40 flex justify-center">
          <LottieLogoAnimation size={120} loop={true} autoplay={true} />
        </div>

        {/* Progress bar */}
        <div className="absolute inset-y-0 right-[60px] w-[2px] bg-white/20">
          {/* Progress fill with red glow */}
          <span
            className="absolute bottom-0 left-0 w-full bg-white"
            style={{
              height: `${progress}%`,
            }}
          >
            {/* Red glowing edge */}
            <span className="absolute -top-[3px] left-1/2 h-[8px] w-[8px] -translate-x-1/2 rounded-full bg-[#DC2D26] shadow-[0_0_8px_4px_#DC2D26,0_0_18px_8px_rgba(220,45,38,0.7)]" />
          </span>

          {/* Percentage */}
          <span
            className="absolute left-1/2 -translate-x-1/2 -translate-y-full whitespace-nowrap font-montserrat text-md font-medium text-white"
            style={{
              bottom: `calc(${Math.min(progress, 96)}% + 12px)`,
            }}
          >
            {progress}%
          </span>
        </div>
      </div>
    </div>
  );
}
