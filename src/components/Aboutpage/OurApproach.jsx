
import React, { useLayoutEffect, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';


gsap.registerPlugin(ScrollTrigger);

function OurApproach() {

    const cardsRef = useRef(null);
    const sectionRef = useRef(null);

    const approachData = [
        {
            number: "1",
            title: <>Fill out<br />the contact form</>,
            description:
                "Simplifying the shift to digital-first operations, empowering businesses to thrive in the digital economy.",
        },
        {
            number: "2",
            title: <>Have a call<br />with our experts</>,
            description:
                "Facilitating a smooth transition to digital-first models, helping businesses stay competitive in a digital world.",
        },
        {
            number: "3",
            title: <>Optimize<br />your business</>,
            description:
                "We streamline the shift to digital-first operations, enabling businesses to thrive in the digital economy.",
        },
    ];

    const innovationHeadingRef = useRef(null);

    useEffect(() => {
        const heading = innovationHeadingRef.current;

        if (!heading) return;

        const ctx = gsap.context(() => {
            const letters = heading.querySelectorAll(".innovation-char");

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

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
        const cards = gsap.utils.toArray(".approach-card");

        gsap.set(cards, {
            autoAlpha: 0,
            y: 45,
        });

        const cardsTimeline = gsap.timeline({
            scrollTrigger: {
                trigger: cardsRef.current,
                start: "top 82%",
                end: "bottom 55%",
                scrub: 1.2,
                markers: false,
            },
        });

        cardsTimeline.to(cards, {
            autoAlpha: 1,
            y: 0,
            duration: 1,
            stagger: {
                each: 0.18,
                from: "start",
            },
            ease: "power3.out",
        });

    }, sectionRef);

    return () => ctx.revert();
}, []);

    return (
        <section
            ref={sectionRef}
            className="bg-white py-[60px]  md:py-[85px] lg:py-[150px]"
        >

            <div className="container">

                {/* Heading */}
                <div >

                    <span className="mb-4 block text-[16px] font-semibold text-[#DC2D26]">
                        Our approach
                    </span>

                    <h4
                        ref={innovationHeadingRef}
                        className="font-montserrat max-w-[583px] max-md:text-[26px] font-extrabold leading-[1.12] text-black max-lg:text-[34px] max-xl:text-[38px] text-[46px]"
                    >
                        {"Driven by innovation. Powered by expertise.".split("").map((char, index) => (
                            <span key={index} className="innovation-char inline-block">
                                {char === " " ? "\u00A0" : char}
                            </span>
                        ))}
                    </h4>

                </div>

                {/* Approach Cards */}
                <div
                    ref={cardsRef}
                    className="max-lg:mt-7 max-xl:mt-9 mt-14 grid max-lg:grid-cols-1 gap-5 max-xl:grid-cols-2 grid-cols-3"
                >
                    {approachData.map((item, index) => (
                        <div
                            key={item.number}
                            className="approach-card group max-lg:p-[20px] max-xl:p-[30px] p-[40px] overflow-hidden rounded-xl border border-[#0000000F] bg-white transition-all duration-300 hover:shadow-[70px_36px_94px_0px_#0126391C]"
                        >

                            {/* Number */}
                            <div className="flex justify-end">
                                <div className="flex max-md:h-[40px] max-md:w-[40px] max-lg:h-[50px] max-lg:w-[50px] h-[66px] w-[66px] items-center justify-center rounded-full border border-[#F5DCDD] max-md:text-[16px] max-lg:text-[20px] text-[24px] mb-5 font-semibold text-[#DC2D26]">
                                    {item.number}
                                </div>
                            </div>

                            {/* Card Title */}
                            <h5 className="font-montserrat mb-[8px] max-md:text-[20px] font-bold leading-[1.2] text-black max-lg:text-[22px] max-2xl:text-[26px] text-[30px]">
                                {item.title}
                            </h5>

                            {/* Card Description */}
                            <p className="max-md:text-[16px] text-[18px] font-normal leading-[1.5] text-[#807F7F]">
                                {item.description}
                            </p>

                        </div>
                    ))}
                </div>
            </div>

        </section>
    );
}

export default OurApproach;
