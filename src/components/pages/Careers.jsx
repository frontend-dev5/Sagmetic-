import React from 'react'
import CareerBanner from '../Careerspage/CareerBanner'
import Opportunities from '../Careerspage/Opportunities'
import MarketingAgency from '../Aboutpage/MarketingAgency'
import Designation from '../Careerspage/Designation'
import Benefits from '../Careerspage/Benefits'


function Careers() {
  return (
    <>
      <div className="global-heading">
        <CareerBanner/>
        <Opportunities/>
        <Designation/>
        <MarketingAgency/>
        <Benefits/>
       
      </div>
    </>
  )
}

export default Careers