import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);



function Opportunities() {
    const textRef = useRef(null);

    useEffect(() => {
        const split = new SplitText(textRef.current, {
            type: "words, chars",
            wordsClass: "word",
            charsClass: "char",
        });

        // Initial state: all letters grey
        gsap.set(split.chars, {
            color: "#BDBDBD",
            textShadow: "0px 0px 0px rgba(222,45,38,0)",
        });

        const animation = gsap.timeline({
            scrollTrigger: {
                trigger: textRef.current,
                start: "top 85%",
                end: "top 35%",
                scrub: 1,
            },
        });

        split.chars.forEach((char, index) => {
            const position = index * 0.15;

            // Active letter gets red glow
            animation.to(
                char,
                {
                    color: "#DE2D26",
                    textShadow:
                        "0 0 5px rgba(222,45,38,0.9), 0 0 12px rgba(222,45,38,0.7), 0 0 22px rgba(222,45,38,0.4)",
                    duration: 0.5,
                },
                position,
            );

            // Letter becomes black after the glow
            animation.to(
                char,
                {
                    color: "#000000",
                    textShadow: "0 0 0px rgba(222,45,38,0)",
                    duration: 0.5,
                },
                position + 0.5,
            );
        });

        return () => {
            animation.scrollTrigger?.kill();
            animation.kill();
            split.revert();
        };
    }, []);




    const wordHeadingRef = useRef(null);

    const words = ["Trending", "Opportunities"];

    useEffect(() => {
        const ctx = gsap.context(() => {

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
                    start: "top 90%",
                    end: "bottom 50%",
                    scrub: 1,
                    markers: false,
                },
            });

        }, wordHeadingRef);

        return () => ctx.revert();
    }, []);



    return (
        <>
            <section className="max-md:pt-[50px] max-lg:pt-[70px] max-2xl-[100px] pt-[120px] pb-[46px]">
                <div className="container">
                    {/* <h2 className="font-gaucho text-center uppercase ">
                        Trending Opportunities
                    </h2> */}


                    <div className="text-center uppercase mb-4">
                        <h2
                            ref={wordHeadingRef}
                            className="h2-106 font-gaucho font-medium text-center leading-[0.95]"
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

                    <div className="single-text-content max-w-[1106px] max-3xl:max-w-[700px] text-center mx-auto ">
                        <p
                            ref={textRef}
                            className="text-[26px] font-medium font-montserrat max-3xl:text-[22px]"
                        >
                            Join our team and work with specialists in each of their fields.
                            Improve your abilities every day by working with the top professionals in the field. Take a look at our career options and start down the path to excellence in your field.
                        </p>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Opportunities