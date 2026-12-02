
import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function AboutServices() {

    const sectionRef = useRef(null);

    const services = [
        "WEBSITE DEVELOPMENT",
        "APP DEVELOPMENT",
        "SEARCH ENGINE OPTIMIZATION",
        "AND MORE"
    ];


    useLayoutEffect(() => {
        const ctx = gsap.context(() => {

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 95%",
                    end: "bottom 50%",
                    scrub: 1,
                    // markers: true, // Enable while testing
                }
            });

            // Small heading
            tl.fromTo(
                ".service-label",
                {
                    y: 30,
                    opacity: 0,
                },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.5,
                }
            );

            // Website design heading
            tl.fromTo(
                ".service-title",
                {
                    y: 100,
                    opacity: 0,
                    clipPath: "inset(0 0 100% 0)",
                },
                {
                    y: 0,
                    opacity: 1,
                    clipPath: "inset(0 0 0% 0)",
                    duration: 1,
                    ease: "power2.out",
                },
                "-=0.2"
            );

            // Marquee
            tl.fromTo(
                ".service-marquee",
                {
                    y: 40,
                    opacity: 0,
                },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.7,
                },
                "-=0.4"
            );

            // Background graphic design text
            tl.fromTo(
                ".service-bg-text",
                {
                    x: 100,
                    opacity: 0,
                },
                {
                    x: 0,
                    opacity: 0.07,
                    duration: 1,
                },
                "-=0.5"
            );

            // Main service headings
            tl.fromTo(
                ".service-item",
                {
                    y: 100,
                    opacity: 0,
                    clipPath: "inset(0 0 100% 0)",
                },
                {
                    y: 0,
                    opacity: 1,
                    clipPath: "inset(0 0 0% 0)",
                    duration: 1,
                    stagger: 0.2,
                    ease: "power2.out",
                },
                "-=0.3"
            );

        }, sectionRef);

        return () => ctx.revert();

    }, []);


    return (
        <section
            ref={sectionRef}
            className="relative overflow-hidden bg-white max-md:pb-[50px] max-xl:pb-[70px] max-2xl:pb-[100px] pb-[130px]"
        >

            <div className="relative mx-auto max-w-[1920px] px-[15px] md:px-[30px]">

                {/* First Heading */}
                <div className="relative z-10 flex justify-center">
                    <h2 className="service-title font-gaucho text-center max-md:text-[36px] max-lg:text-[50px]  max-xl:text-[70px] max-2xl:text-[90px] max-3xl:text-[100px] text-[136px] leading-[1.1] tracking-[-0.5px] text-black ">
                        WEBSITE DESIGN
                    </h2>
                </div>

                {/* Faded Background Text */}
                <div className="pointer-events-none absolute left-1/2 max-md:top-[17%] max-3xl:top-[19%] top-[17%] z-0 w-full -translate-x-1/2 overflow-hidden text-center">
                    <span className="service-bg-text font-gaucho block whitespace-nowrap max-md:text-[38px] max-lg:text-[50px]  max-xl:text-[70px] max-2xl:text-[90px] max-3xl:text-[100px]  text-[136px] leading-none text-black opacity-0 ">
                        GRAPHIC DESIGN
                    </span>
                </div>

                {/* Infinite Marquee */}
                <div className="service-marquee relative z-10 max-md:mt-3 max-lg:mt-7 max-xl:mt-9 mt-12 w-full overflow-hidden">

                    <div className="marquee-track flex w-max">

                        {[0, 1].map((group) => (
                            <div
                                key={group}
                                className="flex shrink-0 items-center"
                                aria-hidden={group === 1}
                            >
                                {Array.from({ length: 7 }).map((_, index) => (
                                    <span
                                        key={index}
                                        className="whitespace-nowrap px-[25px] font-montserrat max-md:text-[14px] max-lg:text-[16px] text-[18px] font-semibold text-black"
                                    >
                                        [ MORE ABOUT SERVICE ]
                                    </span>
                                ))}
                            </div>
                        ))}

                    </div>

                </div>

                {/* Main Services */}
                <div className="relative z-10 max-md:mt-3 mt-[25px] flex flex-col items-center text-center">

                    {services.map((service, index) => (

                        <div
                            key={index}
                            className="w-full overflow-hidden"
                        >
                            <h2
                                className="service-item font-gaucho max-md:text-[36px] max-lg:text-[50px]  max-xl:text-[70px] max-2xl:text-[90px] max-3xl:text-[100px]  text-[136px] leading-[1.12] tracking-[-0.4px] text-black "
                            >
                                {service}
                            </h2>
                        </div>

                    ))}

                </div>

            </div>

        </section>
    );
}

export default AboutServices;
