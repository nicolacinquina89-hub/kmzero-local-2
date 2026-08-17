import { useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { toast } from "sonner";
import { Minus, Plus, Truck, Snowflake, Info, MapPin, RefreshCw, Sprout } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { CassettaCard } from "@/components/CassettaCard";
import {
  cassette,
  formatEuro,
  getCassetta,
  getProduttore,
  images,
  NOTA_VARIAZIONI,
  prodottiSettimana,
  GIORNI_CONSEGNA,
  FREQUENZE,
  getFrequenza,
  PROMESSE_ABBONAMENTO,
  type FrequenzaId,
} from "@/data/km-zero";
import { useCart } from "@/lib/cart";

export const Route = createFileRoute("/cassette/$slug")({
  loader: ({ params }) => {
    const cassetta = getCassetta(params.slug);
    if (!cassetta) throw notFound();
    return { cassetta };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Cassetta non disponibile | KM Zero" }, { name: "robots", content: "noindex" }] };
    }
    const c = loaderData.cassetta;
    const descr = `${c.nome}: ${c.descrizione} Per ${c.persone}, ${c.peso}. Consegna a Vasto e San Salvo.`;
    return {
      meta: [
        { title: `${c.nome} — frutta e verdura di stagione | KM Zero` },
        { name: "description", content: descr },
        { property: "og:title", content: `${c.nome} | KM Zero` },
        { property: "og:description", content: descr },
      ],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            name: c.nome,
            description: c.descrizione,
            brand: { "@type": "Brand", name: "KM Zero" },
            offers: {
              "@type": "Offer",
              price: c.prezzo,
              priceCurrency: "EUR",
              availability: "https://schema.org/InStock",
            },
          }),
        },
      ],
    };
  },
  component: DettaglioCassetta,
});

function DettaglioCassetta() {
  const { cassetta } = Route.useLoaderData();
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [esclusi, setEsclusi] = useState<string[]>(["", ""]);
  const [attiva, setAttiva] = useState(0);
  const [frequenza, setFrequenza] = useState<FrequenzaId>("settimanale");
  const sconto = getFrequenza(frequenza).sconto;
  const prezzoUnitario = cassetta.prezzo * (1 - sconto);

  const gallery = [cassetta.immagine, images.heroCassetta, images.campi];
  const correlate = cassette.filter((c) => c.slug !== cassetta.slug);
  const prodotti = prodottiSettimana.filter((p) => cassetta.contenuto.includes(p.nome));

  return (
    <>
      <div className="container-km pt-6">
        <nav aria-label="Percorso" className="text-sm text-muted-foreground">
          <Link to="/" className="hover:text-primary">Home</Link>
          <span className="mx-2">/</span>
          <Link to="/cassette" className="hover:text-primary">Cassette</Link>
          <span className="mx-2">/</span>
          <span className="text-foreground">{cassetta.nome}</span>
        </nav>
      </div>

      <section className="container-km grid gap-10 py-8 lg:grid-cols-2 lg:py-12">
        <div>
          <img
            src={gallery[attiva]}
            alt={`${cassetta.nome} — fotografia ${attiva + 1} di ${gallery.length}`}
            width={1200}
            height={900}
            className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-[var(--shadow-card)]"
          />
          <div className="mt-4 flex gap-3">
            {gallery.map((g, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setAttiva(i)}
                aria-label={`Mostra fotografia ${i + 1}`}
                aria-pressed={attiva === i}
                className={`overflow-hidden rounded-2xl border-2 transition-colors ${attiva === i ? "border-primary" : "border-transparent hover:border-sage"}`}
              >
                <img src={g} alt="" loading="lazy" width={200} height={150} className="size-20 object-cover" />
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="rounded-full">Prodotti di stagione</Badge>
            {cassetta.evidenza && (
              <Badge className="rounded-full bg-terracotta text-terracotta-foreground hover:bg-terracotta">
                {cassetta.evidenza}
              </Badge>
            )}
          </div>

          <h1 className="mt-4 text-3xl md:text-4xl">{cassetta.nome}</h1>
          <p className="mt-3 text-muted-foreground">{cassetta.descrizione}</p>

          <p className="mt-5 flex items-baseline gap-3">
            <span className="text-3xl font-semibold text-primary">{formatEuro(prezzoUnitario)}</span>
            {sconto > 0 && (
              <span className="text-lg text-muted-foreground line-through">{formatEuro(cassetta.prezzo)}</span>
            )}
            <span className="text-sm text-muted-foreground">
              {frequenza === "singolo" ? "una tantum" : "a consegna"}
            </span>
          </p>
          <p className="text-xs text-muted-foreground">Prezzo dimostrativo, modificabile.</p>

          <p className="mt-4 flex gap-3 rounded-3xl bg-secondary/60 p-4 text-sm">
            <Sprout className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
            Raccolta nelle 24 ore prima della consegna e portata a casa tua senza magazzini né passaggi intermedi.
          </p>

          <dl className="mt-6 grid grid-cols-2 gap-4 rounded-3xl bg-secondary/60 p-5 text-sm">
            <div>
              <dt className="text-muted-foreground">Indicata per</dt>
              <dd className="font-medium">{cassetta.persone}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Quantità indicativa</dt>
              <dd className="font-medium">{cassetta.peso}</dd>
            </div>
          </dl>

          <div className="mt-6">
            <h2 className="text-lg">Contenuto di questa settimana</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {cassetta.contenuto.map((c) => (
                <li key={c} className="rounded-full bg-card px-3 py-1.5 text-sm shadow-[var(--shadow-soft)]">
                  {c}
                </li>
              ))}
            </ul>
            <p className="mt-3 flex gap-2 text-sm text-muted-foreground">
              <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              {NOTA_VARIAZIONI}
            </p>
          </div>

          <Separator className="my-7" />

          {/* Frequenza */}
          <fieldset>
            <legend className="text-sm font-medium">Ogni quanto vuoi riceverla?</legend>
            <div className="mt-3 grid gap-3">
              {FREQUENZE.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={frequenza === f.id}
                  onClick={() => setFrequenza(f.id)}
                  className={`rounded-3xl border-2 p-4 text-left transition-colors ${
                    frequenza === f.id ? "border-primary bg-secondary/60" : "border-border bg-card hover:border-sage"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-medium">{f.label}</span>
                    <span className="text-sm font-semibold text-primary">
                      {f.sconto > 0 ? `−${Math.round(f.sconto * 100)}% · ` : ""}
                      {formatEuro(cassetta.prezzo * (1 - f.sconto))}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{f.descrizione}</p>
                </button>
              ))}
            </div>
            {frequenza !== "singolo" && (
              <ul className="mt-3 grid gap-1.5 text-sm text-muted-foreground sm:grid-cols-2">
                {PROMESSE_ABBONAMENTO.map((v) => (
                  <li key={v} className="flex items-start gap-2">
                    <RefreshCw className="mt-0.5 size-3.5 shrink-0 text-terracotta" aria-hidden="true" />
                    {v}
                  </li>
                ))}
              </ul>
            )}
          </fieldset>

          <Separator className="my-7" />

          {/* Quantità + esclusioni */}
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium">Quantità</span>
            <div className="flex items-center gap-1 rounded-full border border-border bg-card p-1">
              <Button
                variant="ghost"
                size="icon"
                className="size-9 rounded-full"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Diminuisci quantità"
              >
                <Minus className="size-4" />
              </Button>
              <span className="w-8 text-center font-medium" aria-live="polite">
                {qty}
              </span>
              <Button
                variant="ghost"
                size="icon"
                className="size-9 rounded-full"
                onClick={() => setQty((q) => Math.min(10, q + 1))}
                aria-label="Aumenta quantità"
              >
                <Plus className="size-4" />
              </Button>
            </div>
          </div>

          <fieldset className="mt-6">
            <legend className="text-sm font-medium">Prodotti che preferisci non ricevere (max 2)</legend>
            <p className="mt-1 text-sm text-muted-foreground">
              La sostituzione avviene solo se è disponibile un prodotto equivalente.
            </p>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {[0, 1].map((i) => (
                <div key={i}>
                  <Label htmlFor={`escluso-${i}`} className="sr-only">
                    Prodotto non gradito {i + 1}
                  </Label>
                  <Input
                    id={`escluso-${i}`}
                    placeholder={i === 0 ? "Es. melanzane" : "Es. cipolle"}
                    value={esclusi[i]}
                    onChange={(e) =>
                      setEsclusi((prev) => prev.map((v, idx) => (idx === i ? e.target.value : v)))
                    }
                    className="h-11 rounded-full bg-card px-5"
                  />
                </div>
              ))}
            </div>
          </fieldset>

          <Button
            size="lg"
            className="mt-7 h-13 w-full rounded-full text-base"
            onClick={() => {
              add(cassetta.slug, qty, esclusi.filter(Boolean), frequenza);
              toast.success(
                frequenza === "singolo"
                  ? `${cassetta.nome} × ${qty} aggiunta al carrello`
                  : `${cassetta.nome} × ${qty} con consegna ${getFrequenza(frequenza).breve}`,
              );
            }}
          >
            {frequenza === "singolo" ? "Aggiungi al carrello" : `Attiva consegna ${getFrequenza(frequenza).breve}`}
          </Button>
          {frequenza !== "singolo" && (
            <p className="mt-2 text-center text-xs text-muted-foreground">
              Nessun vincolo: puoi saltare una consegna o annullare quando vuoi.
            </p>
          )}

          <div className="mt-6 space-y-3 rounded-3xl border border-border bg-card p-5 text-sm">
            <p className="flex gap-3">
              <Truck className="size-4 shrink-0 text-primary" aria-hidden="true" />
              Consegna a Vasto e San Salvo il {GIORNI_CONSEGNA.map((g) => g.label.toLowerCase()).join(", ")}. Giorno e
              fascia oraria si scelgono al checkout.
            </p>
            <p className="flex gap-3">
              <Snowflake className="size-4 shrink-0 text-primary" aria-hidden="true" />
              Conservazione: verdura a foglia e insalate in frigorifero; frutta a temperatura ambiente fino a
              maturazione; ortaggi da radice in luogo fresco e asciutto.
            </p>
          </div>
        </div>
      </section>

      {/* PROVENIENZA */}
      <section className="border-y border-border bg-secondary/40 py-12">
        <div className="container-km">
          <h2 className="text-2xl md:text-3xl">Da dove arrivano i prodotti</h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {prodotti.map((p) => {
              const prod = getProduttore(p.produttoreId);
              return (
                <li key={p.id} className="flex items-center gap-4 rounded-3xl bg-card p-5 shadow-[var(--shadow-soft)]">
                  <span className="text-3xl" aria-hidden="true">{p.emoji}</span>
                  <div>
                    <p className="font-medium">{p.nome}</p>
                    <p className="text-sm text-muted-foreground">
                      {prod?.azienda.replace(" (nome dimostrativo)", "")} · {p.comune} · {p.distanzaKm} km
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>

          <h3 className="mt-10 text-lg">Produttori coinvolti</h3>
          <div className="mt-4 flex flex-wrap gap-3">
            {cassetta.produttori.map((slug) => {
              const p = getProduttore(slug);
              if (!p) return null;
              return (
                <Link
                  key={slug}
                  to="/produttori/$slug"
                  params={{ slug }}
                  className="flex items-center gap-2 rounded-full bg-card px-4 py-2 text-sm shadow-[var(--shadow-soft)] transition-colors hover:bg-card/70"
                >
                  <MapPin className="size-4 text-terracotta" aria-hidden="true" />
                  {p.azienda.replace(" (nome dimostrativo)", "")} — {p.comune}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* CORRELATE */}
      <section className="container-km py-14">
        <h2 className="text-2xl md:text-3xl">Anche queste potrebbero interessarti</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {correlate.map((c) => (
            <CassettaCard key={c.slug} cassetta={c} />
          ))}
        </div>
      </section>
    </>
  );
}
