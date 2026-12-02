
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import Home from "./components/pages/Home";
import Services from "./components/pages/Services";
import About from "./components/pages/About";
import Careers from "./components/pages/Careers";

import MainLayout from "./components/MainLayout";
import SmoothScroll from "./components/SmoothScroll";

gsap.registerPlugin(ScrollTrigger);

function AppContent() {
  const { pathname } = useLocation();

  // Scroll to top whenever route changes
  useEffect(() => {
    const lenis = window.__lenis;

    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }

    ScrollTrigger.refresh();
  }, [pathname]);

  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/about" element={<About />} />
        <Route path="/careers" element={<Careers/>} />
      </Route>
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      {/* Global Smooth Scroll */}
      <SmoothScroll />

      <AppContent />
    </BrowserRouter>
  );
}

export default App;
