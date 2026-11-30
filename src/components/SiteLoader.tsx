// // src/components/SiteLoader.tsx
// import { useEffect, useRef, useState } from "react";
// import lottie from "lottie-web";
// import logoAnimation from "../assets/logo-loadernew.json";

// const MIN_DURATION = 3000; // ms the loader stays visible at minimum
// const FADE_DURATION = 500; // ms fade-out

// export default function SiteLoader() {
//   const containerRef = useRef<HTMLDivElement>(null);
//   const [fading, setFading] = useState(false);
//   const [removed, setRemoved] = useState(false);

//   // play the animation
//   useEffect(() => {
//     if (!containerRef.current) return;

//     const anim = lottie.loadAnimation({
//       container: containerRef.current,
//       renderer: "svg",
//       loop: true,
//       autoplay: true,
//       animationData: logoAnimation,
//     });

//     return () => anim.destroy();
//   }, []);

//   // hide after the page has loaded AND the minimum time has passed
//   useEffect(() => {
//     const start = Date.now();
//     let timeout: ReturnType<typeof setTimeout>;

//     const finish = () => {
//       const wait = Math.max(0, MIN_DURATION - (Date.now() - start));
//       timeout = setTimeout(() => setFading(true), wait);
//     };

//     if (document.readyState === "complete") {
//       finish();
//     } else {
//       window.addEventListener("load", finish, { once: true });
//     }

//     return () => {
//       clearTimeout(timeout);
//       window.removeEventListener("load", finish);
//     };
//   }, []);

//   // lock scroll while the loader is up
//   useEffect(() => {
//     if (removed) return;
//     const prev = document.body.style.overflow;
//     document.body.style.overflow = "hidden";
//     return () => {
//       document.body.style.overflow = prev;
//     };
//   }, [removed]);

//   if (removed) return null;

//   return (
//     <div
//       onTransitionEnd={() => fading && setRemoved(true)}
//       style={{
//         position: "fixed",
//         inset: 0,
//         zIndex: 9999,
//         background: "#0a0a0a", // dark, so the white logo is visible
//         display: "flex",
//         alignItems: "center",
//         justifyContent: "center",
//         opacity: fading ? 0 : 1,
//         transition: `opacity ${FADE_DURATION}ms ease`,
//         pointerEvents: fading ? "none" : "auto",
//       }}
//     >
//       <div ref={containerRef} style={{ width: 160, height: 160 }} />
//     </div>
//   );
// }