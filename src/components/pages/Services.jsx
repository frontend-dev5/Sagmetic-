import InnerBanner from "../sagmetic/InnerBanner";
import SingleTextSection from "../sagmetic/SingleTextSection";
import ServiceSection from "../sagmetic/ServiceSection";
import StatsAndCtaSection from "../sagmetic/StatsAndCtaSection";
import FaqSection from "../sagmetic/FaqSection";
import ServicesSlider from "../sagmetic/ServiceSlider";

export default function Services() {
  return (
    <>
      <div className="global-heading">
        <InnerBanner />
        <SingleTextSection />
        <ServiceSection />
        <ServicesSlider />
        <StatsAndCtaSection />
        <FaqSection />
      </div>
    </>
  );
}
