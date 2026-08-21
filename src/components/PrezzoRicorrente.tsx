import { calcolaPrezzi, formatEuro, type FrequenzaId } from "@/data/km-zero";

/**
 * Prezzo trasparente: prima consegna a prezzo pieno, sconto dalla seconda.
 * Unico componente usato in card, pagina prodotto, carrello e checkout.
 */
export function PrezzoRicorrente({
  prezzo,
  frequenza = "settimanale",
  className = "",
  compatto = false,
}: {
  prezzo: number;
  frequenza?: FrequenzaId;
  className?: string;
  compatto?: boolean;
}) {
  const p = calcolaPrezzi(prezzo, frequenza);

  if (!p.ricorrente) {
    return (
      <p className={`font-semibold text-primary ${className}`}>
        {formatEuro(p.oggi)} <span className="text-xs font-normal text-muted-foreground">una volta</span>
      </p>
    );
  }

  if (compatto) {
    return (
      <p className={`text-sm ${className}`}>
        <span className="font-semibold text-primary">{formatEuro(p.oggi)}</span>{" "}
        <span className="text-muted-foreground">la prima</span>
        <span className="mx-1 text-muted-foreground">·</span>
        <span className="font-semibold text-foreground">{formatEuro(p.successive)}</span>{" "}
        <span className="text-muted-foreground">dalla seconda</span>
      </p>
    );
  }

  return (
    <div className={className}>
      <p className="text-2xl font-semibold text-primary">
        Oggi {formatEuro(p.oggi)}
      </p>
      <p className="mt-1 text-sm text-muted-foreground">
        Dalla prossima consegna {frequenza === "settimanale" ? "settimanale" : "ogni 2 settimane"}{" "}
        <span className="font-semibold text-foreground">{formatEuro(p.successive)}</span> (−
        {Math.round(p.sconto * 100)}%)
      </p>
    </div>
  );
}
