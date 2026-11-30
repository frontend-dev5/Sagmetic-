import { useRef, useState } from "react";

import SmoothScroll from "../SmoothScroll";

import SagmeticHero from "../sagmetic/SagmeticHero";
import AboutSagmeticSection from "../sagmetic/AboutSagmeticSection";
import TechnologyExpertiseSection from "../sagmetic/TechnologyExpertiseSection";
import ExpertiseSpotlightSection from "../sagmetic/ExpertiseSpotlightSection";
import AiSolutionsCaseStudySection from "../sagmetic/AiSolutionsCaseStudySection";
import WhatWeDoSection from "../sagmetic/WhatWeDoSection";
import FeaturedWorkSection from "../sagmetic/FeaturedWorkSection";
import AiWorkflowSection from "../sagmetic/AiWorkflowSection";
import StatsAndCtaSection from "../sagmetic/StatsAndCtaSection";
import FaqSection from "../sagmetic/FaqSection";
import ContactAndFooterSection from "../sagmetic/ContactAndFooterSection";
// import SiteLoader from "../SiteLoader";
// import FloatingMascotDock from "../sagmetic/FloatingMascotDock";
import PageLoader from "../sagmetic/PageLoader";


export default function Home() {
  const [splashDone, setSplashDone] = useState(false);
  const footerRef = useRef(null);

  return (
    <>
      <SmoothScroll />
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
      <ExpertiseSpotlightSection />
      <AiSolutionsCaseStudySection />
      <WhatWeDoSection />

      <FeaturedWorkSection />
      <AiWorkflowSection />
      <StatsAndCtaSection />
      <FaqSection />
      <ContactAndFooterSection />
      {/* <SiteLoader/> */}

    </>
  );
}
