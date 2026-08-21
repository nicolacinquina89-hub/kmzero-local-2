import { useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { toast } from "sonner";
import { Minus, Plus, Truck, Snowflake, Info, MapPin, Sprout, X, RotateCcw, Check, CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { CassettaCardCompact } from "@/components/CassettaCardCompact";
import { FrequenzaSelector } from "@/components/FrequenzaSelector";
import { PrezzoRicorrente } from "@/components/PrezzoRicorrente";
import {
  calcolaPrezzi,
  cassette,
  CATEGORIE_EXTRA,
  CONFIG_ORDINE,
  DELIVERY_FEE,
  EXTRA_DISPONIBILI,
  formatData,
  formatEuro,
  getCassetta,
  getFrequenza,
  getProduttore,
  FASCE_ORARIE,
  GIORNI_CONSEGNA,
  images,
  NOTA_VARIAZIONI,
  prodottiSettimana,
  prossimaConsegna,
  extras as tuttiExtra,
  type FrequenzaId,
} from "@/data/km-zero";
import { useCart } from "@/lib/cart";

const MAX_ESCLUSIONI = 2;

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
  const { add, addExtra } = useCart();
  const [qty, setQty] = useState(1);
  const [esclusi, setEsclusi] = useState<string[]>([]);
  const [extraScelti, setExtraScelti] = useState<Record<string, number>>({});
  const [categoria, setCategoria] = useState<string>("Tutti");
  const [attiva, setAttiva] = useState(0);
  const [frequenza, setFrequenza] = useState<FrequenzaId>("settimanale");
  const prezzi = calcolaPrezzi(cassetta.prezzo, frequenza);
  const prima = prossimaConsegna();

  const totaleExtra = Object.entries(extraScelti).reduce(
    (sum, [id, n]) => sum + (tuttiExtra.find((e) => e.id === id)?.prezzo ?? 0) * n,
    0,
  );

  const gallery = [cassetta.immagine, images.raccoltaSettimana, images.campi];
  const correlate = cassette.filter((c) => c.slug !== cassetta.slug);
  const prodotti = prodottiSettimana.filter((p) => cassetta.contenuto.includes(p.nome));
  const limiteRaggiunto = esclusi.length >= MAX_ESCLUSIONI;

  function aggiungiAlCarrello() {
    add(cassetta.slug, qty, esclusi, frequenza);
    Object.entries(extraScelti).forEach(([id, n]) => addExtra(id, n));
    toast.success(
      frequenza === "singolo"
        ? `${cassetta.nome} × ${qty} aggiunta al carrello`
        : `${cassetta.nome} × ${qty} con consegna ${getFrequenza(frequenza).breve}`,
    );
  }

  const etichettaCta =
    frequenza === "singolo"
      ? "Aggiungi al carrello"
      : `Attiva consegna ${getFrequenza(frequenza).breve}`;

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
        <div className="lg:sticky lg:top-28 lg:h-fit">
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

        <div className="min-w-0">
          {/* 1. Identità */}
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="rounded-full">Prodotti di stagione</Badge>
            {cassetta.evidenza && (
              <Badge className="rounded-full bg-terracotta text-terracotta-foreground hover:bg-terracotta">
                {cassetta.evidenza}
              </Badge>
            )}
          </div>

          <h1 className="mt-4 text-3xl md:text-4xl">{cassetta.nome}</h1>
          <p className="mt-2 text-muted-foreground">
            Per {cassetta.persone} · {cassetta.peso}
          </p>

          {/* 2. Prezzo trasparente */}
          <PrezzoRicorrente prezzo={cassetta.prezzo} frequenza={frequenza} className="mt-5" />
          <p className="mt-2 text-sm text-muted-foreground">
            Consegna a Vasto e San Salvo: +{formatEuro(DELIVERY_FEE)}
          </p>

          {/* 3. Frequenza */}
          <div className="mt-6">
            <FrequenzaSelector value={frequenza} onChange={setFrequenza} />
          </div>

          {/* 4. Prossima consegna */}
          <p className="mt-4 flex gap-3 rounded-2xl bg-secondary/60 p-4 text-sm">
            <CalendarDays className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
            <span>
              Prima consegna <strong>{formatData(prima)}</strong>. Ordina entro {CONFIG_ORDINE.labelScadenza}: consegna
              il {GIORNI_CONSEGNA[0]!.label.toLowerCase()} {FASCE_ORARIE[0]!.label}.
            </span>
          </p>

          {/* 5. Quantità + CTA */}
          <div className="mt-6 flex flex-wrap items-center gap-4">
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

          <Button size="lg" className="mt-5 h-13 w-full rounded-full text-base" onClick={aggiungiAlCarrello}>
            {etichettaCta}
            {totaleExtra > 0 ? ` · +${formatEuro(totaleExtra)} extra` : ""}
          </Button>
          <p className="mt-2 text-center text-xs text-muted-foreground">
            {frequenza === "singolo"
              ? "Nessun rinnovo automatico."
              : "Salti una consegna o interrompi quando vuoi."}
          </p>

          <Separator className="my-8" />

          {/* 6. Contenuto ed esclusioni */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg">Contenuto di questa settimana</h2>
              {esclusi.length > 0 && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="rounded-full text-muted-foreground"
                  onClick={() => setEsclusi([])}
                >
                  <RotateCcw className="mr-1.5 size-3.5" aria-hidden="true" />
                  Ripristina tutto
                </Button>
              )}
            </div>
            <p className="mt-1 text-sm text-muted-foreground">
              Puoi escludere fino a {MAX_ESCLUSIONI} prodotti: li sostituiamo con alternative di valore equivalente.
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {cassetta.contenuto.map((c) => {
                const escluso = esclusi.includes(c);
                const bloccato = !escluso && limiteRaggiunto;
                return (
                  <li key={c}>
                    <button
                      type="button"
                      aria-pressed={escluso}
                      disabled={bloccato}
                      aria-label={escluso ? `Rimetti ${c} nella cassetta` : `Escludi ${c} dalla cassetta`}
                      onClick={() =>
                        setEsclusi((prev) => (escluso ? prev.filter((x) => x !== c) : [...prev, c]))
                      }
                      className={`group flex items-center gap-2 rounded-full px-3 py-1.5 text-sm transition-colors ${
                        escluso
                          ? "border border-dashed border-border bg-transparent text-muted-foreground line-through"
                          : bloccato
                            ? "cursor-not-allowed bg-card/60 text-muted-foreground"
                            : "bg-card shadow-[var(--shadow-soft)] hover:bg-secondary/60"
                      }`}
                    >
                      {c}
                      <span
                        className={`flex size-5 items-center justify-center rounded-full ${
                          escluso
                            ? "bg-secondary text-foreground"
                            : "bg-secondary text-muted-foreground group-hover:bg-terracotta group-hover:text-terracotta-foreground"
                        }`}
                        aria-hidden="true"
                      >
                        {escluso ? <RotateCcw className="size-3" /> : <X className="size-3" />}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
            {limiteRaggiunto && (
              <p className="mt-3 text-sm text-muted-foreground">
                Hai raggiunto il massimo di {MAX_ESCLUSIONI} esclusioni: la cassetta resta equilibrata.
              </p>
            )}
            <p className="mt-3 flex gap-2 text-sm text-muted-foreground">
              <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              {NOTA_VARIAZIONI}
            </p>
          </div>

          {/* 7. Extra (solo se attivi) */}
          {EXTRA_DISPONIBILI && (
            <div className="mt-8">
              <h2 className="text-lg">Aggiungi prodotti extra</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Altri prodotti locali che arrivano insieme alla consegna.
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {["Tutti", ...CATEGORIE_EXTRA].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={categoria === cat}
                    onClick={() => setCategoria(cat)}
                    className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                      categoria === cat
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <ul className="mt-4 grid max-h-96 gap-2 overflow-y-auto pr-1">
                {tuttiExtra
                  .filter((e) => categoria === "Tutti" || e.categoria === categoria)
                  .map((e) => {
                    const n = extraScelti[e.id] ?? 0;
                    return (
                      <li
                        key={e.id}
                        className={`flex items-center gap-3 rounded-2xl border p-3 ${
                          n > 0 ? "border-primary bg-secondary/50" : "border-border bg-card"
                        }`}
                      >
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-medium">{e.nome}</p>
                          <p className="text-xs text-muted-foreground">
                            {e.formato} · {formatEuro(e.prezzo)}
                          </p>
                        </div>
                        {n > 0 ? (
                          <div className="flex items-center gap-1 rounded-full border border-border bg-card p-1">
                            <Button
                              variant="ghost"
                              size="icon"
                              className="size-7 rounded-full"
                              aria-label={`Togli ${e.nome}`}
                              onClick={() =>
                                setExtraScelti((prev) => {
                                  const next = { ...prev };
                                  if ((next[e.id] ?? 0) <= 1) delete next[e.id];
                                  else next[e.id] = (next[e.id] ?? 0) - 1;
                                  return next;
                                })
                              }
                            >
                              <Minus className="size-3.5" />
                            </Button>
                            <span className="w-5 text-center text-sm font-medium">{n}</span>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="size-7 rounded-full"
                              aria-label={`Aggiungi ${e.nome}`}
                              onClick={() => setExtraScelti((prev) => ({ ...prev, [e.id]: n + 1 }))}
                            >
                              <Plus className="size-3.5" />
                            </Button>
                          </div>
                        ) : (
                          <Button
                            variant="outline"
                            size="sm"
                            className="rounded-full bg-card text-primary hover:text-primary"
                            onClick={() => setExtraScelti((prev) => ({ ...prev, [e.id]: 1 }))}
                          >
                            <Plus className="mr-1 size-3.5" aria-hidden="true" />
                            Aggiungi
                          </Button>
                        )}
                      </li>
                    );
                  })}
              </ul>
              {totaleExtra > 0 && (
                <p className="mt-3 flex items-center gap-2 text-sm">
                  <Check className="size-4 text-primary" aria-hidden="true" />
                  Extra selezionati: <strong>{formatEuro(totaleExtra)}</strong>
                </p>
              )}
            </div>
          )}

          {/* 8. Freschezza e logistica */}
          <div className="mt-8 space-y-3 rounded-3xl border border-border bg-card p-5 text-sm">
            <p className="flex gap-3">
              <Sprout className="size-4 shrink-0 text-primary" aria-hidden="true" />
              Raccolta entro le 24 ore precedenti la consegna, senza magazzini né passaggi intermedi.
            </p>
            <p className="flex gap-3">
              <Truck className="size-4 shrink-0 text-primary" aria-hidden="true" />
              Consegna a Vasto e San Salvo il {GIORNI_CONSEGNA[0]!.label.toLowerCase()} {FASCE_ORARIE[0]!.label}.
            </p>
            <p className="flex gap-3">
              <Snowflake className="size-4 shrink-0 text-primary" aria-hidden="true" />
              Conservazione: foglie e insalate in frigorifero, frutta a temperatura ambiente, ortaggi da radice in luogo
              fresco e asciutto.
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
                <li key={p.id} className="rounded-2xl bg-card p-5 shadow-[var(--shadow-soft)]">
                  <p className="font-medium">{p.nome}</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {prod?.azienda} · {p.comune}
                  </p>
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
                  {p.azienda} — {p.comune}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* CORRELATE */}
      <section className="container-km py-14 pb-28 lg:pb-14">
        <h2 className="text-2xl md:text-3xl">Anche queste potrebbero interessarti</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {correlate.map((c) => (
            <CassettaCardCompact key={c.slug} cassetta={c} />
          ))}
        </div>
      </section>

      {/* CTA STICKY MOBILE */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 p-3 backdrop-blur lg:hidden">
        <div className="container-km flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-primary">
              {formatEuro(prezzi.oggi * qty)}
              <span className="ml-1 text-xs font-normal text-muted-foreground">
                {prezzi.ricorrente ? "la prima consegna" : "una volta"}
              </span>
            </p>
            {prezzi.ricorrente && (
              <p className="truncate text-xs text-muted-foreground">
                poi {formatEuro(prezzi.successive * qty)} a consegna
              </p>
            )}
          </div>
          <Button className="h-12 shrink-0 rounded-full px-6" onClick={aggiungiAlCarrello}>
            {frequenza === "singolo" ? "Aggiungi" : "Attiva"}
          </Button>
        </div>
      </div>
    </>
  );
}
