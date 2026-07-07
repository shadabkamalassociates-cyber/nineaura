import type { Metadata } from "next";
import { ProductCard } from "@/components/products/product-card";
import { PageHeader } from "@/components/shared/page-header";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { products } from "@/lib/data/products";
import { BRAND } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Products",
  description: `Explore ${BRAND.name}'s premium skincare collection — soaps, creams, and scrubs for radiant skin.`,
};

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        title="Our Products"
        subtitle="Premium skincare essentials crafted for visible, lasting results."
      />

      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product, index) => (
              <ScrollReveal key={product.id} delay={index * 0.1}>
                <ProductCard product={product} index={index} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
