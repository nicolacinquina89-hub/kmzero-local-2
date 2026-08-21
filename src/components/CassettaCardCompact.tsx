import { Link } from "@tanstack/react-router";
import { Users, Weight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PrezzoRicorrente } from "@/components/PrezzoRicorrente";
import { DELIVERY_FEE, formatEuro } from "@/data/km-zero";
import type { Cassetta } from "@/data/km-zero";

/** Card cassetta essenziale: foto, nome, persone, peso, prezzo, una sola CTA. */
export function CassettaCardCompact({ cassetta }: { cassetta: Cassetta }) {
  const nomeBreve = cassetta.nome.replace("Cassetta ", "");

  return (
    <article
      className={`group relative flex flex-col overflow-hidden rounded-2xl bg-card transition-transform duration-300 hover:-translate-y-1 ${
        cassetta.evidenza ? "ring-2 ring-terracotta" : "ring-1 ring-border"
      }`}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
        <img
          src={cassetta.immagine}
          alt={`${cassetta.nome} con frutta e verdura di stagione appena raccolta`}
          loading="lazy"
          width={1200}
          height={900}
          className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
        {cassetta.evidenza && (
          <span className="absolute top-3 left-3 rounded-full bg-terracotta px-3 py-1 text-xs font-semibold text-terracotta-foreground">
            {cassetta.evidenza}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-xl text-foreground">{cassetta.nome}</h3>

        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <Users className="size-4 shrink-0" aria-hidden="true" /> {cassetta.persone}
          </span>
          <span className="flex items-center gap-1.5">
            <Weight className="size-4 shrink-0" aria-hidden="true" /> {cassetta.peso}
          </span>
        </div>

        <PrezzoRicorrente prezzo={cassetta.prezzo} compatto className="mt-4" />
        <p className="mt-2 text-xs text-muted-foreground">+ {formatEuro(DELIVERY_FEE)} consegna</p>

        <Button asChild className="mt-5 h-12 w-full rounded-full">
          <Link to="/cassette/$slug" params={{ slug: cassetta.slug }}>
            Scegli la {nomeBreve}
          </Link>
        </Button>
      </div>
    </article>
  );
}
