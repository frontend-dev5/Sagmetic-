import { useEffect, useState } from "react";
import LottieLogoAnimation from "./LottieLogoAnimation";
import PulsatingNetwork from "./PulsatingNetwork";

export default function PageLoader() {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    const duration = 4000;
    const exitDuration = 3000;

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
    <div className="fixed inset-0 z-[99] h-screen w-full overflow-hidden ">
      {/* Background flash */}
      {/* <div className="pointer-events-none absolute inset-0 bg-black">
        <div className="absolute inset-0 animate-loader-flash bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.3)_0%,transparent_65%)]" />
      </div> */}

      {/* backup */}

      {/* <PulsatingNetwork /> */}
      {/* Top half */}
      {/* <div
        className={`absolute left-0 top-0 z-20 h-1/2 w-full
    bg-[linear-gradient(to_bottom,#000000_0%,#DE2D26_65%,#000000_100%)]
    transition-transform duration-1000 ease-[cubic-bezier(0.76,0,0.24,1)] ${
      isExiting ? "-translate-y-full" : "translate-y-0"
    }`}
      /> */}

      {/* Bottom half */}
      {/* <div
        className={`absolute bottom-0 left-0 z-20 h-1/2 w-full
    bg-[linear-gradient(to_bottom,#000000_0%,#DE2D26_35%,#000000_100%)]
    transition-transform duration-1000 ease-[cubic-bezier(0.76,0,0.24,1)] ${
      isExiting ? "translate-y-full" : "translate-y-0"
    }`}
      /> */}

      {/* Pulsating Network Background */}
      {/* <div
        className={`absolute inset-0 z-1000 transition-opacity duration-700  opacity-0  ${
          isExiting ? "opacity-0" : "opacity-100"
        }`}
      >
        <PulsatingNetwork />
      </div> */}
      {/* <div className="overlay z-[1000] absolute inset-0 w-full h-full bg-black/50"></div> */}
      {/* Top half */}
      <div
        className={`absolute left-0 top-0 z-20 h-1/2 w-full bg-black
    transition-transform duration-1000 ease-[cubic-bezier(0.76,0,0.24,1)] ${
      isExiting ? "-translate-y-full" : "translate-y-0"
    }`}
      />

      {/* Bottom half */}
      <div
        className={`absolute bottom-0 left-0 z-20 h-1/2 w-full bg-black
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

        {/* <div className="absolute bottom-[60px] left-1/2 h-[2px] w-[70vw] -translate-x-1/2 bg-white/20"> */}
        {/* Progress fill */}
        {/* <span
            className="absolute left-0 top-0 h-full bg-white transition-[width] duration-200"
            style={{
              width: `${progress}%`,
            }}
          >
     
            <span className="absolute -right-[3px] top-1/2 h-[8px] w-[8px] -translate-y-1/2 rounded-full bg-[#DC2D26] shadow-[0_0_8px_4px_#DC2D26,0_0_18px_8px_rgba(220,45,38,0.7)]" />
          </span> */}

        {/* Percentage */}
        {/* <span
            className="absolute top-1/2 -translate-y-1/2 whitespace-nowrap font-montserrat text-md font-medium text-white"
            style={{
              left: `${Math.min(progress, 96)}%`,
              marginLeft: "12px",
            }}
          >
            {progress}%
          </span> */}

        {/* </div> */}
      </div>
    </div>
  );
}
