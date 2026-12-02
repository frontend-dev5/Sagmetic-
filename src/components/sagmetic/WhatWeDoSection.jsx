import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";

gsap.registerPlugin(ScrollTrigger, ScrambleTextPlugin);

const SERVICES = [
  {
    id: "website-design",
    index: "01",
    label: "WEBSITE DESIGN",
    description:
      "Create a strong first impression with professionally designed websites that combine visual appeal, intuitive navigation, and user-focused experiences. Our website design approach focuses on brand identity, usability, responsive layouts, and conversion-focused design to help turn visitors into customers.",
    emblem: "/images/w.png",
  },
  {
    id: "website-development",
    index: "02",
    label: "WEBSITE DEVELOPMENT",
    description:
      "Build fast, scalable, and maintainable web platforms tailored to your business goals. We combine clean architecture, modern frameworks, and performance optimization to deliver reliable digital products that grow effortlessly with your audience.",
    emblem: "/images/w.png",
  },
  {
    id: "app-development",
    index: "03",
    label: "APP DEVELOPMENT",
    description:
      "Launch intuitive mobile and cross-platform applications engineered for speed, security, and everyday usability. From concept to deployment, we craft seamless experiences that keep your customers engaged across every device.",
    emblem: "/images/w.png",
  },
  {
    id: "ai-solutions-integration",
    index: "04",
    label: "AI SOLUTIONS & INTEGRATION",
    description:
      "Unlock smarter workflows by embedding custom AI assistants, automation pipelines, and intelligent analytics directly into your existing tools. We help teams reduce manual work and make faster, data-backed decisions.",
    emblem: "/images/w.png",
  },
  {
    id: "search-engine-optimization",
    index: "05",
    label: "SEARCH ENGINE OPTIMIZATION",
    description:
      "Strengthen your organic reach with technical SEO, structured content strategy, and continuous search performance tuning. We focus on sustainable rankings that attract qualified traffic and measurable conversions.",
    emblem: "/images/w.png",
  },
];

const TECH_STACK = [
  { name: "React", logo: "/images/react.png" },
  { name: "NEXT.js", logo: "/images/nextjs.png" },
  { name: "TypeScript", logo: "/images/typescript.png" },
  { name: "JavaScript", logo: "/images/javascript.png" },
  { name: "python", logo: "/images/python.png" },
  { name: "OpenAI", logo: "/images/openai.png" },
  { name: "LangChain", logo: "/images/langchain.png" },
  { name: "LlamaIndex", logo: "/images/llamaindex.png" },
  { name: "TensorFlow", logo: "/images/tensorflow.png" },
  { name: "Firebase", logo: "/images/firebase.png" },
];

export default function WhatWeDoSection({
  services = SERVICES,
  techItems = TECH_STACK,
  onSelectService,
}) {
  const sectionRef = useRef(null);
  const listWrapRef = useRef(null);
  const rowRefs = useRef([]);
  const labelRefs = useRef([]);
  const activeBgRef = useRef(null);
  const emblemRef = useRef(null);
  const emblemQuickRef = useRef(null);
  const barQuickRef = useRef(null);
  const emblemTopQuickRef = useRef(null);
  const techGridRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [expandedIndex, setExpandedIndex] = useState(null);
  const activeIndexRef = useRef(0);

  const getLabelOnlyChars = (targetText) => {
    const cleanUpper = String(targetText || "").toUpperCase();
    // Keep only unique non-space characters from the target label itself
    const uniqueChars = Array.from(
      new Set(cleanUpper.replace(/\s+/g, "").split("")),
    );
    return uniqueChars.length > 0 ? uniqueChars.join("") : cleanUpper;
  };

  const scrambleServiceLabel = (index, targetText) => {
    const labelEl = labelRefs.current[index];
    if (!labelEl) return;

    const ownLabelChars = getLabelOnlyChars(targetText);

    gsap.killTweensOf(labelEl);
    gsap.to(labelEl, {
      duration: 0.9,
      ease: "power2.out",
      scrambleText: {
        text: targetText,
        chars: ownLabelChars,
        revealDelay: 0.22,
        speed: 0.35,
      },
      overwrite: "auto",
    });
  };

  const moveHighlightToRow = (index, instant = false, animateEmblem = false) => {
    const listEl = listWrapRef.current;
    const rowEl = rowRefs.current[index];
    const barEl = activeBgRef.current;
    const emblemEl = emblemRef.current;
    if (!listEl || !rowEl || !barEl) return;

    const listRect = listEl.getBoundingClientRect();
    const rowRect = rowEl.getBoundingClientRect();
    const topOffset = rowRect.top - listRect.top;
    const isDesktop = window.innerWidth >= 767;
    const emblemHeight = emblemEl?.offsetHeight || (isDesktop ? 190 : 80);
    const emblemTop = isDesktop
      ? topOffset + rowRect.height - emblemHeight * 0.62
      : topOffset + 14;

    if (instant) {
      gsap.set(barEl, {
        y: topOffset,
        height: rowRect.height,
      });
      if (emblemEl) {
        gsap.set(emblemEl, { top: emblemTop });
      }
      return;
    }

    if (barQuickRef.current) {
      barQuickRef.current.y(topOffset);
      barQuickRef.current.height(rowRect.height);
    } else {
      gsap.to(barEl, {
        y: topOffset,
        height: rowRect.height,
        duration: 0.42,
        ease: "power3.out",
        overwrite: "auto",
      });
    }

    if (emblemTopQuickRef.current) {
      emblemTopQuickRef.current(emblemTop);
    } else if (emblemEl) {
      gsap.to(emblemEl, {
        top: emblemTop,
        duration: 0.42,
        ease: "power3.out",
        overwrite: "auto",
      });
    }

    if (animateEmblem && emblemEl) {
      gsap.fromTo(
        emblemEl,
        { scale: 0.9, rotate: -5 },
        {
          scale: 1,
          rotate: 0,
          duration: 0.45,
          ease: "back.out(1.5)",
          overwrite: "auto",
        },
      );
    }
  };

  useEffect(() => {
    activeIndexRef.current = activeIndex;
    moveHighlightToRow(activeIndex, false, true);
  }, [activeIndex]);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      if (activeBgRef.current) {
        barQuickRef.current = {
          y: gsap.quickTo(activeBgRef.current, "y", {
            duration: 0.32,
            ease: "power3.out",
          }),
          height: gsap.quickTo(activeBgRef.current, "height", {
            duration: 0.32,
            ease: "power3.out",
          }),
        };
      }

      if (emblemRef.current) {
        gsap.set(emblemRef.current, {
          transformPerspective: 800,
          rotateX: 0,
          rotateY: 0,
        });

        emblemTopQuickRef.current = gsap.quickTo(emblemRef.current, "top", {
          duration: 0.36,
          ease: "power3.out",
        });

        emblemQuickRef.current = {
          x: gsap.quickTo(emblemRef.current, "x", {
            duration: 0.35,
            ease: "power2.out",
          }),
          y: gsap.quickTo(emblemRef.current, "y", {
            duration: 0.35,
            ease: "power2.out",
          }),
        };
      }

      moveHighlightToRow(0, true);

      gsap.from('[data-tech-item="true"]', {
        y: 22,
        autoAlpha: 0,
        duration: 0.55,
        stagger: { amount: 0.35, from: "start" },
        ease: "power3.out",
        scrollTrigger: {
          trigger: '[data-tech-grid="true"]',
          start: "top 85%",
          once: true,
        },
      });
    }, root);

    const resizeObserver = new ResizeObserver(() => {
      moveHighlightToRow(activeIndexRef.current, false);
    });

    rowRefs.current.forEach((rowEl) => {
      if (rowEl) resizeObserver.observe(rowEl);
    });

    const handleResize = () => moveHighlightToRow(activeIndexRef.current, true);
    window.addEventListener("resize", handleResize);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", handleResize);
      ctx.revert();
    };
  }, []);

  const handleRowHover = (idx, service) => {
    setActiveIndex(idx);
    if (window.matchMedia("(hover: hover)").matches) {
      setExpandedIndex(null);
    }
    scrambleServiceLabel(idx, service.label);
  };

  const handleRowClick = (idx, service) => {
    setActiveIndex(idx);
    setExpandedIndex((prev) => (prev === idx ? null : idx));
    scrambleServiceLabel(idx, service.label);
    onSelectService?.(service);
  };

  const handleListMouseMove = (e) => {
    const q = emblemQuickRef.current;
    const listEl = listWrapRef.current;
    const emblemEl = emblemRef.current;
    if (!q || !listEl || !emblemEl) return;

    const rect = listEl.getBoundingClientRect();
    const normX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const normY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;

    q.x(normX * 14);
    q.y(normY * 10);

    gsap.to(emblemEl, {
      rotateY: normX * 12,
      rotateX: -normY * 10,
      duration: 0.35,
      ease: "power2.out",
      overwrite: "auto",
    });
  };

  const handleListMouseLeave = () => {
    if (window.matchMedia("(hover: hover)").matches) {
      setExpandedIndex(null);
    }

    const q = emblemQuickRef.current;
    const emblemEl = emblemRef.current;
    if (!q || !emblemEl) return;

    q.x(0);
    q.y(0);

    gsap.to(emblemEl, {
      rotateY: 0,
      rotateX: 0,
      duration: 0.35,
      ease: "power2.out",
      overwrite: "auto",
    });
  };

  const handleTechGridMouseMove = (e) => {
    const gridEl = techGridRef.current;
    if (!gridEl) return;

    const rect = gridEl.getBoundingClientRect();
    gridEl.style.setProperty("--tech-x", `${e.clientX - rect.left}px`);
    gridEl.style.setProperty("--tech-y", `${e.clientY - rect.top}px`);
  };

  const currentService = services[activeIndex] || services[0];

  return (
    <section
      ref={sectionRef}
      id="what-we-do"
      className="relativew-full bg-[#FFFFFF] text-[#000000] pt-28 max-lg:pt-20 overflow-x-clip"
    >
      <div className="container-fluid">

        {/* Section Heading: What We Do. */}
        <h6 className="font-['Montserrat',sans-serif] font-bold text-[26px] max-3xl:text-[22px] max-lg:text-[20px] max-md:text-[18px] text-black mb-10 max-3xl:mb-8">
          Everything You Need to Build, Grow & Innovate.
        </h6>

        {/* Rows Wrapper with Gliding #DC2D26 Highlight Bar & Hover Scramble */}
        <div
          ref={listWrapRef}
          onMouseMove={handleListMouseMove}
          onMouseLeave={handleListMouseLeave}
          className="relative"
        >
          {/* Active #DC2D26 Pill Bar (1800px max width, 169px height, 15px radius) */}
          <div
            ref={activeBgRef}
            aria-hidden="true"
            className="pointer-events-none absolute left-0 right-0 top-0 h-[169px] rounded-[15px] bg-[#DC2D26] z-0 will-change-transform"
          />

          {/* Pop-out Emblem aligned to the active row */}
          <div
            ref={emblemRef}
            aria-hidden="true"
            style={{
              perspective: "800px",
            }}
            className="pointer-events-none flex items-center justify-center absolute left-[24%] w-[210px] h-[210px] max-3xl:w-[190px] max-3xl:h-[190px] max-2xl:left-[22%] max-2xl:w-[165px] max-2xl:h-[165px] max-lg:left-auto max-lg:right-6 max-lg:w-[84px] max-lg:h-[84px] max-md:right-4 max-md:w-[68px] max-md:h-[68px] z-20 will-change-transform"
          >
            <img
              src={currentService?.emblem || "/images/w.png"}
              alt=""
              className="w-full h-full object-contain drop-shadow-[0_22px_28px_rgba(0,0,0,0.28)] max-3xl:w-[150px]"
            />
          </div>

          {/* Service Rows 01 - 05 */}
          <div className="relative z-10 divide-y divide-zinc-200/80 border-b border-zinc-200/80">
            {services.map((service, idx) => {
              const isActive = idx === activeIndex;
              const isExpanded = idx === expandedIndex;
              const descriptionText = service.description ?? service.para;

              return (
                <button
                  key={service.id}
                  ref={(el) => {
                    rowRefs.current[idx] = el;
                  }}
                  type="button"
                  aria-expanded={descriptionText ? isExpanded : undefined}
                  onMouseEnter={() => handleRowHover(idx, service)}
                  onFocus={() => handleRowHover(idx, service)}
                  onClick={() => handleRowClick(idx, service)}
                  className="group w-full min-h-[169px] px-12 py-11 max-2xl:px-8 max-lg:min-h-[116px] max-lg:px-6 max-lg:py-6 max-lg:flex-col max-lg:gap-2.5 max-md:px-4 flex flex-row items-start justify-between gap-8 text-left cursor-pointer"
                >
                  <div className="w-full flex flex-row items-center gap-12 max-2xl:gap-8 max-lg:flex-col max-lg:items-start max-lg:gap-2 max-lg:pr-24 max-md:pr-20 min-w-0 flex-1">
                    <span
                      className={`shrink-0 text-[26px] max-3xl:text-[23px] max-2xl:text-[22px] max-lg:text-[20px] max-md:text-[18px] leading-[1.1] transition-colors duration-300 ${isActive ? "text-[#FFFFFF]" : "text-[#111111]"
                        }`}
                      style={{
                        fontFamily: "'Montserrat', sans-serif",
                        fontWeight: 600,
                        letterSpacing: "0%",
                      }}
                    >
                      {service.index}
                    </span>

                    <span
                      ref={(el) => {
                        labelRefs.current[idx] = el;
                      }}
                      className={` font-futura-headline font-black uppercase text-[60px] max-3xl:text-[40px] max-2xl:text-[50px] max-xl:text-[42px] max-lg:text-[36px] max-md:text-[20px] transition-colors duration-300  leading-[1.4] ${isActive ? "text-[#FFFFFF]" : "text-[#D4D4D8]"
                        }`}
                      style={{
                        lineHeight: "1.2",
                        letterSpacing: "0%",
                      }}
                    >
                      {service.label}
                    </span>
                  </div>

                  {descriptionText && (
                    <div
                      className={`w-[45%] max-3xl:w-[46%] max-lg:w-full shrink-0 grid pointer-events-none transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:grid-rows-[1fr] group-hover:opacity-100 group-focus-visible:grid-rows-[1fr] group-focus-visible:opacity-100 group-hover:translate-y-0 group-focus-visible:translate-y-0 ${isExpanded
                          ? "grid-rows-[1fr] opacity-100 translate-y-0"
                          : "grid-rows-[0fr] opacity-0 translate-y-2 max-lg:translate-y-0"
                        }`}
                    >
                      <div className="overflow-hidden">
                        <p
                          className="m-0 pt-0 max-lg:pt-2 text-white/95 text-[24px] max-3xl:text-[16px] max-2xl:text-[18px] max-xl:text-[16px] max-lg:text-[15px] max-md:text-[14px] leading-[1.4] max-lg:leading-[1.45] font-normal"
                          style={{
                            fontFamily: "'Montserrat', sans-serif",
                          }}
                        >
                          {descriptionText}
                        </p>
                      </div>
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Trailing "AND MORE" Row */}
          <div className="relative z-10 min-h-[156px] px-12 max-2xl:px-8 max-lg:min-h-[100px] max-lg:px-6 max-md:px-4 flex items-center">
            <span
              className="font-futura-headline font-black uppercase text-[#D4D4D8] text-[74px] max-3xl:text-[45px] max-2xl:text-[50px] max-xl:text-[42px] max-lg:text-[36px] max-md:text-[28px] ml-[82px] max-2xl:ml-[64px] max-lg:ml-0"
              style={{
                lineHeight: "100%",
                letterSpacing: "0%",
              }}
            >
              AND MORE
            </span>
          </div>
        </div>

        {/* 5x2 Technology Grid */}
        <div
          ref={techGridRef}
          data-tech-grid="true"
          onMouseMove={handleTechGridMouseMove}
          className="group/techgrid relative mt-20 max-lg:mt-16 max-w-[1120px] mx-auto grid grid-cols-5 max-lg:grid-cols-2 gap-[1.5px] p-[1.5px] rounded-[12px] overflow-hidden bg-zinc-200/80"
        >
          {/* Cursor-following radial glow shining through the grid gaps */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 opacity-0 group-hover/techgrid:opacity-100 transition-opacity duration-300"
            style={{
              background:
                "radial-gradient(280px circle at var(--tech-x, -999px) var(--tech-y, -999px), rgba(220, 45, 38, 0.9), rgba(220, 45, 38, 0.28) 45%, transparent 75%)",
            }}
          />

          {techItems.map((tech) => (
            <div
              key={tech.name}
              data-tech-item="true"
              className="group/box relative z-10 h-[126px] max-lg:h-[112px] flex items-center justify-center px-4 overflow-hidden bg-[linear-gradient(145deg,#ffffff_0%,#fffafa_55%,#fff0ef_100%)]"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 group-hover/box:opacity-100 transition-opacity duration-300 bg-[radial-gradient(circle_at_50%_0%,rgba(220,45,38,0.08),transparent_72%)]"
              />

              {tech.logo ? (
                <img
                  src={tech.logo}
                  alt={tech.name}
                  className="relative z-10 max-h-9 max-lg:max-h-8 w-auto object-contain opacity-85 group-hover/box:opacity-100 transition-opacity duration-300"
                />
              ) : (
                <span
                  className="relative z-10 text-[16px] font-semibold text-[#27272A]"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  {tech.name}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
