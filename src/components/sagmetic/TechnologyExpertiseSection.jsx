export default function TechnologyExpertiseSection() {
  return (
    <section
      id="technology-expertise"
      className="relative w-full bg-white text-[#000000] -mt-px pt-24 pb-20 lg:pt-32 lg:pb-24"
    >
      {/* Circuit Line */}
      <div className="absolute pointer-events-none h-[100%] w-[100%] top-[-120px] right-0 max-3xl:top-[0px] max-3xl:h-[50%]">
        <svg
          aria-hidden="true"
          viewBox="0 0 1600 680"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 w-full h-full z-0"
        >
          <path
            d="M 1248 0 L 1248 90 L 1040 160 L 800 160"
            fill="none"
            stroke="rgba(220,45,38,0.12)"
            strokeWidth="1.5"
          />
          <path
            d="M 1248 0 L 1248 90 L 1040 160 L 800 160"
            fill="none"
            stroke="#DC2D26"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <div className="container-fluid">
        <div className="relative z-10 max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="max-w-[1160px] mx-auto text-center">
            <div className="expert-top max-w-[900px] mx-auto">
              <span className="text-[#DC2D26] text-[16px] mb-[10px] mt-[20px] inline-block font-bold font-['Montserrat']">
                Our Approach
              </span>

              <h2 className="overflow-visible font-futura-headline font-extrabold text-[#000000] tracking-[0]">
                Bring To Gether Technology, Creativity And{" "}
                <span className="inline-block font-instrument-serif mt-[-20px] italic font-normal text-[#DC2D26]">
                  AI Expertise
                </span>
              </h2>
            </div>

            <p
              className="mt-5 max-w-[850px] mx-auto text-[#524E4E] text-[22px] max-3xl:text-[16px] leading-[1.5] max-3xl:mt-4"
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontWeight: 400,
              }}
            >
              Technology alone doesn't create great digital experiences. It
              takes a clear strategy, thoughtful design, and the right technical
              expertise. At Sagmetic, we bring these elements together to
              deliver digital solutions that solve problems, improve customer
              experiences, and create opportunities for business growth.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
