import { Link } from "@tanstack/react-router";
import { toast } from "sonner";
import { Leaf, Users, Weight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatEuro, getProduttore, type Cassetta } from "@/data/km-zero";
import { useCart } from "@/lib/cart";

export function CassettaCard({ cassetta }: { cassetta: Cassetta }) {
  const { add } = useCart();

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
          Prodotti di stagione
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5 md:p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-xl">{cassetta.nome}</h3>
          <p className="text-xl font-semibold text-primary">{formatEuro(cassetta.prezzo)}</p>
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

        <div className="mt-6 flex flex-col gap-2 sm:flex-row">
          <Button asChild variant="outline" className="flex-1 rounded-full">
            <Link to="/cassette/$slug" params={{ slug: cassetta.slug }}>
              Scopri la cassetta
            </Link>
          </Button>
          <Button
            className="flex-1 rounded-full"
            onClick={() => {
              add(cassetta.slug, 1);
              toast.success(`${cassetta.nome} aggiunta al carrello`);
            }}
          >
            Aggiungi al carrello
          </Button>
        </div>

        <p className="mt-3 text-xs text-muted-foreground">Prezzo dimostrativo, modificabile.</p>
      </div>
    </article>
  );
}
