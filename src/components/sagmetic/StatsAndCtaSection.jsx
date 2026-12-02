import bigBtnBg from "../../assets/big-btn-bg.png";
const STAT_CARDS = [
  {
    value: "6+",
    label: "Years of Experince",
    badgeBg: "#e2d5ff",
    wrapperOffsetClass: "lg:mt-0",
    iconSrc: "/images/experience.png",
    iconAlt: "Years of Experience icon",
  },
  {
    value: "35+",
    label: "Skilled Professionals",
    badgeBg: "#FFE8DE",
    wrapperOffsetClass: "mt-6 sm:mt-12 lg:mt-20",
    iconSrc: "/images/professionals.png",
    iconAlt: "Skilled Professionals icon",
  },
  {
    value: "3.6K",
    label: "Projects Worldwide",
    badgeBg: "#CCE4FF",
    wrapperOffsetClass: "lg:mt-0",
    iconSrc: "/images/projects.png",
    iconAlt: "Projects Worldwide icon",
  },
  {
    value: "95%",
    label: "Affordable Cost",
    badgeBg: "#DEF5EC",
    wrapperOffsetClass: "mt-6 sm:mt-12 lg:mt-20",
    iconSrc: "/images/cost.png",
    iconAlt: "Affordable Cost icon",
  },
];

export default function StatsAndCtaSection() {
  return (
    <section
      id="stats-cta"
      className="relative w-full bg-white text-[#050505] overflow-hidden pt-16 pb-20 lg:pt-24 lg:pb-28"
    >
      {/* Subtle Oversized Watermark Typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute top-4 left-1/2 -translate-x-1/2 font-futura-headline font-extrabold uppercase text-[96px] sm:text-[150px] lg:text-[210px] leading-none tracking-[0.04em] text-zinc-100/90 whitespace-nowrap"
      >
        SAGMETIC
      </div>

      <div className="container">
        <div className="relative">
          {/* Stat Cards */}
          <div className="w-full flex flex-wrap xl:flex-nowrap items-start justify-center gap-6 lg:gap-8 py-4 lg:py-8">
            {STAT_CARDS.map((card) => (
              <div
                key={card.label}
                className={`w-full sm:w-[calc(50%-12px)] xl:w-1/4 xl:max-w-[331px] min-w-0 ${card.wrapperOffsetClass}`}
              >
                <div className="w-full min-h-[331px] rounded-[25px] bg-white border border-zinc-100 shadow-[0_18px_45px_rgba(15,15,15,0.06)] px-4 sm:px-5 lg:px-6 py-8 flex flex-col items-center justify-center text-center transition-transform duration-300 hover:-translate-y-1.5">
                  {/* Icon Badge */}
                  <div
                    style={{ backgroundColor: card.badgeBg }}
                    className="w-[67px] h-[67px] shrink-0 rounded-full flex items-center justify-center shadow-sm mb-6 p-3.5"
                  >
                    <img
                      src={card.iconSrc}
                      alt={card.iconAlt || card.label}
                      className="w-full h-full object-contain"
                    />
                  </div>

                  {/* Number */}
                  <div className="font-futura-headline font-bold text-[#050505] text-[60px] max-3xl:text-[30px] leading-none tracking-[0]">
                    {card.value}
                  </div>

                  {/* Paragraph */}
                  <p className="mt-3 font-['Montserrat',sans-serif] font-semibold text-[#807F7F] text-[20px] max-3xl:text-[17px] leading-[30px] tracking-[0]">
                    {card.label}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom CTA Box */}
          <div className="common-brown-bx  mt-16 lg:mt-24 max-w-[1440px] w-full mx-auto  rounded-[28px] border border-[#6F1511]/45 bg-[#3B0A08] py-[120px] sm:px-12 py-16 flex flex-col items-center justify-center text-center text-white relative overflow-hidden">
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
                From concept to deployment — we turn your ideas into
                intelligent, high-performance digital products.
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
      </div>
    </section>
  );
}
