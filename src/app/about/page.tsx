import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/shared/page-header";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { BRAND } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${BRAND.name}'s mission to deliver premium skincare for radiant, healthy skin.`,
};

const values = [
  {
    title: "Quality",
    description:
      "We never compromise on ingredient quality. Every product undergoes rigorous testing to meet our exacting standards.",
  },
  {
    title: "Innovation",
    description:
      "We continuously research and develop formulations that combine traditional wisdom with modern dermatological science.",
  },
  {
    title: "Transparency",
    description:
      "Full ingredient disclosure, honest marketing, and clear communication — because you deserve to know what goes on your skin.",
  },
  {
    title: "Customer Satisfaction",
    description:
      "Your glowing skin is our success. We're committed to exceptional service and products that deliver real results.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="About Nine Aura"
        subtitle="Where luxury meets science for skin that radiates confidence."
      />

      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <ScrollReveal>
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1570554886111-e80f2596ac18?w=800&h=1000&fit=crop"
                  alt="Nine Aura brand story"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <SectionHeading
                title="Our Story"
                align="left"
                subtitle="Nine Aura was born from a simple belief: everyone deserves access to premium skincare that actually works."
              />
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Founded with a passion for beauty and wellness, Nine Aura
                  creates premium skincare products that help people achieve
                  healthy, glowing skin. We blend the finest natural ingredients
                  with dermatologically inspired formulations to deliver visible
                  results you can trust.
                </p>
                <p>
                  From our signature Kojic Soap to our luxurious Night Cream,
                  every product is crafted with care, precision, and an unwavering
                  commitment to quality. We believe skincare is self-care — a
                  daily ritual that nurtures not just your skin, but your
                  confidence.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="bg-navy py-20 md:py-28">
        <div className="container mx-auto px-4 text-center">
          <ScrollReveal>
            <div className="mb-4 inline-flex items-center gap-3">
              <span className="h-px w-8 bg-gold" />
              <span className="text-xs font-medium uppercase tracking-[0.3em] text-gold">
                Our Vision
              </span>
              <span className="h-px w-8 bg-gold" />
            </div>
            <h2 className="font-heading mx-auto max-w-3xl text-3xl font-light leading-relaxed text-white md:text-4xl lg:text-5xl">
              To become a trusted skincare brand that empowers every individual
              to reveal their most radiant self.
            </h2>
          </ScrollReveal>
        </div>
      </section>

      <section className="bg-cream py-20 md:py-28">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <SectionHeading
              title="Our Values"
              subtitle="The principles that guide everything we create."
            />
          </ScrollReveal>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <ScrollReveal key={value.title} delay={index * 0.1}>
                <div className="glass-card rounded-2xl p-8 transition-shadow hover:shadow-luxury">
                  <div className="mb-4 h-1 w-12 bg-gold" />
                  <h3 className="font-heading text-xl font-medium text-navy">
                    {value.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {value.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
