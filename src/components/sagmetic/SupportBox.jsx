import React from "react";
import bigBtnBg from "../../assets/big-btn-bg.png";

const SupportBox = () => {
  return (
    <section className="w-full max-md:mb-[50px] max-lg:mb-[70px] max-2xl:mb-[100px] mb-[120px]">
      <div className="container">
    
        <div className="common-brown-bx  max-w-[1260px] w-full mx-auto  rounded-[28px] border border-[#6F1511]/45 bg-[#3B0A08] max-md:py-12 max-md:px-4 max-lg:py-16 py-21 px-12  flex flex-col items-center justify-center text-center text-white relative overflow-hidden">
          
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
           
            <h4 className="overflow-visible h4-66 font-futura-headline font-extrabold text-white ">
              Full Project Support         
            </h4>

            <p className="mt-3 max-w-[680px] font-['Montserrat',sans-serif] font-normal text-white/90 max-md:text-[16px] text-[18px] max-3xl:text-[17px]">
              Have an idea but don't know where to start? No problem! We provide full project support from ideation to delivery.
            </p>

            <div className="big-btn-wrap mt-[40px] max-3xl:mt-[20px]">
              <button type="button" className="max-md:mt-6 mt-10 cta cta-big ">
                {" "}
                Support
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SupportBox;