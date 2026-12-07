
const EXPERTISE_ITEMS = [
  {
    id: 1,
    icon: "images/01.svg",
    image: "expr1.png",
    title: "Understand",
    description:
      "We begin by understanding your business, audience, challenges, and objectives to identify the right direction.",
  },
  {
    id: 2,
    icon: "images/02.svg",
    image: "expr2.png",
    title: "Strategize",
    description:
      "We develop a clear strategy based on your goals, audience, and business requirements.",
  },
  {
    id: 3,
    icon: "images/03.svg",
    image: "expr3.png",
    title: "Create",
    description:
      "We combine creativity and technology to build meaningful digital experiences.",
  },
  {
    id: 4,
    icon: "images/04.svg",
    image: "expr4.png",
    title: "Deliver",
    description:
      "We deliver effective digital solutions that support growth and long-term success.",
  },
];

export default function TechnologyExpertiseSection() {
  return (
    <section
      id="technology-expertise"
      className="relative w-full bg-white text-[#000000] -mt-px pt-20 pb-20 lg:pt-20 lg:pb-24"
    >
      {/* Circuit Line */}
      {/* <div className="absolute pointer-events-none h-[100%] w-[100%] top-[-120px] right-0 max-3xl:top-[0px] max-3xl:h-[50%]">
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
      </div> */}

      <div className="container">
        <div className="relative z-10 ">
          <div className=" mx-auto text-center">
            <div className="expert-top  mx-auto">
              <span className="text-[#DC2D26] text-[16px] mb-[10px] mt-[20px] inline-block font-bold font-['Montserrat']">
                Our Approach
              </span>

              <h2 className="overflow-visible mx-auto font-futura-headline font-extrabold text-[#000000] tracking-[0]">
                Bring To Gether Technology, Creativity And <br />
                <span className="block font-instrument-serif mt-[-10px] italic font-normal text-[#DC2D26]">
                  AI Expertise
                </span>
              </h2>
            </div>

            <p
              className="mt-5 max-w-[780px] mx-auto text-[#000000] text-[22px] max-3xl:text-[16px] leading-[1.5] max-3xl:mt-4"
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

          {/* Dynamic Expertise Boxes */}
          <div className="expertise-boxes grid max-md:grid-cols-1 max-xl:grid-cols-2 grid-cols-4 gap-[30px] mt-[50px]">
            {EXPERTISE_ITEMS.map((item) => (
              <div className="exprt-bx max-2xl:pt-10 pt-12 relative" key={item.id}>
                <div className="absolute top-0 left-0">
                  <img
                    src={item.icon}
                    alt="Number"   
                     className="max-2xl:max-w-[115px] max-2xl:h-[80px] object-contain"             
                  />
                </div>
                <div className="exprt-img">
                  <img
                    src={window.getImage(item.image)}
                    alt={item.title}
                    className="max-md:w-[50px] max-lg:max-w-[55px]"
                  />
                </div>

                <h6 className="font-futura-headline font-bold mt-4">
                  {item.title}
                </h6>

                <p className="text-[#524E4E] max-lg:text-[16px] max-3xl:text-[17px] text-[18px]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
