import type { ReactNode } from "react";

/**
 * Testata di pagina nel mondo "Il Mercato": un bordo di tenda a righe con la
 * mantovana smerlata appesa sopra il titolo, poi la lavagna del banco.
 * Niente occhiello sopra il titolo: lo dice il titolo stesso.
 */
export function PageHeader({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative bg-secondary">
      <div className="mkt-awning h-3" aria-hidden="true" />
      <div className="mkt-valance" aria-hidden="true" />
      <div className="container-km py-11 md:py-14">
        <h1 className="max-w-3xl text-3xl leading-[1.05] md:text-5xl">{title}</h1>
        {subtitle && (
          <p className="mt-4 max-w-2xl text-base text-foreground/75 md:text-lg">{subtitle}</p>
        )}
        {children && <div className="mt-6">{children}</div>}
      </div>
    </section>
  );
}
