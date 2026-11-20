import Hero from "@/components/home/Hero";
import StandardsStrip from "@/components/home/StandardsStrip";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import PortfolioHighlight from "@/components/home/PortfolioHighlight";
import Testimonials from "@/components/home/Testimonials";
import FaqPreview from "@/components/home/FaqPreview";

export default function Home() {
  return (
    <>
      <Hero />
      <StandardsStrip />
      <WhyChooseUs />
      <PortfolioHighlight />
      <Testimonials />
      <FaqPreview />
    </>
  );
}
