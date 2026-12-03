
import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const Benefits = () => {

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      offset: 100,
      easing: "ease-in-out",
    });
  }, []);

  const benefits = [
    "Bonuses",
    "Festival Parties",
    "Friendly Environment",
    "Continues Learning",
  ];

  return (
    <section className="w-full bg-white max-md:py-[50px] max-lg:py-[70px] max-2xl:py-[100px] py-[120px] overflow-hidden">
      <div className="container">
        <div className="font-montserrat grid  grid-cols-12 items-center gap-7 ">


          <div data-aos="fade-right" className="max-xl:col-span-12 col-span-5"> {/* BENEFITS LIST */}

            <h5 className="h5-46  font-extrabold leading-tight text-black ">
              Benefits Of Choosing
              <br />
              Our Agency
            </h5>

            <p className="mt-4 max-xl:text-[16px] max-3xl:text-[17px] text-[18px]  leading-[1.8]  text-[#807F7F]">
              Joining our team means becoming part of a dynamic and
              innovative organization that values creativity, collaboration,
              and growth. You will have the chance to work on fascinating
              projects, hone your abilities, and have a real impact on the
              world as a member of our team. We provide flexible scheduling
              options, excellent pay, and a welcoming atmosphere for all
              employees. Join our team to develop your career!
            </p>

           
            <div className="mt-5 grid max-md:grid-cols-1 grid-cols-2 gap-x-6 gap-y-4">

              {benefits.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 text-[16px] text-[#807F7F] "
                >
                  <svg
                    className="h-4.5 w-4.5 shrink-0 text-[#DC2D26]"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.78-9.72a.75.75 0 00-1.06-1.06L9 10.94 7.28 9.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.06 0l4.25-4.25z"
                      clipRule="evenodd"
                    />
                  </svg>

                  {item}
                </div>
              ))}

            </div>

            {/* BUTTON */}
            <button
              onClick={() => {
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="cta mt-7 rounded-full  px-5 py-2.5 text-[16px] font-medium text-white "
            >
              Drop Your CV
            </button>

          </div>

          <div
            data-aos="fade-left"
            className="max-xl:pl-0 pl-5 max-xl:col-span-12 col-span-6 grid max-md:h-full h-[580px] max-md:grid-cols-1 grid-cols-2 grid-rows-2 gap-5"
          >

            <div className="row-span-2 h-full overflow-hidden rounded-xl">
              <img
                src="/images/benefit-img1.png"
                alt="Employee working in a modern office"
                className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
              />
            </div>

            <div className="h-full overflow-hidden rounded-xl">
              <img
                src="/images/benefit-img2.png"
                alt="Team collaborating in an office"
                className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
              />
            </div>

          
            <div className="h-full overflow-hidden rounded-xl">
              <img
                src="/images/benefit-img3.png"
                alt="Digital marketing and analytics"
                className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
              />
            </div>
          </div>


        </div>

      </div>


    </section>
  );
};

export default Benefits;
