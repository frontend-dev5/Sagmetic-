import React, { useEffect, useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function OurAgency() {
    const containerRef = useRef(null);

    useEffect(() => {
        let ctx;
        let cancelled = false;

        const loadSVG = async () => {
            try {
                const response = await fetch("/images/Group 13.svg");
                const svgText = await response.text();

                if (cancelled || !containerRef.current) return;

                containerRef.current.innerHTML = svgText;

                const svg = containerRef.current.querySelector("svg");

                ctx = gsap.context(() => {
                    // Main SVG shape
                    const mainPath = svg.querySelector(
                        "[data-figma-bg-blur-radius]"
                    );

                    // Gradient shadow shape
                    const shadowPath = svg.querySelector(
                        "g[filter] path"
                    );

                    if (!mainPath) return;

                    const pathLength = mainPath.getTotalLength();

                    // Initial state
                    gsap.set(mainPath, {
                        strokeDasharray: pathLength,
                        strokeDashoffset: pathLength,
                        strokeOpacity: 0,
                        fillOpacity: 0,
                    });

                    if (shadowPath) {
                        gsap.set(shadowPath, {
                            fillOpacity: 0,
                        });
                    }

                    // Animation timeline
                    const tl = gsap.timeline({
                        repeat: -1,
                        repeatDelay: 0.5,
                        yoyo: true,
                        scrollTrigger: {
                            trigger: containerRef.current,
                            start: "top 85%",
                            toggleActions: "play none none none",
                        },
                    });

                    // Draw SVG outline
                    tl.to(mainPath, {
                        strokeDashoffset: 0,
                        strokeOpacity: 1,
                        duration: 2,
                        ease: "power2.inOut",
                    });

                    // Reveal original SVG fill
                    tl.to(mainPath, {
                        fillOpacity: 0.095,
                        duration: 0.8,
                        ease: "power1.out",
                    }, "-=0.5");

                    // Reveal gradient shadow
                    if (shadowPath) {
                        tl.to(shadowPath, {
                            fillOpacity: 0.23,
                            duration: 1,
                            ease: "power2.out",
                        }, "-=0.7");
                    }

                }, containerRef);

            } catch (error) {
                console.error("SVG loading failed:", error);
            }
        };

        loadSVG();

        return () => {
            cancelled = true;
            ctx?.revert();

            if (containerRef.current) {
                containerRef.current.innerHTML = "";
            }
        };
    }, []);


    // ====
    const benefitsHeadingRef = useRef(null);


    useEffect(() => {
        const heading = benefitsHeadingRef.current;

        if (!heading) return;

        const ctx = gsap.context(() => {
            const letters = heading.querySelectorAll(".benefit-char");

            gsap.set(letters, {
                opacity: 0,
                y: 70,
                rotateX: -90,
                transformOrigin: "50% 50%",
            });

            gsap.to(letters, {
                opacity: 1,
                y: 0,
                rotateX: 0,
                duration: 1,
                stagger: 0.035,
                ease: "none",
                scrollTrigger: {
                    trigger: heading,
                    start: "top 85%",
                    end: "bottom 35%",
                    scrub: 1,
                    markers: false,
                },
            });
        }, heading);

        return () => ctx.revert();
    }, []);

    const paragraphRef = useRef(null);
    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            const paragraphs = paragraphRef.current.querySelectorAll("p");

            gsap.fromTo(
                paragraphs,
                {
                    autoAlpha: 0,
                    y: 40,
                },
                {
                    autoAlpha: 1,
                    y: 0,
                    duration: 1,
                    stagger: 0.2,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: paragraphRef.current,
                        start: "top 70%",
                        end: "bottom 50%",
                        scrub: 1,
                        markers: false,
                    },
                }
            );
        }, paragraphRef);

        return () => ctx.revert();
    }, []);


    return (
        <div >
            <div className='container'>
                <div className="max-w-[1280px] mx-auto max-md:pb-[30px] max-md:pt-[40px] max-xl:pb-[50px] max-lg:pt-[70px] max-xl:pt-[90px] py-[104px] max-md:px-[20px] max-lg:px-[40px]  max-xl:px-[70px] px-[128px] relative z-50 before:content-[''] before:absolute before:inset-0 before:bg-[#6F1511] before:z-0 rounded-2xl  overflow-hidden">
                    <div className='absolute inset-0 z-10'>
                        <img src="images/benefits-bg.png" alt="Our Agency" className='h-full w-full object-cover' />
                    </div>
                    <div className='relative z-20'>
                        <div className="mb-3">
                            <span className="font-montserrat text-[14px] text-[#DC2D26] font-semibold">
                                What We do
                            </span>
                        </div>
                        <h4
                            ref={benefitsHeadingRef}
                            className="leading-tight max-md:text-[26px] max-lg:text-[36px] max-xl:text-[45px] text-[66px] font-extrabold text-white leading-tight max-w-[747px] font-montserrat"
                        >
                            {"Benefits Of Choosing Our Agency".split("").map((char, index) => (
                                <span key={index} className="benefit-char inline-block">
                                    {char === " " ? "\u00A0" : char}
                                </span>
                            ))}
                        </h4>
                        <div ref={paragraphRef} className='mt-6 text-white max-md:text-[16px] text-[18px] font-montserrat max-w-[632px]'>
                            <p>
                                We deliver visually charming, innovative and point-rich web results centered towards your business.
                            </p>
                            <br />
                            <p>
                                Our Sagmetic Infotech programs are enforced to drive real growth to your business. You can anticipate the highest norms of specialized excellence and true professionalism from us.

                            </p>
                        </div>
                    </div>

                    <div
                        ref={containerRef}
                        className="max-xl:bottom-0   max-xl:right-0 max-xl:relative  max-xl:mt-8 absolute bottom-10 right-10 z-10"
                    />



                </div>
            </div>
        </div>
    )
}

export default OurAgency