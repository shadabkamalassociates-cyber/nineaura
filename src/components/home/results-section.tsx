import { AnimatedCounter } from "@/components/shared/animated-counter";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { STATS } from "@/lib/constants";

export function ResultsSection() {
  return (
    <section className="relative overflow-hidden bg-navy py-20 md:py-28">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(212,175,55,0.1)_0%,_transparent_60%)]" />
      <div className="container relative mx-auto px-4">
        <ScrollReveal>
          <div className="mb-12 text-center md:mb-16">
            <div className="mb-4 inline-flex items-center gap-3">
              <span className="h-px w-8 bg-gold" />
              <span className="text-xs font-medium uppercase tracking-[0.3em] text-gold">
                Our Results
              </span>
              <span className="h-px w-8 bg-gold" />
            </div>
            <h2 className="font-heading text-3xl font-light tracking-tight text-white md:text-4xl lg:text-5xl">
              Numbers That Speak
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((stat, index) => (
            <ScrollReveal key={stat.label} delay={index * 0.1}>
              <div className="glass-dark rounded-2xl p-8 text-center">
                <div className="font-heading text-4xl font-light text-gold md:text-5xl">
                  <AnimatedCounter
                    value={stat.value}
                    suffix={stat.suffix}
                    decimals={"decimals" in stat ? stat.decimals : 0}
                  />
                </div>
                <p className="mt-3 text-sm uppercase tracking-widest text-white/60">
                  {stat.label}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
