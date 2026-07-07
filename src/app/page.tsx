import { HeroSection } from "@/components/home/hero-section";
import { FeaturedProducts } from "@/components/home/featured-products";
import { WhyChoose } from "@/components/home/why-choose";
import { ResultsSection } from "@/components/home/results-section";
import { TestimonialsSection } from "@/components/home/testimonials-section";
import { InstagramSection } from "@/components/home/instagram-section";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedProducts />
      <WhyChoose />
      <ResultsSection />
      <TestimonialsSection />
      <InstagramSection />
    </>
  );
}
