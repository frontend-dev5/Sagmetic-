import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function MarketingAgency() {
    const buttonRef = useRef(null);
    
    useLayoutEffect(() => {
    const ctx = gsap.context(() => {

        gsap.fromTo(
            buttonRef.current,
            {
                autoAlpha: 0,
                y: 50,
            },
            {
                autoAlpha: 1,
                y: 0,
                duration: 1,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: buttonRef.current,
                    start: "top 90%",
                    end: "top 60%",
                    scrub: 1,
                    markers: false,
                },
            }
        );

    }, buttonRef);

    return () => ctx.revert();
}, []);
    
    return (
        <>
            <section className="max-md:py-50px] max-lg:py-[70px] max-xl:py-[100px] py-[150px] px-[15px] md:px-[30px] lg:px-[50px] h-full w-full bg-[url('/images/noise-bg.png')] bg-cover bg-center bg-no-repeat">
                <div className=" mx-auto max-w-[1920px]">
                    <div className='mb-14 flex justify-center'>
                        <img src="/images/mark-agy-img.png" alt="" />
                    </div>
                    <div ref={buttonRef} 
                    className="relative z-20 -mt-7 flex justify-center">
                        <button
                            type="button"
                            className="group relative inline-flex max-md:text-[20px]  max-lg:text-[26px] max-xl:text-[32px] text-[40px]  max-md:py-4   max-lg:py-6  py-8 max-md:px-8  max-lg:px-16  max-xl:px-24 px-30  cursor-pointer items-center justify-center overflow-hidden rounded-xl bg-[#DC2D26] px-8 text-[#FFFFFF] "
                            style={{
                                fontFamily: "Montserrat, sans-serif",
                                fontWeight: 700,                               
                                lineHeight: "100%",
                            }}
                        >
                            <span
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-0 origin-center scale-x-0 rounded-md bg-[#09090B] transition-transform duration-600 ease-out group-hover:scale-x-100"
                            />

                            <span className="relative z-10">
                                Creativity Driven Marketing Agency
                            </span>
                        </button>
                    </div>

                </div>
            </section>
        </>
    )
}

export default MarketingAgency