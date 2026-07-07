import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
  light?: boolean;
}

export function SectionHeading({
  title,
  subtitle,
  align = "center",
  className,
  light = false,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-12 md:mb-16",
        align === "center" && "text-center",
        className
      )}
    >
      <div
        className={cn(
          "mb-4 inline-flex items-center gap-3",
          align === "center" && "justify-center w-full"
        )}
      >
        <span className="h-px w-8 bg-gold" />
        <span className="text-xs font-medium uppercase tracking-[0.3em] text-gold">
          Nine Aura
        </span>
        <span className="h-px w-8 bg-gold" />
      </div>
      <h2
        className={cn(
          "font-heading text-3xl font-light tracking-tight md:text-4xl lg:text-5xl",
          light ? "text-white" : "text-navy"
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "mt-4 max-w-2xl text-base leading-relaxed md:text-lg",
            align === "center" && "mx-auto",
            light ? "text-white/70" : "text-muted-foreground"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
