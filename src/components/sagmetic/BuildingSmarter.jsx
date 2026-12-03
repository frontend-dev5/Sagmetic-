
import React from "react";
import { getImage } from "../../utils/images";

const SMARTER_CARDS = [
  {
    id: 1,
    image: "smart1.png",
    title: "Web & App Development",
    description:
      "Build digital platforms that are responsive, user-friendly, and designed to support your business as it grows.",
  },
  {
    id: 2,
    image: "smart2.png",
    title: "UI/UX Design",
    description:
      "Create intuitive digital experiences through thoughtful layouts, clear navigation, and user-centered design principles.",
  },
  {
    id: 3,
    image: "smart3.png",
    title: "Performance & SEO",
    description:
      "Improve website performance, search visibility, and user experience through technical optimization and strategic improvements.",
  },
  {
    id: 4,
    image: "smart4.png",
    title: "AI Integration",
    description:
      "Connect intelligent capabilities with your existing digital ecosystem to improve workflows and unlock new possibilities.",
  },
];

const BuildingSmarter = () => {
  return (
    <section id="buildingSmarter" className="pt-[100px]">
      <div className="container">
        {/* Section Top */}
        <div className="section-top text-center">
          <span className="text-[#DC2D26] text-[14px] font-montserrat font-bold max-sm:text-[12px]">
            Technology That Works For You
          </span>

          <h3 className="font-futura-headline font-extrabold">
            Building Smarter Digital <br />
            <span className="block font-instrument-serif italic text-[#DC2D26] font-normal mt-[-30px] max-3xl:mt-[-10px] max-2xl:mt-[0px]">
              Experiences with AI
            </span>
          </h3>

          <p className="text-[#524E4E] text-[22px] max-3xl:text-[17px] max-2xl:text-[16px] max-sm:text-[15px] max-sm:mt-[10px] font-montserrat max-w-[980px] max-3xl:max-w-[600px] mx-auto">
            Artificial intelligence is changing how businesses operate,
            communicate, and deliver value. We help you turn these possibilities
            into practical solutions.
          </p>
        </div>

        {/* Section Bottom */}
        <div className="section-btm grid grid-cols-2 max-sm:grid-cols-1  gap-10 max-xl:gap-[20px] mt-[43px]">
          {SMARTER_CARDS.map((card) => (
            <div
              key={card.id}
              className="smater-bx flex gap-4 p-[40px] max-3xl:p-[30px] max-sm:p-[20px] rounded-[20px] border border-transparent [background:linear-gradient(#fff,#fff)_padding-box,linear-gradient(90deg,rgba(220,45,38,0.36)_0%,rgba(220,45,38,0.064)_55.69%)_border-box] max-xl:flex-col"
            >
              <div className="sleft shrink-0 max-3xl:w-[80px] max-lg:w-[50px]" >
                <img
                  src={getImage(card.image)}
                  alt={card.title}
                />
              </div>

              <div className="sright">
                <h6 className="font-futura-headline font-bold mb-2">
                  {card.title}
                </h6>

                <p className="text-[#524E4E] text-[20px] max-3xl:text-[16px] max-2xl:text-[15px] max-sm:text-[14px] font-montserrat">
                  {card.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BuildingSmarter;
