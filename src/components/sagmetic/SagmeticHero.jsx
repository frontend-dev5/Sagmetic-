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
  const [contactPopupOpen, setContactPopupOpen] = useState(false);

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

  // Prevent background scrolling while popup is open
  useEffect(() => {
    document.body.style.overflow = contactPopupOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [contactPopupOpen]);

  // Close popup with Escape key
  useEffect(() => {
    if (!contactPopupOpen) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setContactPopupOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [contactPopupOpen]);

  // Contact form submission
  const handleContactSubmit = (e) => {
    e.preventDefault();

    const formData = Object.fromEntries(new FormData(e.currentTarget));

    onContactClick?.(formData);

    setContactPopupOpen(false);
  };

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative w-full overflow-hidden bg-[#050303] text-white flex flex-col justify-between selection:bg-[#DE2D26] selection:text-white pt-[180px] pb-[140px] max-xl:pt-[150px] max-xl:pb-[100px]"
    >
      {/* Animated Background Image */}
      <div
        ref={bgRef}
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat will-change-transform pointer-events-none"
        style={{ backgroundImage: `url(${bannerImg})` }}
      />

      {/* Center Hero Headline */}
      <div className="container relative">
        <div
          ref={contentRef}
          className="relative max-w-[970px] max-3xl:max-w-[930px] w-full mx-auto flex flex-col items-center text-center select-none will-change-transform"
        >
          <p
            data-hero-stagger="true"
            className="text-[12px] sm:text-[13px] tracking-[0.06em] text-zinc-300 mb-4"
          >
            <span
              ref={taglineRef}
              className="inline-block text-[14px] max-sm:text-[12px] font-semibold tracking-[0.04em] bg-clip-text text-transparent mb-3 max-sm:max-w-[250px]"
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
        </div>
      </div>

      {/* Bottom Stats Marquee Strip */}
      {/* <div className="hero-stats-marquee group relative bg-black/75 overflow-hidden select-none mt-[100px] py-5">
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
      </div> */}

      {/* Hero Button */}
      <div className="hero-btn-wrap absolute bottom-0 left-0 mt-14 ml-[100px] bg-black cursor-pointer max-xl:ml-[60px] max-sm:ml-[20px]">
        <button
          type="button"
          onClick={() => setContactPopupOpen(true)}
          className="cta cta-white cta-hero cursor-pointer"
        >
          Let's Discuss Your Project
        </button>

        <img
          className="leftcurve absolute -left-[17px] bottom-0 max-sm:left-[-16px]"
          src="/src/assets/left-curve.png"
          alt=""
        />

        <img
          className="rightcurve absolute -right-4 bottom-0 max-sm:right-[-16px]"
          src="/src/assets/right-curve.png"
          alt=""
        />
      </div>

      {/* Contact Popup */}
      {contactPopupOpen && (
        <div
          className="fixed inset-0 z-[999] flex items-center justify-center bg-black/70 backdrop-blur-md px-4 py-8"
          onClick={() => setContactPopupOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-popup-title"
            className="relative w-full max-w-[500px] max-h-full overflow-y-auto bg-white border border-[#DC2D26]/40 rounded-[30px] p-7 sm:p-10 lg:p-12 shadow-[0_25px_100px_rgba(0,0,0,0.35)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setContactPopupOpen(false)}
              className="absolute top-5 right-5 w-10 h-10 rounded-full bg-[#F5F5F5] flex items-center justify-center text-black hover:bg-[#DC2D26] hover:text-white transition-colors duration-300"
              aria-label="Close contact form"
            >
              <X size={20} />
            </button>

            {/* Heading */}
            <div className="mb-5 pr-10">
              <p className="font-['Montserrat',sans-serif] text-[12px] font-semibold uppercase tracking-[0.12em] text-[#DC2D26] mb-3">
                Get in touch
              </p>

              <h6
                id="contact-popup-title"
                className="font-futura-headline font-extrabold text-black"
              >
                Let&apos;s Connect
                <span className="text-[#DC2D26]">.</span>
              </h6>

              <p className="mt-1 font-['Montserrat',sans-serif] text-[14px] sm:text-[15px] leading-relaxed text-[#777777]">
                Tell us a little about your project. We&apos;d love to hear from
                you.
              </p>
            </div>

            {/* Contact Form */}
            <form onSubmit={handleContactSubmit} className="w-full">
              {/* Contact Field */}
              <div className="mb-4">
                <label
                  htmlFor="contact"
                  className="block font-['Montserrat',sans-serif] text-[16px] font-semibold text-black mb-2"
                >
                  Name
                </label>

                <input
                  type="text"
                  id="contact"
                  name="contact"
                  placeholder="Your name or contact details"
                  required
                  className="w-full h-[58px] px-5 rounded-[12px] border border-[#DC2D26]/40 bg-white text-black placeholder:text-[#D0D0D0] font-['Montserrat',sans-serif] text-[15px] outline-none focus:border-[#DC2D26] focus:ring-2 focus:ring-[#DC2D26]/10 transition-all duration-300"
                />
              </div>

              {/* Email Field */}
              <div className="mb-4">
                <label
                  htmlFor="email"
                  className="block font-['Montserrat',sans-serif] text-[16px] font-semibold text-black mb-2"
                >
                  Email
                </label>

                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="hello@gmail.com"
                  required
                  className="w-full h-[58px] px-5 rounded-[12px] border border-[#DC2D26]/40 bg-white text-black placeholder:text-[#D0D0D0] font-['Montserrat',sans-serif] text-[15px] outline-none focus:border-[#DC2D26] focus:ring-2 focus:ring-[#DC2D26]/10 transition-all duration-300"
                />
              </div>
              {/* Message Field */}
              <div className="mb-8">
                <label
                  htmlFor="message"
                  className="block font-['Montserrat',sans-serif] text-[16px] font-semibold text-black mb-2"
                >
                  Message
                </label>

                <textarea
                  id="message"
                  name="message"
                  placeholder="Tell us about your project..."
                  rows="3"
                  required
                  className="w-full px-5 py-4 rounded-[12px] border border-[#DC2D26]/40 bg-white text-black placeholder:text-[#D0D0D0] font-['Montserrat',sans-serif] text-[15px] outline-none resize-none focus:border-[#DC2D26] focus:ring-2 focus:ring-[#DC2D26]/10 transition-all duration-300"
                />
              </div>

              {/* Submit Button */}
              <div className="flex justify-end">
                <button type="submit" className="cta">
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};

export default SagmeticHero;
