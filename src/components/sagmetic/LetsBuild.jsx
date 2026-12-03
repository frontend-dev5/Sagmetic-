import React from "react";
import bigBtnBg from "../../assets/big-btn-bg.png";

const LetsBuild = () => {
  return (
    <section className="w-full">
      <div className="container">
        {/* Bottom CTA Box */}
        <div className="common-brown-bx  max-w-[1440px] w-full mx-auto  rounded-[28px] border border-[#6F1511]/45 bg-[#3B0A08] py-[120px] sm:px-12 py-16 flex flex-col items-center justify-center text-center text-white relative overflow-hidden">
          {/* Background Image + Overlay */}
          <img
            src={bigBtnBg}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center common-brown-zoom"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[#4A0D0A]/65"
          />

          <div className="relative z-10 max-w-[1060px] mx-auto flex flex-col items-center">
            {/* Heading */}
            <h2 className="overflow-visible font-futura-headline font-extrabold text-white max-w-[600px]">
              Have an Idea? Let&apos;s Build <br />
              <span className="font-instrument-serif italic font-normal text-[#FF8A7A]">
                It with AI.
              </span>
            </h2>

            {/* Paragraph */}
            <p className="mt-4 max-w-[680px] font-['Montserrat',sans-serif] font-normal text-white/90 text-[22px] max-3xl:text-[17px]">
              From concept to deployment — we turn your ideas into intelligent,
              high-performance digital products.
            </p>

            {/* Button */}
            <div className="big-btn-wrap mt-[40px] max-3xl:mt-[20px]">
              <button type="button" className="mt-10 cta cta-big ">
                {" "}
                Get a Free Consultation
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LetsBuild;
