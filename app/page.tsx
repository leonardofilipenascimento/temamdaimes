import Hero from "@/components/Hero";
import StatsBar from "@/components/StatsBar";
import CategoriesSection from "@/components/CategoriesSection";
import FeaturedProducts from "@/components/FeaturedProducts";
import AboutSection from "@/components/AboutSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import CTABand from "@/components/CTABand";

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsBar />
      <CategoriesSection />
      <FeaturedProducts />
      <AboutSection />
      <WhyChooseUs />
      <CTABand />
    </>
  );
}
