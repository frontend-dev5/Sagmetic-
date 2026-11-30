
import React, { useState, useLayoutEffect, useRef } from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import "swiper/css";

gsap.registerPlugin(ScrollTrigger);

const testimonialData = [
  {
    name: "James R.",
    role: "CEO of Paradigm Solutions",
    image: "/images/test-sldr-img1.png",
    description: "Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset.",
  },
  {
    name: "Sarah M.",
    role: "Marketing Director",
    image: "/images/test-sldr-img2.png",
    description: "Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset.",
  },
  {
    name: "Michael D.",
    role: "Business Founder",
    image: "/images/test-sldr-img3.png",
    description: "Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset.",
  },
  {
    name: "James R.",
    role: "CEO of Paradigm Solutions",
    image: "/images/test-sldr-img1.png",
    description: "Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset.",
  },

  {
    name: "Sarah M.",
    role: "Marketing Director",
    image: "/images/test-sldr-img2.png",
    description: "Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset.",
  },
  {
    name: "Michael D.",
    role: "Business Founder",
    image: "/images/test-sldr-img3.png",
    description: "Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset.",
  },
];

function Testimonial() {
  const [activeIndex, setActiveIndex] = useState(0);

  const sectionRef = useRef(null);
  const swiperRef = useRef(null); 
const leftContentRef = useRef(null);
const rightContentRef = useRef(null);

  // GSAP Scroll Animation
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const background = ".testimonial-bg";
      const content = ".testimonial-content";

      gsap.set(background, {
        opacity: 0,
        scale: 0.85,
        x: 80,
        y: 30,
        transformOrigin: "right center",
      });

      gsap.set(content, {
        opacity: 0,
        y: 35,
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 95%",
          end: "bottom 30%",
          scrub: 1,
        },
      });

      // SVG Background Animation
      tl.to(
        background,
        {
          opacity: 0.4,
          scale: 1,
          x: 0,
          y: 0,
          duration: 2,
          ease: "power2.out",
        },
        0
      );

      // Testimonial Content Animation
      tl.to(
        content,
        {
          opacity: 1,
          y: 0,
          duration: 1.5,
          stagger: 0.2,
          ease: "power2.out",
        },
        0.3
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 85%",
                end: "bottom 45%",
                scrub: 1.2,
                markers: false,
            },
        });

        // Left content reveal
        tl.fromTo(
            leftContentRef.current,
            {
                x: -80,
                autoAlpha: 0,
            },
            {
                x: 0,
                autoAlpha: 1,
                duration: 1,
                ease: "power2.out",
            },
            0
        );

        // Right testimonial reveal
        tl.fromTo(
            rightContentRef.current,
            {
                x: 80,
                autoAlpha: 0,
            },
            {
                x: 0,
                autoAlpha: 1,
                duration: 1,
                ease: "power2.out",
            },
            0
        );

    }, sectionRef);

    return () => ctx.revert();
}, []);

  return (
    <section

      className="relative overflow-hidden  max-md:pt-[60px] pb-[40px] max-xl:pt-[90px]  pt-[115px]"
    >


      <div className="container relative z-10 mx-auto max-w-[1240px]">
        <div
          ref={sectionRef}
          className="grid grid-cols-12 items-center gap-y-[35px]"
        >


          {/* Left Content */}
          <div
            ref={leftContentRef}
            className="testimonial-content max-xl:col-span-12 col-span-4"
          >
            <span className="mb-[10px] block text-[14px] font-semibold text-[#DC2D26]">
              Testimonials
            </span>

            <h2 className="max-w-[490px] text-[46px] font-montserrat font-extrabold leading-[1.12] text-black max-md:text-[28px] max-lg:text-[32px] max-xl:text-[38px] max-2xl:text-[42px]">
              See the Difference Through Their Words
            </h2>
          </div>


          {/* Right Content */}
          <div    ref={rightContentRef} className="relative max-xl:col-span-12 min-w-0 col-span-8 max-md:p-0 max-lg:p-6 max-xl:p-15 p-25">

            {/* SVG Background */}
            <div className="testimonial-network absolute right-0 top-0 z-0 h-full w-full overflow-hidden pointer-events-none max-md:w-full">
              <img
                src="/images/testimonial-network.svg"
                alt=""
                aria-hidden="true"
                className="testimonial-bg h-full w-full object-contain object-right"
              />
            </div>

            {/* Profile Slider */}
            <div className="testimonial-content testimonial-swiper max-md:mb-7 mb-12 max-w-[320px]">
              <Swiper
                modules={[Autoplay]}
                onSwiper={(swiper) => {
                  swiperRef.current = swiper;
                }}
                slidesPerView={3}
                spaceBetween={5}
                centeredSlides={true}
                loop={true}
                speed={600}
                slideToClickedSlide={true}
                grabCursor={true}
                watchSlidesProgress={true}
                autoplay={false}
                breakpoints={{
                  0: {
                    slidesPerView: 3,
                    spaceBetween: 0,
                  },
                  576: {
                    slidesPerView: 3,
                    spaceBetween: 5,
                  },
                }}
                onSlideChange={(swiper) => {
                  setActiveIndex(swiper.realIndex);
                }}
              >
                {testimonialData.map((item, index) => (
                  <SwiperSlide key={index}>
                    <div className="flex h-[102px] items-center justify-center">
                      <img
                        src={item.image}
                        alt={item.name}
                        onClick={() => {
                          swiperRef.current?.slideToLoop(index);
                        }}
                        className="testimonial-image h-[102px] w-[102px] cursor-pointer rounded-full object-cover transition-all duration-300"
                      />
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>

            {/* Active Testimonial */}
            <div
              key={activeIndex}
              className="testimonial-content testimonial-info max-w-[735px]"
            >
              <h3 className="font-montserrat mb-[3px]  max-md:text-[22px]  max-lg:text-[26px] text-[30px] font-bold text-black">
                {testimonialData[activeIndex].name}
              </h3>

              <p className=" font-montserrat mb-[10px] max-md:text-[14px] text-[16px] font-semibold text-[#DC2D26]">
                {testimonialData[activeIndex].role}
              </p>

              <p className=" font-montserrat  max-md:text-[16px] text-[18px] leading-[1.6] text-[#807F7F]">
                {testimonialData[activeIndex].description}
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

export default Testimonial;
