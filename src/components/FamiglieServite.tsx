import { useEffect, useRef, useState } from "react";
import { Users, X } from "lucide-react";
import { famiglieServite } from "@/lib/famiglie";

/**
 * Counter "famiglie servite" come post-it fluttuante (non una sezione intera).
 * Entra in basso a sinistra dopo un breve ritardo, con il numero che sale per
 * dare la sensazione di un contatore in tempo reale. Si monta solo lato client,
 * resta nascosto finché il totale è 0 (nessun numero inventato) ed è chiudibile.
 * Nascosto sotto md: su mobile c'è già la CTA sticky in basso.
 */
export function FamiglieServite() {
  const [totale, setTotale] = useState<number | null>(null);
  const [display, setDisplay] = useState(0);
  const [visibile, setVisibile] = useState(false);
  const [chiuso, setChiuso] = useState(false);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const target = famiglieServite();
    setTotale(target);
    if (target <= 0) return;

    const timers: number[] = [];
    const riduciMovimento = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    timers.push(window.setTimeout(() => setVisibile(true), 1400));

    if (riduciMovimento) {
      timers.push(window.setTimeout(() => setDisplay(target), 1400));
    } else {
      const durata = 1100;
      timers.push(
        window.setTimeout(() => {
          const inizio = performance.now();
          const tick = (ora: number) => {
            const t = Math.min(1, (ora - inizio) / durata);
            setDisplay(Math.round(target * (1 - Math.pow(1 - t, 3))));
            if (t < 1) rafRef.current = requestAnimationFrame(tick);
          };
          rafRef.current = requestAnimationFrame(tick);
        }, 1500),
      );
    }

    // Si ritira da solo dopo il conteggio, così non resta a coprire il contenuto.
    timers.push(window.setTimeout(() => setVisibile(false), 7000));
    timers.push(window.setTimeout(() => setChiuso(true), 7600));

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  if (totale === null || totale <= 0 || chiuso) return null;

  return (
    <div
      className={`pointer-events-none fixed bottom-5 left-5 z-40 hidden md:block print:hidden transition-all duration-500 ${
        visibile ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
      }`}
      aria-hidden={!visibile}
    >
      <div className="pointer-events-auto relative w-60 -rotate-2 rounded-sm border border-mkt-sun-deep/30 bg-mkt-sun/95 px-4 py-3.5 text-mkt-ink shadow-[0_8px_24px_rgba(20,14,8,0.22)]">
        <button
          type="button"
          onClick={() => setChiuso(true)}
          className="absolute right-1.5 top-1.5 flex size-6 items-center justify-center rounded-full text-mkt-ink/55 transition-colors hover:bg-mkt-ink/10 hover:text-mkt-ink"
          aria-label="Chiudi"
        >
          <X className="size-3.5" aria-hidden="true" />
        </button>
        <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-mkt-ink/70">
          <span className="relative flex size-2" aria-hidden="true">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-mkt-green-deep opacity-70" />
            <span className="relative inline-flex size-2 rounded-full bg-mkt-green-deep" />
          </span>
          Finora ci hanno scelto
        </span>
        <p className="mt-1 flex items-baseline gap-2">
          <Users className="size-5 shrink-0 text-mkt-green-deep" aria-hidden="true" />
          <span className="font-display text-3xl font-bold leading-none text-mkt-green-deep" aria-hidden="true">
            {display.toLocaleString("it-IT")}
          </span>
          <span className="text-base font-semibold text-mkt-ink">{totale === 1 ? "famiglia" : "famiglie"}</span>
        </p>
        <span className="sr-only">Finora ci hanno scelto {totale.toLocaleString("it-IT")} famiglie.</span>
      </div>
    </div>
  );
}
