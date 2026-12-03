
import React, { useLayoutEffect, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AOS from "aos";
import "aos/dist/aos.css";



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

    useEffect(() => {
        AOS.init({
            duration: 1000,
            easing: "ease-out",
            once: true,
            offset: 100,
        });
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
                    start: "top 95%",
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
                    <h5
                        data-aos="fade-up"
                        data-aos-once="true"
                        className="font-montserrat max-w-[583px] h5-46 font-extrabold leading-[1.12] text-black"
                    >
                        Driven by innovation. Powered by expertise.
                    </h5>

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
                                <div className="flex max-md:h-[40px] max-md:w-[40px] max-lg:h-[50px] max-lg:w-[50px] h-[66px] w-[66px] items-center justify-center rounded-full border border-[#F5DCDD] max-md:text-[16px] max-lg:text-[20px] text-[24px] max-lg:mb-3 mb-5 font-semibold text-[#DC2D26]">
                                    {item.number}
                                </div>
                            </div>

                            {/* Card Title */}
                            <h6 className=" h6-30 font-montserrat mb-[8px]  font-bold leading-[1.2] text-black ">
                                {item.title}
                            </h6>

                            {/* Card Description */}
                            <p className="max-md:text-[16px] max-3xl:text-[17px] text-[18px] font-normal leading-[1.5] text-[#807F7F]">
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
