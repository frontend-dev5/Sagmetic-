import InnerBanner from "../sagmetic/InnerBanner";
import SingleTextSection from "../sagmetic/SingleTextSection";
import ServiceSection from "../sagmetic/ServiceSection";
import StatsAndCtaSection from "../sagmetic/StatsAndCtaSection";
import FaqSection from "../sagmetic/FaqSection";
import ContactAndFooterSection from "../sagmetic/ContactAndFooterSection";
import Header from "../sagmetic/Header";

export default function Services() {
  return (
    <>
      <Header />
      <InnerBanner />
      <SingleTextSection />
      <ServiceSection />
      <StatsAndCtaSection />
      <FaqSection />
      <ContactAndFooterSection />
    </>
  );
}
