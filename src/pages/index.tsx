// import DetailingHero from "../components/sections/home/DetailingHero";

import BookingSection from "../components/sections/home/BookingSection";
import CrewSection from "../components/sections/home/CrewSection";
import DetailingHero from "../components/sections/home/Hero";
import PricingSection from "../components/sections/home/PricingSection";
import ProductsSection from "../components/sections/home/ProductsSection";
import ServiceMarquee from "../components/sections/home/ServiceMarquee";
import ServiceMenu from "../components/sections/home/ServiceMenu";
import StudioBays from "../components/sections/home/StudioBays";
import StudioStatement from "../components/sections/home/StudioStatement";

const Homepage: React.FC = () => {
  return (
    <>
      <main>
        <DetailingHero />
        <StudioStatement />
        <ServiceMarquee />
        <StudioBays />
        <ServiceMenu />
        <PricingSection />
        <CrewSection />
        <ProductsSection />
        <BookingSection />
      </main>
    </>
  );
};

export default Homepage;
