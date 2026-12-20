import { Link } from "@tanstack/react-router";
import { Users, Weight, ArrowRight } from "lucide-react";
import { calcolaPrezzi, formatEuro, type Cassetta } from "@/data/km-zero";

/**
 * Cassetta come cassetta di legno al banco: targhetta a stampino, cartello del
 * prezzo in giallo, e un pannello di carta con contenuto e risparmio.
 */
export function CassettaCardCompact({ cassetta }: { cassetta: Cassetta }) {
  const nomeBreve = cassetta.nome.replace("Cassetta ", "");
  const p = calcolaPrezzi(cassetta.prezzo, "settimanale");
  const anteprima = cassetta.contenuto.slice(0, 4).join(" · ");

  return (
    <article className="mkt-crate flex flex-col p-4 pt-5 sm:p-5 sm:pt-6">
      <div className="overflow-hidden rounded-[0.6rem] border-2 border-mkt-wood-deep">
        <img
          src={cassetta.immagine}
          alt={`${cassetta.nome}: frutta e verdura di stagione appena raccolta`}
          loading="lazy"
          width={1254}
          height={1254}
          className="aspect-[4/3] w-full object-cover"
        />
      </div>

      <div className="mt-4 flex items-start justify-between gap-3">
        <span className="mkt-plate px-3 py-1.5 text-sm">{nomeBreve}</span>
        <span className="mkt-price text-xl">{formatEuro(cassetta.prezzo)}</span>
      </div>

      {cassetta.evidenza && (
        <span className="mkt-offerta mt-3 self-start text-sm">{cassetta.evidenza}</span>
      )}

      <div className="mt-4 flex flex-1 flex-col rounded-xl bg-cream p-4 text-mkt-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.55)]">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-mkt-ink/75">
          <span className="flex items-center gap-1.5">
            <Users className="size-4 shrink-0" aria-hidden="true" /> {cassetta.persone}
          </span>
          <span className="flex items-center gap-1.5">
            <Weight className="size-4 shrink-0" aria-hidden="true" /> {cassetta.peso}
          </span>
        </div>

        {anteprima && (
          <p className="mt-3 text-sm leading-relaxed text-mkt-ink/80">
            Questa settimana: {anteprima}…
          </p>
        )}

        {p.ricorrente && (
          <p className="mt-3 text-sm text-mkt-ink/80">
            Dalla 2ª consegna{" "}
            <strong className="text-mkt-green-deep">{formatEuro(p.successive)}</strong>{" "}
            <span className="text-mkt-ink/60">(−{Math.round(p.sconto * 100)}%)</span>
          </p>
        )}

        <Link
          to="/cassette/$slug"
          params={{ slug: cassetta.slug }}
          className="mkt-btn mkt-btn-sun mt-4 w-full"
        >
          Scegli la {nomeBreve}
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
