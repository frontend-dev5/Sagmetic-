import React from 'react'
import Header from '../sagmetic/Header.jsx'
import AboutBanner from '../Aboutpage/AboutBanner'
import WhoWeAre from '../Aboutpage/WhoWeAre'
import MobSolution from '../Aboutpage/MobSolution'
import OurAgency from '../Aboutpage/OurAgency'
import ContactAndFooterSection from '../sagmetic/ContactAndFooterSection'
import Testimonial from "../Aboutpage/Testimonial.jsx";
import MarketingAgency from '../Aboutpage/MarketingAgency.jsx'
import OurApproach from '../Aboutpage/OurApproach.jsx'
import AboutServices from '../Aboutpage/AboutServices.jsx'


function About() {
  return (
    <>
    <Header/>
     <AboutBanner />
      <WhoWeAre />
      <MobSolution />
      <OurAgency />
      <Testimonial/>
      <MarketingAgency/>
      <OurApproach/>
      <AboutServices/>

      <ContactAndFooterSection />

    </>
  )
}

export default About