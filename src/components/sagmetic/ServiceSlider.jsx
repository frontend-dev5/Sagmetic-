
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import {
  Globe,
  Code2,
  Database,
  ShoppingCart,
  Layers,
  Cloud,
  ChevronRight,
} from "lucide-react";

import "swiper/css";
import "swiper/css/pagination";

const servicesData = [
  {
    title: "CMS",
    items: [
      "WordPress",
      "Wix",
      "Magento",
      "HubSpot",
      "Webflow",
      "Joomla",
      "Shopify",
      "Craft CMS",
      "Squarespace",
    ],
    icon: Globe,
  },
  {
    title: "PHP Frameworks",
    items: [
      "Laravel",
      "CakePHP",
      "Drupal",
      "CodeIgniter",
      "Yii Framework",
      "Smart Frame PHP",
      "Symfony",
      "FuelPHP",
    ],
    icon: Code2,
  },
  {
    title: "Web Services",
    items: ["JSON", "XML", "Ajax"],
    icon: Cloud,
  },
  {
    title: "Databases",
    items: [
      "MySQL",
      "MongoDB",
      "PostgreSQL",
      "SQL Server",
      "Redis",
      "Firebase",
    ],
    icon: Database,
  },
  {
    title: "Frontend Technologies",
    items: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React JS",
      "Vue JS",
      "Tailwind CSS",
      "Bootstrap",
    ],
    icon: Layers,
  },
  {
    title: "E-Commerce",
    items: [
      "Shopify",
      "WooCommerce",
      "Magento",
      "OpenCart",
      "BigCommerce",
    ],
    icon: ShoppingCart,
  },
];

const ServicesSlider = () => {
  return (
    <section className="relative w-full overflow-hidden  max-md:pb-12  max-lg:pb-15 max-2xl:pb-22 pb-30 max-md:pt-30 max-lg:pt-35 max-xl:pt-40 max-2xl:pt-45 max-3xl:pt-50 pt-60 "
      style={{
    backgroundImage: "url('/images/noise-bg.png')",
  }}>

      {/* Background texture */}
      <div className="pointer-events-none absolute  inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.35'/%3E%3C/svg%3E\")",
        }}
      />
       {/* Background Heading */}
        <div className="pointer-events-none absolute left-1/2  top-20 z-0 w-[65%] -translate-x-1/2 ">
          <img
            src="/images/Services.svg"
            alt=""
            className="w-full object-contain"
          />
        </div>

      <div className="container relative mx-auto px-4 sm:px-6">

       

        {/* Slider */}
        <div className="relative z-10 mx-auto  overflow-hidden pt-0">

          <Swiper
            modules={[Pagination]}
            slidesPerView={1}
            slidesPerGroup={1}
            spaceBetween={20}
            speed={800}
            pagination={{
              clickable: true,
              el: ".services-pagination",
            }}
            breakpoints={{
              640: {
                slidesPerView: 2,
                slidesPerGroup: 2,
                spaceBetween: 20,
              },
              1024: {
                slidesPerView: 3,
                slidesPerGroup: 3,
                spaceBetween: 20,
              },
            }}
            className="servicesSwiper overflow-hidden"
          >

            {servicesData.map((service, index) => {
              const Icon = service.icon;

              return (
                <SwiperSlide key={index} className="h-auto font-montserrat">

                  {/* Service Card */}
                  <div className="group h-[375px] flex flex-col  rounded-[20px] border border-[#252525] bg-[#080808]/80 px-6 py-5 transition-all duration-300 hover:border-[#DC2D26] hover:bg-[#0d0d0d] sm:px-7">

                    {/* Card Heading */}
                    <div className="mb-3 flex items-center gap-2">
                     

                      <h6 className="h6-30  font-bold text-white">
                        {service.title}
                      </h6>
                    </div>

                    {/* Technology List */}
                    <ul className="space-y-[7px]">

                      {service.items.map((item, itemIndex) => (
                        <li key={itemIndex}>
                          <div className="flex items-center gap-2 text-[16px] text-[#807F7F] transition-all duration-300 hover:translate-x-1 hover:text-white">

                            {/* <ChevronRight
                              size={12}
                              className="shrink-0 text-[#555555] group-hover:text-[#DC2D26]"
                            /> */}

                            <span>{item}</span>

                          </div>
                        </li>
                      ))}

                    </ul>

                  </div>

                </SwiperSlide>
              );
            })}

          </Swiper>

          {/* Custom Pagination */}
          <div className="services-pagination mt-5 flex items-center justify-center gap-2" />

        </div>

      </div>

  
  

    </section>
  );
};

export default ServicesSlider;
