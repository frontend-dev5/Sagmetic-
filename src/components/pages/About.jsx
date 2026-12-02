import React from "react";
import AboutBanner from "../Aboutpage/AboutBanner";
import WhoWeAre from "../Aboutpage/WhoWeAre";
import MobSolution from "../Aboutpage/MobSolution";
import OurAgency from "../Aboutpage/OurAgency";

import Testimonial from "../Aboutpage/Testimonial.jsx";
import MarketingAgency from "../Aboutpage/MarketingAgency.jsx";
import OurApproach from "../Aboutpage/OurApproach.jsx";
import AboutServices from "../Aboutpage/AboutServices.jsx";

function About() {
  return (
    <>
     <div className="global-heading">
      <AboutBanner />
      <WhoWeAre />
      <MobSolution />
      <OurAgency />
      <Testimonial />
      <MarketingAgency />
      <OurApproach />
      </div>
      <AboutServices />
      
    </>
  );
}

export default About;
