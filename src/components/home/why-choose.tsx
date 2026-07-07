import { Leaf, Shield, Gem, Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { FEATURES } from "@/lib/constants";

const iconMap = {
  leaf: Leaf,
  shield: Shield,
  gem: Gem,
  sparkles: Sparkles,
};

export function WhyChoose() {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <SectionHeading
            title="Why Choose Nine Aura"
            subtitle="Experience the difference of premium skincare backed by science and nature."
          />
        </ScrollReveal>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature, index) => {
            const Icon = iconMap[feature.icon];
            return (
              <ScrollReveal key={feature.title} delay={index * 0.1}>
                <div className="glass-card group rounded-2xl p-8 text-center transition-all duration-500 hover:shadow-luxury">
                  <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-navy/5 transition-colors group-hover:bg-gold/10">
                    <Icon className="h-7 w-7 text-gold" />
                  </div>
                  <h3 className="font-heading text-xl font-medium text-navy">
                    {feature.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
