import smallLogo from "../../assets/sagmetic-small-logo.png";

const CAPABILITIES = [
  "AI Integration",
  "Web & App Development",
  "UI/UX Design",
  "Performance & SEO",
];

function MetaMaskHoverButton({ children, onClick, variant = "primary" }) {
  const isPrimary = variant === "primary";

  return (
    <button
      type="button"
      onClick={onClick}
      className={`group relative w-[230px] h-[54px] rounded-[160px] overflow-hidden flex items-center justify-center cursor-pointer transition-colors duration-900 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isPrimary
          ? "bg-[#DC2D26] text-[#FFFFFF]"
          : "bg-transparent border border-[#DC2D26] text-[#000000] hover:text-[#FFFFFF]"
      }`}
      style={{
        fontFamily: "'Montserrat', sans-serif",
        fontWeight: 500,
        fontSize: "16px",
        lineHeight: "100%",
        letterSpacing: "0%",
      }}
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 m-auto h-[260px] w-[260px] rounded-full scale-0 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-[transform,opacity] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isPrimary ? "bg-[#9f1914]" : "bg-[#DC2D26]"
        }`}
      />

      <span className="relative  block h-[18px] overflow-hidden leading-[18px]">
        <span className="block transition-transform duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-[120%]">
          {children}
        </span>

        <span
          aria-hidden="true"
          className="block absolute inset-0 -translate-y-[120%] transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0"
        >
          {children}
        </span>
      </span>
    </button>
  );
}

export default function AboutSagmeticSection({
  onBuildClick,
  onExploreAiClick,
}) {
  return (
    <section
      id="about"
      className="relative w-full bg-white text-[#09090B] pt-[80px] pb-10"
    >
      <div className="container">
        <div className="relative ">
          {/* Top Eyebrow + Hairline */}
          <div className="flex items-center gap-6 mb-10 lg:mb-12">
            <span
              className="text-[12px] font-medium tracking-[0.02em] text-[#DC2D26] shrink-0"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              About Sagmetic Infotech
            </span>

            <div className="h-px flex-1 bg-zinc-200/90" />
          </div>

          {/* section heading */}
          <h3 className="overflow-visible font-['Futura_Now_Headline'] text-[#050505] tracking-[-0.02em] max-3xl:max-w-[840px] max-2xl:max-w-[600px]">
            We Design, Code Build Smart{" "}
            <span
              aria-hidden="true"
              className="inline-flex items-center justify-center w-8 h-8 xl:w-9 xl:h-9 rounded-full bg-[#DC2D26] text-white text-base align-middle ml-1 max-lg:h-5 max-lg:w-5"
            >
              ✦
            </span>{" "}
            <br />
            Digital Experiences with the{" "}
            <span className="font-instrument italic font-normal text-[#DC2D26]  ">
              Power of AI.
            </span>
          </h3>

          {/* Main Content box  */}
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between ">
            {/* left col */}
            <div className=" w-[60%]  min-w-0 max-xl:w-[60%] max-lg:w-full">
              {/* Paragraphs */}
              <div
                className="max-w-[780px] text-[#3F3F46] text-[22px] max-3xl:text-[16px]  max-2xl:text-[15px] font-normal mt-6 max-sm:text-[14px]"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                <p>
                  At Sagmetic, we believe great digital experiences are built
                  through the right combination of creativity, strategy, and
                  technology.
                </p>

                <p className="leading-[1.5] mt-6 mb-6 max-lg:mt-4  max-lg:mb-4">
                  We are a digital solutions company focused on helping
                  businesses transform ideas into meaningful digital products.
                  Our approach goes beyond designing attractive interfaces. We
                  focus on creating solutions that are functional,
                  user-friendly, scalable, and aligned with real business
                  objectives.
                </p>

                <p>
                  Whether you need a new website, a custom application,
                  AI-powered automation, or a stronger digital presence, we
                  bring the expertise and problem-solving mindset to make it
                  happen.
                </p>
              </div>

              {/* Buttons */}
              <div className="mt-14 flex gap-7 max-2xl:gap-3 max-2xl:mt-[40px] max-sm:flex-col text-center">
                <a href="" className="cta">
                  Let’s Build Together
                </a>

                <a href="" className="cta cta-trans">
                  Explore AI Solutions
                </a>
              </div>
            </div>

            {/* Right Column: Arch Side Box */}
            <div className="w-[40%]  flex-none flex justify-center lg:justify-end relative max-3xl:mt-[80px] max-lg:mt-0 max-lg:w-full max-sm:mt-[40px]">
              <div className="relative w-full w-[514px] lg:w-[414px] h-[421px] border border-[#DC2D26]/35 bg-[#DC2D26]/[0.02] rounded-tl-[230px] rounded-tr-[230px] rounded-bl-[10px] rounded-br-[10px] px-6 pt-20 pb-8 flex flex-col items-center justify-center text-center max-sm:h-[300px]">
                <div className="absolute top-[50px] right-[50px] -translate-y-1/2 w-14 h-14 flex items-center justify-center max-sm:top-[50px] max-sm:right-[10px]">
                  <img
                    src={smallLogo}
                    alt=""
                    aria-hidden="true"
                    className="min-w-[100px] max-md:min-w-[80px]"
                  />
                </div>

                <ul className="space-y-3 text-[#DC2D26] font-instrument-serif text-[32px] max-2xl:text-[25px]">
                  {CAPABILITIES.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
