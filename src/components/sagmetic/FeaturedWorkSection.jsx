export default function FeaturedWorkSection() {
  return (
    <section
      id="featured-work"
      className="relative z-10 w-full overflow-hidden bg-[#FFFFFF] text-[#000000] pt-24 pb-24 lg:pt-32 lg:pb-32"
    >
      {/* Background Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-45"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(0,0,0,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.035) 1px, transparent 1px)",
          backgroundSize: "160px 160px",
        }}
      />

      <div className="container">
        <div className="relative z-10">
          {/* Centered Header Block */}
          <div className="max-w-[1240px] mx-auto text-center">
            <p className="font-['Montserrat',sans-serif] font-semibold text-[14px] leading-none tracking-[0%] text-[#DC2D26]">
              Featured Work
            </p>

            {/* Main Heading */}
            <h2 className="mt-4 overflow-visible font-futura-headline font-extrabold text-[#000000] text-[42px] leading-[48px] sm:text-[72px] sm:leading-[80px] lg:text-[108px] lg:leading-[118px] tracking-[0]">
              AI-Enabled Digital <br />
              <span className="font-instrument-serif italic font-normal text-[#DC2D26] ">
                Solutions
              </span>
            </h2>

            {/* Subtitle */}
            <p className="mt-3 max-w-[680px] mx-auto font-['Montserrat',sans-serif] font-normal text-[#524E4E] text-[22px] max-3xl:text-[17px]">
              Real products, real impact — powered by modern technology and AI.
            </p>
          </div>

          {/* Showcase Image */}
          <div className="relative mt-12 sm:mt-16 max-w-[1600px] mx-auto">
            <div className="relative w-full h-[260px] sm:h-[380px] lg:h-[460px] rounded-[16px] overflow-hidden">
              <img
                src="/images/featuredshowcase.png"
                alt="Featured AI-enabled digital solution"
                className="w-full h-full object-cover object-center"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#FFFFFF] via-[#FFFFFF]/80 to-transparent"
              />
            </div>
          </div>

          {/* CTA Button */}
          <div className="relative z-20 -mt-7 flex justify-center">
           <a className="cta" href="">Explore Case Studies</a>
          </div>
        </div>
      </div>
    </section>
  );
}
