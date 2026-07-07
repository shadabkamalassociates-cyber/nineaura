import { ProductCard } from "@/components/products/product-card";
import { SectionHeading } from "@/components/shared/section-heading";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { getFeaturedProducts } from "@/lib/data/products";

export function FeaturedProducts() {
  const products = getFeaturedProducts();

  return (
    <section className="bg-cream py-20 md:py-28">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <SectionHeading
            title="Featured Products"
            subtitle="Discover our most loved skincare essentials, crafted for radiant results."
          />
        </ScrollReveal>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
