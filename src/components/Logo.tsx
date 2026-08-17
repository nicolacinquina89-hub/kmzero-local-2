import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

/**
 * Logo testuale provvisorio "KM Zero".
 * La "O" di Zero è resa come un cerchio-seme/indicatore geografico:
 * anello verde oliva con nocciolo terracotta.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-baseline gap-[0.18em] font-display text-xl leading-none font-semibold tracking-tight",
        className,
      )}
    >
      <span>KM</span>
      <span className="inline-flex items-baseline">
        Zer
        <span
          aria-hidden="true"
          className="relative mx-[0.04em] inline-block aspect-square w-[0.62em] translate-y-[0.02em] rounded-full border-[0.11em] border-current"
        >
          <span className="absolute inset-[0.16em] rounded-full bg-terracotta" />
        </span>
        <span className="sr-only">o</span>
      </span>
    </span>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      to="/"
      aria-label="KM Zero — torna alla homepage"
      className={cn("text-primary transition-opacity hover:opacity-80", className)}
    >
      <LogoMark />
    </Link>
  );
}
