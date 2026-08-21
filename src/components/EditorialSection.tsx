import { cn } from "@/lib/utils";

interface EditorialSectionProps {
  id?: string;
  image: string;
  alt: string;
  reverse?: boolean;
  className?: string;
  children: React.ReactNode;
}

export function EditorialSection({ id, image, alt, reverse = false, className, children }: EditorialSectionProps) {
  return (
    <section id={id} className={cn("bg-secondary/50 py-14 md:py-20", className)}>
      <div
        className={cn(
          "container-km grid items-center gap-10",
          reverse ? "lg:grid-cols-[1.05fr_1fr]" : "lg:grid-cols-[1fr_1.05fr]"
        )}
      >
        <div className={cn("min-w-0", reverse ? "lg:order-2" : "lg:order-1")}>{children}</div>
        <div className={cn("relative", reverse ? "lg:order-1" : "lg:order-2")}>
          <img
            src={image}
            alt={alt}
            loading="lazy"
            width={1200}
            height={900}
            className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-[var(--shadow-card)]"
          />
        </div>
      </div>
    </section>
  );
}
