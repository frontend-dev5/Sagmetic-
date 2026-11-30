
import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

function WhoWeAre() {
  const sectionRef = useRef(null);

  // Separate refs for both headings
  const wordHeadingRef = useRef(null);
  const titleHeadingRef = useRef(null);

  const contentRef = useRef(null);
  const imageRef = useRef(null);
  const paragraphsRef = useRef(null);

  const words = [
    "BUILD",
    "BETTER",
    "WEBSITE",
    "A",
    "LOT",
    "QUICKER",
    "WITH",
    "SAGMETIC",
    "INFOTECH",
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {

      // 1. WORD FILL ANIMATION
      const wordElements =
        wordHeadingRef.current.querySelectorAll(".word-fill");

      gsap.set(wordElements, {
        clipPath: "inset(0 100% 0 0)",
      });

      gsap.to(wordElements, {
        clipPath: "inset(0 0% 0 0)",
        duration: 0.6,
        ease: "none",
        stagger: 0.3,
        scrollTrigger: {
          trigger: wordHeadingRef.current,
          start: "top 80%",
          end: "bottom 35%",
          scrub: 1,
          markers: false,
        },
      });


      // 2. SPLIT TEXT ANIMATION
      const splitHeading = SplitText.create(
        titleHeadingRef.current,
        {
          type: "chars",
        }
      );

      const headingChars = splitHeading.chars;
      const paragraphs =
        paragraphsRef.current.querySelectorAll("p");


      // Initial states
      gsap.set(contentRef.current, {
        x: -60,
        autoAlpha: 0,
      });

      gsap.set(imageRef.current, {
        x: 60,
        autoAlpha: 0,
      });

      gsap.set(headingChars, {
        y: 25,
        autoAlpha: 0,
      });

      gsap.set(paragraphs, {
        y: 30,
        autoAlpha: 0,
      });


      // 3. CONTENT SCROLL ANIMATION
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: contentRef.current,
          start: "top 90%",
          end: "bottom 40%",
          scrub: 0.7,
          markers: false,
        },
      });

      // Left content
      tl.to(
        contentRef.current,
        {
          x: 0,
          autoAlpha: 1,
          duration: 0.8,
          ease: "power2.out",
        },
        0
      );

      // Right image
      tl.to(
        imageRef.current,
        {
          x: 0,
          autoAlpha: 1,
          duration: 0.8,
          ease: "power2.out",
        },
        0
      );

      // Heading letters
      tl.to(
        headingChars,
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.5,
          stagger: 0.025,
          ease: "power3.out",
        },
        0.15
      );

      // Paragraphs
      tl.to(
        paragraphs,
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.5,
          stagger: 0.15,
          ease: "power2.out",
        },
        0.35
      );

      return () => {
        splitHeading.revert();
      };

    }, sectionRef);

    return () => ctx.revert();
  }, []);


  return (
    <section
      ref={sectionRef}
      className="max-md:py-[60px] max-lg:py-[90px] py-[135px] overflow-hidden"
    >
      <div className="container">

        {/* Section Label */}
        <div className="text-center mb-6">
          <span className="text-[14px] text-[#DC2D26] font-semibold">
            Who We Are
          </span>
        </div>


        {/* Word Fill Heading */}
        <div className="max-w-[1100px] mx-auto mb-[65px]">

          <h2
            ref={wordHeadingRef}
            className="font-gaucho max-lg:text-[50px] max-xl:text-[80px] text-[106px] font-medium text-center leading-[0.95]"
          >
            {words.map((word, index) => (
              <span
                key={index}
                className="relative inline-block mr-[0.18em] text-[#E5E5E5]"
              >
                {word}

                <span
                  className="word-fill absolute inset-0 text-black pointer-events-none"
                  aria-hidden="true"
                >
                  {word}
                </span>
              </span>
            ))}
          </h2>

        </div>


        {/* Content Grid */}
        <div className="grid grid-cols-12 max-w-[1290px] mx-auto">

          {/* Left Content */}
          <div className="max-xl:col-span-12 col-span-5 flex items-center">

            <div ref={contentRef}>

              <h4
                ref={titleHeadingRef}
                className="font-montserrat max-lg:text-[22px] max-xl:text-[25px] text-[30px] font-bold text-black max-md:max-full max-w-[300px]"
              >
                Welcome to{" "}
                <span className="text-[#DC2D26]">
                  Sagmetic
                </span>{" "}
                Infotech
              </h4>

              <div
                ref={paragraphsRef}
                className="max-md:text-[16px] text-[18px] text-[#807F7F] font-montserrat"
              >
                <p>
                  A company founded in 2017 with a passion for creating
                  outstanding digital experiences. We offer a wide range
                  of services at Sagmetic Infotech, including web
                  development, web design, and digital marketing, to assist
                  businesses in expanding and succeeding online. Our team
                  of experienced professionals is committed to providing
                  our customers with the best possible services.
                </p>

                <br />

                <p>
                  Since every company is different, we take the time to
                  comprehend the particular requirements and objectives
                  of each of our clients. By doing so, we can tailor our
                  services to meet their exact requirements and provide
                  them with a personalized experience that sets them
                  apart from the competition.
                </p>
              </div>

            </div>
          </div>


          {/* Right Image */}
          <div className="max-xl:col-span-12 col-span-7 max-xl:mt-7">

            <div
              ref={imageRef}
              className="flex max-xl:justify-start justify-end max-xl:pl-0 pl-5"
            >
              <img
                src="/images/whowe-img.png"
                alt="Who We Are"
                className="rounded-2xl w-full h-auto"
              />
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default WhoWeAre;
