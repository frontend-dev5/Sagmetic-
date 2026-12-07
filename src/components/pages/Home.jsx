import { useRef, useState } from "react";

// import SmoothScroll from "../SmoothScroll";
import "../../css/home.css";
import SagmeticHero from "../sagmetic/SagmeticHero";
import AboutSagmeticSection from "../sagmetic/AboutSagmeticSection";
import TechnologyExpertiseSection from "../sagmetic/TechnologyExpertiseSection";
import ExpertiseSpotlightSection from "../sagmetic/ExpertiseSpotlightSection";
import AiSolutionsCaseStudySection from "../sagmetic/AiSolutionsCaseStudySection";
import WhatWeDoSection from "../sagmetic/WhatWeDoSection";
import FeaturedWorkSection from "../sagmetic/FeaturedWorkSection";
// import AiWorkflowSection from "../sagmetic/AiWorkflowSection";
import StatsAndCtaSection from "../sagmetic/StatsAndCtaSection";
import FaqSection from "../sagmetic/FaqSection";
import PageLoader from "../sagmetic/PageLoader";
import LetsBuild from "../sagmetic/LetsBuild";
import BuildingSmarter from "../sagmetic/BuildingSmarter";
import OurServices from "../sagmetic/OurServices";
export default function Home() {
  const [splashDone, setSplashDone] = useState(false);
  const footerRef = useRef(null);

  return (
    <>
      <div className="global-heading">
        {/* <SmoothScroll /> */}
        {/* Smooth Scroll - Home Page Only */}
        {/* <SmoothScroll start={splashDone} /> */}
        {/*       
      <FloatingMascotDock
        footerRef={footerRef}
        onSplashComplete={() => setSplashDone(true)}
      /> */}
        <PageLoader />

        <SagmeticHero />

        <AboutSagmeticSection />
        <TechnologyExpertiseSection />
        <OurServices/>
        {/*<ExpertiseSpotlightSection /> */}
        
        <AiSolutionsCaseStudySection />
        {/* <WhatWeDoSection /> */}
        {/* <BuildingSmarter /> */}
        <FeaturedWorkSection />
        {/* <AiWorkflowSection /> */}
        
        <StatsAndCtaSection />
        <LetsBuild />
        <FaqSection />
      </div>
    </>
  );
}
