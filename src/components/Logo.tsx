import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

/**
 * Logo testuale "KM Zero".
 * La "o" finale è uno "0": anello verde all'altezza delle minuscole (con overshoot
 * ottico) e un seme giallo al centro. Doppia lettura "KM Zero" / "KM0", on-brand.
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
          className="relative mx-[0.04em] inline-block h-[0.6em] w-[0.52em] translate-y-[0.03em] rounded-[50%] border-[0.1em] border-current"
        >
          <span className="absolute left-1/2 top-1/2 h-[0.3em] w-[0.19em] -translate-x-1/2 -translate-y-1/2 rotate-[14deg] rounded-[50%_50%_50%_50%/62%_62%_38%_38%] bg-mkt-sun" />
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
