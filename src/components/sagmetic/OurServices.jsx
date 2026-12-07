
import React from "react";
import {
 ArrowUpRight,
} from "lucide-react";

const services = [
  {
    title: "Website Design",
    description:
      "Create a strong first impression with professionally designed websites that combine visual appeal, intuitive navigation, and user-focused experiences. Our website design approach focuses on brand identity, usability, responsive layouts, and conversion-focused design to help turn visitors into customers.",
    icon: "images/our-exp-img1.svg",
  },
  {
    title: "Website Development",
    description:
      "Turn your ideas into powerful digital platforms with reliable, scalable, and performance-focused website development. We build responsive websites and custom web solutions with an emphasis on functionality, security, maintainability, and seamless user experiences.",
    icon: "images/our-exp-img2.svg",
  },
  {
    title: "App Development",
    description:
      "Bring your business ideas to life with applications designed around your users and business requirements. From planning and interface design to development and deployment, we focus on creating functional, intuitive, and scalable application experiences.",
    icon:"images/our-exp-img3.svg",
  },
  {
    title: "AI Solutions",
    description:
      "Make your business smarter with practical AI solutions and intelligent integrations. We help businesses explore AI opportunities, automate workflows, integrate intelligent tools, and improve the way their systems and teams operate.",
    icon: "images/our-exp-img4.svg",
  },
  {
    title: "SEO",
    description:
      "Improve your online visibility and connect with customers actively searching for your products or services. Our SEO approach focuses on technical optimization, keyword research, website structure, content improvements, and strategies that support sustainable organic growth.",
    icon: "images/our-exp-img5.svg",
  },
];

const ServiceCard = ({ service }) => {
  return (
    <div className="group flex flex-col border border-[#18192212] rounded-xl max-lg:p-5 p-7 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(0,0,0,0.05)]">

      <div className="mb-5">
        <img
          src={service.icon}
          alt={service.title}
          className=" object-contain max-lg:max-w-[50px] max-2xl:max-w-[60px]"
        />
      </div>

      <h6 className="h6-30 font-futura-headline font-bold text-[#171717] mb-2">
        {service.title}
      </h6>

      <p className="max-lg:text-[16px] max-3xl:text-[17px] text-[18px] leading-[1.7] text-[#524E4E]">
        {service.description}
      </p>

      <div className="mt-auto pt-5">
        <button
          aria-label={`Explore ${service.title}`}
          className="max-xl:w-9 max-xl:h-9 w-12 h-12 rounded-full border border-[#d7d7d7] flex items-center justify-center text-[#777] transition-all duration-300 group-hover:bg-[#dc4545] group-hover:border-[#dc4545] group-hover:text-white"
        >
          <ArrowUpRight size={15} />
        </button>
      </div>

    </div>
  );
};

const CTASection = () => {
  return (
    <div className="flex flex-col justify-center rounded-xl bg-[#DC2D2605] p-5 sm:p-6 border border-[#DC2D261A]">
      <div className="mb-5">
        <img src="images/our-exp-img6.svg" alt="Sagmetic Logo"  className="max-lg:max-w-[50px] max-2xl:max-w-[60px]" />
      </div>

      <h5 className="h5-40 leading-[1.2] font-bold text-[#d94343] mb-3">
        Ready to Take Your Business to the Next Level?
      </h5>

      <p className=" max-lg:text-[16px] max-3xl:text-[17px] text-[18px] leading-[1.7] text-[#777] mb-6">
        Let's bring your vision to life with the right strategy, creative
        thinking, and technology.
      </p>

      <button className="w-fit rounded-full bg-[#dc4545] text-white font-medium text-[16px] max-md:px-5  px-9 py-4 transition-all duration-300 hover:bg-[#000000]">
        Let's Discuss Your Project
      </button>
    </div>
  );
};

const OurServices = () => {
  return (
    <section className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto px-5 sm:px-8">

        {/* Section Heading */}
        <div className="grid grid-cols-12 gap-6 justify-between items-center mb-10">

          <div className="max-xl:col-span-12 col-span-6">
            <span className="text-[14px] font-semibold text-[#DC2D26]">
              Our Expertise
            </span>

            <h3 className="leading-[1.1] font-bold font-futura-headline text-black mt-2">
              Everything You Need
              <br />
              to Build, Grow &
              <br />
              <span className="font-serif italic font-normal text-[#dc4545]">
                Innovate
              </span>
            </h3>
          </div>

          <div className="max-xl:col-span-12 col-span-5">
            <p className="max-xl:max-w-full max-w-[520px]  ml-auto max-lg:text-[18px]  max:2xl-text-[20px] text-[24px] leading-[1.8] text-black ">
              From establishing your digital presence to developing intelligent
              business solutions, we provide a range of services that support
              your business at every stage.
            </p>
          </div>

        </div>

        {/* Services Grid */}
        <div className="grid max-lg:grid-cols-1 max-xl:grid-cols-2 grid-cols-3 gap-4">

          {services.map((service, index) => (
            <ServiceCard key={index} service={service} />
          ))}

          {/* CTA Card */}
          <CTASection />

        </div>

      </div>
    </section>
  );
};

export default OurServices;
