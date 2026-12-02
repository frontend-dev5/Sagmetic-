
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SliderImport from "react-slick";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

gsap.registerPlugin(ScrollTrigger);

// Handle module export
const Slider =
  typeof SliderImport === "function"
    ? SliderImport
    : SliderImport.default;

const slides = [
  {
    badge: "Our Approach",
    heading: "Understand",
    description:
      "We begin by understanding your business, audience, challenges, and objectives to identify the right direction.",
  },
  {
    badge: "Our Strategy",
    heading: "Strategize",
    description:
      "We develop a clear strategy that aligns technology, creativity, and innovation with your business goals.",
  },
  {
    badge: "Our Execution",
    heading: "Create",
    description:
      "Our team transforms ideas into meaningful digital experiences using modern technologies and thoughtful design.",
  },
  {
    badge: "Our Commitment",
    heading: "Deliver",
    description:
      "We deliver scalable solutions, measure performance, and continuously improve to create lasting business value.",
  },
];

export default function ExpertiseSpotlightSection({
  imageSrc = "/images/section4.png",
  headingText = "Understand",
  bottomLineText = "AI Assistant Integration | Automation & Workflows | Smart Analytics",
}) {
  const sectionRef = useRef(null);
  const expandWrapRef = useRef(null);
  const bottomLineRef = useRef(null);

  const [activeSlide, setActiveSlide] = useState(0);

  // React Slick Settings
  const sliderSettings = {
    dots: false,
    arrows: false,
    infinite: true,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3500,
    pauseOnHover: false,
    pauseOnFocus: false,
    fade: true,
    cssEase: "ease-in-out",
    beforeChange: (current, next) => {
      setActiveSlide(next);
    },
  };

  // Main Section Animation
  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      gsap.set(expandWrapRef.current, {
        scale: 0.88,
        y: 36,
        autoAlpha: 0,
        transformOrigin: "center center",
      });

      gsap.set(bottomLineRef.current, {
        y: 18,
        autoAlpha: 0,
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top 102%",
          end: "bottom 38%",
          scrub: 0.65,
        },
      });

      tl.to(expandWrapRef.current, {
        scale: 1,
        y: 0,
        autoAlpha: 1,
        duration: 0.6,
        ease: "power3.out",
      }).to(
        bottomLineRef.current,
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.3,
          ease: "power2.out",
        },
        0.35
      );
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="expertise-spotlight"
      className="relative z-20 w-full overflow-hidden -mt-6 lg:-mt-8 -mb-24 lg:-mb-32 py-4 flex justify-center"
    >
      <div className="container-fluid">
        <div
          ref={expandWrapRef}
          className="relative z-20 w-full min-h-[560px] sm:min-h-[680px] lg:h-[828px] rounded-[25px] overflow-hidden flex flex-col justify-between px-4 sm:px-10 lg:px-16 pt-12 pb-6 will-change-transform"
        >
          {/* Background Image */}
          <img
            src={imageSrc}
            alt={headingText}
            className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center z-0"
          />

          {/* Slick Slider */}
          <div className="relative z-10 my-auto flex justify-center lg:justify-end">
            <div className="moving-slider w-full max-w-[585px] rounded-[20px] border border-white/20 backdrop-blur-[10px] bg-[#0000003d]">
              <Slider {...sliderSettings}>
                {slides.map((slide, index) => (
                  <div key={index}>
                    <div className="slider-bx min-h-[360px] w-full p-[35px] flex flex-col justify-between">
                      {/* Badge */}
                      <span
                        className="inline-flex self-start rounded-[3px] border-[0.5px] border-transparent px-[13px] py-[9px] text-[#DC2D26] text-[18px] font-normal font-['Montserrat'] max-3xl:text-[13px] max-3xl:px-[11px]"
                        style={{
                          background:
                            "linear-gradient(90deg, rgba(222,45,38,0.1) 50%, rgba(255,255,255,0.1) 100%) padding-box, linear-gradient(90deg, rgba(220,45,38,0.21) 0%, rgba(220,45,38,0.05) 100%) border-box",
                        }}
                      >
                        {slide.badge}
                      </span>

                      {/* Content */}
                      <div className="mt-[45px]">
                        <h5 className="mb-[18px] text-white font-['Futura_Now_Headline'] text-[clamp(32px,4vw,48px)] font-normal leading-[1.1] h5-40">
                          {slide.heading}
                        </h5>

                        <p className="m-0 text-white font-['Montserrat'] text-[20px] font-normal max-3xl:text-[16px]">
                          {slide.description}
                        </p>
                      </div>

                      {/* Slide Number */}
                      <div className="mt-[75px] flex justify-start">
                        <p className="m-0 text-white font-['Montserrat'] text-[14px] font-normal">
                          <span className="text-[24px] font-medium">
                            {activeSlide + 1} /
                          </span>
                          {slides.length}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </Slider>
            </div>
          </div>

          {/* Bottom Line */}
          <p
            ref={bottomLineRef}
            className="relative z-10 font-instrument-serif font-normal text-[#FFFFFF] text-[20px] sm:text-[25px] leading-[34px] sm:leading-[46px] tracking-[0] text-center"
          >
            {bottomLineText}
          </p>
        </div>
      </div>
    </section>
  );
}
