import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import AiChipCurrentBg from "./AiChipCurrentBg";
import SplitHeadline from "./SplitHeadline";
import bannerImg from "../../assets/banner-img.png";
import { Menu, X } from "lucide-react";

gsap.registerPlugin(ScrollTrigger, ScrambleTextPlugin);

const TAGLINE_TEXT = "DIGITAL INNOVATION. CREATIVE THINKING. REAL RESULTS.";

const NAV_ITEMS = [
  { label: "Home", href: "#home", active: true },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services", hasDropdown: true },
  { label: "AI Solutions", href: "#ai-solutions" },
  { label: "Case Study", href: "#case-study" },
  { label: "Careers", href: "#careers" },
];

const STATS_ITEMS = [
  { value: "100%", label: "Quality of Work" },
  { value: "200+", label: "Applications built" },
  { value: "20+", label: "Advanced certifications" },
  { value: "10+", label: "Years of Experience" },
  { value: "3000+", label: "Satisfied customers" },
  { value: "95%", label: "Client retention" },
];

const SagmeticHero = ({
  onContactClick,
  splashDone = true,
  splashDelaySeconds,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const heroRef = useRef(null);
  const bgRef = useRef(null);
  const contentRef = useRef(null);
  const agencyRef = useRef(null);
  const taglineRef = useRef(null);

  const resolvedDelay =
    typeof splashDelaySeconds === "number"
      ? splashDelaySeconds
      : typeof window !== "undefined" && window.innerWidth >= 1024
        ? 2.3
        : 0;

  useEffect(() => {
    const rootEl = heroRef.current;
    if (!rootEl) return;

    const isMobile = window.innerWidth < 1024;
    const canAnimate = isMobile ? true : splashDone;
    if (!canAnimate) return;

    const desktopDelay =
      typeof splashDelaySeconds === "number" ? splashDelaySeconds : 2.15;

    const mm = gsap.matchMedia();

    // Mobile entrance animations
    mm.add("(max-width: 1023px)", () => {
      gsap.fromTo(
        '[data-hero-stagger="true"]',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.08,
          delay: 0.05,
          ease: "power3.out",
          clearProps: "transform,opacity",
        },
      );

      if (taglineRef.current) {
        gsap.to(taglineRef.current, {
          duration: 1.4,
          delay: 0.15,
          ease: "power2.out",
          scrambleText: {
            text: TAGLINE_TEXT,
            chars: "ABCDEFGHIJKLMNOPQRSTUVWXYZ×/&#",
            revealDelay: 0.2,
            speed: 0.3,
          },
        });
      }
    });

    // Desktop animations
    mm.add("(min-width: 1024px)", () => {
      // Hero content entrance
      gsap.fromTo(
        '[data-hero-stagger="true"]',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          delay: desktopDelay,
          ease: "power3.out",
          clearProps: "transform,opacity",
        },
      );

      // Tagline scramble
      if (taglineRef.current) {
        gsap.to(taglineRef.current, {
          duration: 1.7,
          delay: desktopDelay + 0.15,
          ease: "power2.out",
          scrambleText: {
            text: TAGLINE_TEXT,
            chars: "ABCDEFGHIJKLMNOPQRSTUVWXYZ×/&#",
            revealDelay: 0.25,
            speed: 0.25,
          },
        });
      }

      // Background image zoom on scroll
      if (bgRef.current) {
        gsap.fromTo(
          bgRef.current,
          { scale: 1 },
          {
            scale: 1.15,
            ease: "none",
            scrollTrigger: {
              trigger: rootEl,
              start: "top top",
              end: "bottom top",
              scrub: 1.5,
            },
          },
        );
      }

      // Center hero content fade + upward movement
      if (contentRef.current) {
        gsap.to(contentRef.current, {
          y: -100,
          opacity: 0,
          ease: "none",
          scrollTrigger: {
            trigger: rootEl,
            start: "top top",
            end: "70% top",
            scrub: 1.5,
          },
        });
      }
    });

    return () => mm.revert();
  }, [splashDone, splashDelaySeconds]);

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative w-full overflow-hidden bg-[#050303] text-white flex flex-col justify-between selection:bg-[#DE2D26] selection:text-white pt-[150px]"
    >
      {/* Animated Background Image */}
      <div
        ref={bgRef}
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat will-change-transform pointer-events-none"
        style={{ backgroundImage: `url(${bannerImg})` }}
      />

      {/* Top crimson ambient glow */}
      {/* <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 -top-[240px] -translate-x-1/2 w-[760px] h-[520px] rounded-full blur-[130px] opacity-55 z-0"
        style={{
          background:
            "radial-gradient(circle, rgba(222,45,38,0.65) 0%, rgba(222,45,38,0.2) 50%, rgba(0,0,0,0) 75%)",
        }}
      /> */}

      {/* Interactive SVG AI chip background */}
      {/* <AiChipCurrentBg triggerRef={heroRef} /> */}

      <div className="container relative z-10">
        {/* Center Hero Headline */}
        <div
          ref={contentRef}
          className="relative z-20 max-w-[1360px] w-full mx-auto flex flex-col items-center text-center select-none will-change-transform"
        >
          <p
            data-hero-stagger="true"
            className="text-[12px] sm:text-[13px] tracking-[0.06em] text-zinc-300 mb-4"
          >
            <span
              ref={taglineRef}
              className="inline-block text-[14px] font-semibold tracking-[0.04em] bg-clip-text text-transparent mb-3"
              style={{
                fontFamily: "'Montserrat', sans-serif",
                backgroundImage:
                  "linear-gradient(90deg, #DE2D26 0%, #FFFFFF 50%, #DC2D26 100%)",
              }}
            >
              {TAGLINE_TEXT}
            </span>
          </p>

          <SplitHeadline
            splashDone={splashDone}
            agencyRef={(node) => {
              agencyRef.current = node;
            }}
          />

          {/* Hero Button */}
          <div className="mt-14">
          
            <a href="" className="cta">
              Let's Discuss Your Project
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Stats Marquee Strip */}
      <div className="group relative z-20 bg-black/75 overflow-hidden  select-none mt-[80px] py-5">
        <div className="flex w-max animate-stats-marquee group-hover:[animation-play-state:paused] will-change-transform">
          {[0, 1].map((dupIdx) => (
            <div
              key={dupIdx}
              aria-hidden={dupIdx === 1}
              className="flex items-center shrink-0"
            >
              {STATS_ITEMS.map((stat) => (
                <div
                  key={`${dupIdx}-${stat.label}`}
                  className="flex items-baseline gap-2.5 px-8 py-1 whitespace-nowrap relative"
                  style={{
                    background:
                      "linear-gradient(90deg, rgba(222, 45, 38, 0.07) 50%, rgba(0, 0, 0, 0.07) 100%)",
                    border: "0.5px solid transparent",
                    borderImage:
                      "linear-gradient(90deg, rgba(220, 45, 38, 0.20) 0%, rgba(0, 0, 0, 0) 100%) 1",
                  }}
                >
                  <span className="text-sm font-bold text-white">
                    {stat.value}
                  </span>
                  <span className="text-[11px] text-zinc-400">
                    {stat.label}
                  </span>
                  <span className="ml-4 text-white/15">•</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SagmeticHero;
