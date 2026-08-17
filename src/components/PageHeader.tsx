import type { ReactNode } from "react";

export function PageHeader({
  eyebrow,
  title,
  subtitle,
  children,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  children?: ReactNode;
}) {
  return (
    <section className="border-b border-border bg-secondary/50">
      <div className="container-km py-12 md:py-16">
        {eyebrow && (
          <p className="mb-3 text-sm font-semibold tracking-wide text-terracotta uppercase">{eyebrow}</p>
        )}
        <h1 className="max-w-3xl text-3xl leading-tight md:text-5xl">{title}</h1>
        {subtitle && <p className="mt-4 max-w-2xl text-base text-muted-foreground md:text-lg">{subtitle}</p>}
        {children && <div className="mt-6">{children}</div>}
      </div>
    </section>
  );
}
