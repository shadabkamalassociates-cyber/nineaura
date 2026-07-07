import { cn } from "@/lib/utils";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  className?: string;
}

export function PageHeader({ title, subtitle, className }: PageHeaderProps) {
  return (
    <section
      className={cn(
        "relative overflow-hidden bg-navy py-20 md:py-28",
        className
      )}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy to-navy-light opacity-90" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(212,175,55,0.15)_0%,_transparent_60%)]" />
      <div className="container relative mx-auto px-4 text-center">
        <div className="mb-4 inline-flex items-center gap-3">
          <span className="h-px w-8 bg-gold" />
          <span className="text-xs font-medium uppercase tracking-[0.3em] text-gold">
            Nine Aura
          </span>
          <span className="h-px w-8 bg-gold" />
        </div>
        <h1 className="font-heading text-4xl font-light tracking-tight text-white md:text-5xl lg:text-6xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/70">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
