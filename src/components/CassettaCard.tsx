import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { toast } from "sonner";
import { Leaf, Users, Weight, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  formatEuro,
  getProduttore,
  SCONTO_SETTIMANALE,
  type Cassetta,
  type FrequenzaId,
} from "@/data/km-zero";
import { useCart } from "@/lib/cart";

export function CassettaCard({ cassetta }: { cassetta: Cassetta }) {
  const { add } = useCart();
  const [frequenza, setFrequenza] = useState<FrequenzaId>("settimanale");
  const prezzoRicorrente = cassetta.prezzo * (1 - SCONTO_SETTIMANALE);

  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-[var(--shadow-card)] transition-shadow hover:shadow-[var(--shadow-lift)]">
      <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
        <img
          src={cassetta.immagine}
          alt={`${cassetta.nome}: frutta e verdura di stagione dei produttori locali`}
          loading="lazy"
          width={1200}
          height={900}
          className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {cassetta.evidenza && (
          <span className="absolute top-4 left-4 rounded-full bg-terracotta px-3 py-1 text-xs font-semibold text-terracotta-foreground shadow-[var(--shadow-soft)]">
            {cassetta.evidenza}
          </span>
        )}
        <span className="absolute right-4 bottom-4 flex items-center gap-1.5 rounded-full bg-card/95 px-3 py-1 text-xs font-medium">
          <Leaf className="size-3.5 text-primary" aria-hidden="true" />
          Raccolta 24h prima
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5 md:p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-xl">{cassetta.nome}</h3>
          <div className="text-right">
            <p className="text-xl font-semibold text-primary">
              {formatEuro(frequenza === "singolo" ? cassetta.prezzo : prezzoRicorrente)}
            </p>
            <p className="text-xs text-muted-foreground">
              {frequenza === "singolo" ? "una tantum" : "a consegna"}
            </p>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          <Badge variant="secondary" className="rounded-full font-normal">
            <Users className="mr-1 size-3.5" aria-hidden="true" /> {cassetta.persone}
          </Badge>
          <Badge variant="secondary" className="rounded-full font-normal">
            <Weight className="mr-1 size-3.5" aria-hidden="true" /> {cassetta.peso}
          </Badge>
        </div>

        <p className="mt-4 text-sm text-muted-foreground">
          <span className="font-medium text-foreground">Questa settimana: </span>
          {cassetta.contenuto.slice(0, 5).join(", ")}
          {cassetta.contenuto.length > 5 ? "…" : ""}
        </p>

        <p className="mt-2 text-sm text-muted-foreground">
          <span className="font-medium text-foreground">Produttori: </span>
          {cassetta.produttori.map((p) => getProduttore(p)?.azienda.replace(" (nome dimostrativo)", "")).join(" · ")}
        </p>

        <fieldset className="mt-5">
          <legend className="sr-only">Frequenza di consegna</legend>
          <div className="flex gap-2 rounded-full bg-secondary p-1">
            {(
              [
                { id: "settimanale", label: "Ogni settimana" },
                { id: "singolo", label: "Una volta" },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                aria-pressed={frequenza === f.id}
                onClick={() => setFrequenza(f.id)}
                className={`flex-1 rounded-full px-3 py-2 text-xs font-medium transition-colors ${
                  frequenza === f.id
                    ? "bg-primary text-primary-foreground shadow-[var(--shadow-soft)]"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
          <p className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
            <RefreshCw className="size-3.5 text-terracotta" aria-hidden="true" />
            {frequenza === "singolo"
              ? "Nessun rinnovo automatico."
              : `Risparmi il ${Math.round(SCONTO_SETTIMANALE * 100)}% e sospendi quando vuoi.`}
          </p>
        </fieldset>

        <div className="mt-5 flex flex-col gap-2 sm:flex-row">
          <Button asChild variant="outline" className="flex-1 rounded-full text-primary hover:text-primary">
            <Link to="/cassette/$slug" params={{ slug: cassetta.slug }}>
              Scopri la cassetta
            </Link>
          </Button>
          <Button
            className="flex-1 rounded-full"
            onClick={() => {
              add(cassetta.slug, 1, undefined, frequenza);
              toast.success(
                frequenza === "singolo"
                  ? `${cassetta.nome} aggiunta al carrello`
                  : `${cassetta.nome} attivata con consegna settimanale`,
              );
            }}
          >
            {frequenza === "singolo" ? "Aggiungi al carrello" : "Attiva consegna settimanale"}
          </Button>
        </div>

        <p className="mt-3 text-xs text-muted-foreground">Prezzo dimostrativo, modificabile.</p>
      </div>
    </article>
  );
}
