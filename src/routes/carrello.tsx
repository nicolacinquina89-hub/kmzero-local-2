import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { toast } from "sonner";
import { Minus, Plus, ShoppingBasket, Trash2, Truck, TicketPercent, X, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { PageHeader } from "@/components/PageHeader";
import {
  DELIVERY_FEE,
  formatEuro,
  FREE_SHIPPING_THRESHOLD,
  FREQUENZE,
  getCassetta,
  PROMO_CODES,
} from "@/data/km-zero";
import { useCart } from "@/lib/cart";

export const Route = createFileRoute("/carrello")({
  head: () => ({
    meta: [
      { title: "Il tuo carrello | KM Zero" },
      { name: "description", content: "Rivedi le cassette selezionate, il costo di consegna e procedi all'ordine." },
      { property: "og:title", content: "Il tuo carrello | KM Zero" },
      { property: "og:description", content: "Rivedi il tuo ordine di prodotti locali e completa l'acquisto." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Carrello,
});

function Carrello() {
  const {
    detailed,
    subtotal,
    shipping,
    discount,
    scontoAbbonamento,
    total,
    setQty,
    setFrequenza,
    setEsclusi,
    remove,
    detailedExtras,
    setExtraQty,
    removeExtra,
    applyPromo,
    promo,
    removePromo,
    promoError,
    ready,
  } = useCart();
  const [code, setCode] = useState("");

  const base = subtotal - discount - scontoAbbonamento;
  const mancante = Math.max(0, FREE_SHIPPING_THRESHOLD - base);
  const progresso = Math.min(100, (base / FREE_SHIPPING_THRESHOLD) * 100);

  if (ready && detailed.length === 0 && detailedExtras.length === 0) {
    return (
      <>
        <PageHeader title="Il tuo carrello" subtitle="Al momento non hai ancora aggiunto nessuna cassetta." />
        <div className="container-km py-16 text-center">
          <ShoppingBasket className="mx-auto size-12 text-sage" aria-hidden="true" />
          <p className="mt-4 text-muted-foreground">Scegli la cassetta più adatta a te e torna qui per completare l'ordine.</p>
          <Button asChild size="lg" className="mt-6 rounded-full">
            <Link to="/cassette">Vedi le cassette</Link>
          </Button>
        </div>
      </>
    );
  }

  return (
    <>
      <PageHeader title="Il tuo carrello" subtitle="Controlla le cassette, modifica le quantità e procedi all'ordine." />

      <section className="container-km grid gap-8 py-10 lg:grid-cols-[1.6fr_1fr] lg:py-14">
        <div className="space-y-4">
          {/* Soglia consegna gratuita */}
          <div className="rounded-3xl border border-border bg-card p-5">
            <p className="flex items-center gap-2 text-sm">
              <Truck className="size-4 text-primary" aria-hidden="true" />
              {mancante > 0 ? (
                <>
                  Ti mancano <strong>{formatEuro(mancante)}</strong> per la consegna gratuita.
                </>
              ) : (
                <strong>Hai raggiunto la soglia: consegna gratuita.</strong>
              )}
            </p>
            <Progress value={progresso} className="mt-3 h-2" />
            <p className="mt-2 text-xs text-muted-foreground">
              Soglia dimostrativa: {formatEuro(FREE_SHIPPING_THRESHOLD)} — facilmente modificabile.
            </p>
          </div>

          {detailed.map(({ item, cassetta }) => (
            <article key={item.slug} className="flex gap-4 rounded-3xl border border-border bg-card p-4 sm:p-5">
              <img
                src={cassetta.immagine}
                alt={cassetta.nome}
                loading="lazy"
                width={200}
                height={200}
                className="size-24 shrink-0 rounded-2xl object-cover sm:size-28"
              />
              <div className="flex-1">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="text-lg">
                      <Link to="/cassette/$slug" params={{ slug: cassetta.slug }} className="hover:text-primary">
                        {cassetta.nome}
                      </Link>
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      {cassetta.persone} · {cassetta.peso}
                    </p>
                    {item.esclusi && item.esclusi.length > 0 && (
                      <div className="mt-2">
                        <p className="text-xs text-muted-foreground">Prodotti esclusi:</p>
                        <ul className="mt-1 flex flex-wrap gap-1.5">
                          {item.esclusi.map((e) => (
                            <li key={e}>
                              <button
                                type="button"
                                onClick={() =>
                                  setEsclusi(item.slug, (item.esclusi ?? []).filter((x) => x !== e))
                                }
                                aria-label={`Rimetti ${e} nella cassetta`}
                                className="flex items-center gap-1 rounded-full border border-dashed border-border px-2.5 py-1 text-xs text-muted-foreground line-through hover:text-foreground"
                              >
                                {e}
                                <RotateCcw className="size-3 no-underline" aria-hidden="true" />
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {(() => {
                      const c = getCassetta(item.slug);
                      const disponibili = (c?.contenuto ?? []).filter((x) => !(item.esclusi ?? []).includes(x));
                      if (disponibili.length === 0) return null;
                      return (
                        <details className="mt-2">
                          <summary className="cursor-pointer text-xs text-primary">Escludi un prodotto</summary>
                          <ul className="mt-2 flex flex-wrap gap-1.5">
                            {disponibili.map((x) => (
                              <li key={x}>
                                <button
                                  type="button"
                                  onClick={() => setEsclusi(item.slug, [...(item.esclusi ?? []), x])}
                                  aria-label={`Escludi ${x}`}
                                  className="flex items-center gap-1 rounded-full bg-secondary/70 px-2.5 py-1 text-xs hover:bg-secondary"
                                >
                                  {x}
                                  <X className="size-3" aria-hidden="true" />
                                </button>
                              </li>
                            ))}
                          </ul>
                        </details>
                      );
                    })()}
                  </div>
                  <p className="font-semibold text-primary">{formatEuro(cassetta.prezzo * item.qty)}</p>
                </div>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {FREQUENZE.map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      aria-pressed={item.frequenza === f.id}
                      onClick={() => setFrequenza(item.slug, f.id)}
                      className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                        item.frequenza === f.id
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <div className="flex items-center gap-1 rounded-full border border-border p-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="size-8 rounded-full"
                      onClick={() => setQty(item.slug, item.qty - 1)}
                      aria-label={`Diminuisci quantità di ${cassetta.nome}`}
                    >
                      <Minus className="size-4" />
                    </Button>
                    <span className="w-7 text-center text-sm font-medium">{item.qty}</span>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="size-8 rounded-full"
                      onClick={() => setQty(item.slug, item.qty + 1)}
                      aria-label={`Aumenta quantità di ${cassetta.nome}`}
                    >
                      <Plus className="size-4" />
                    </Button>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="rounded-full text-muted-foreground hover:text-destructive"
                    onClick={() => {
                      remove(item.slug);
                      toast(`${cassetta.nome} rimossa dal carrello`);
                    }}
                  >
                    <Trash2 className="mr-1.5 size-4" aria-hidden="true" />
                    Rimuovi
                  </Button>
                </div>
              </div>
            </article>
          ))}

          {detailedExtras.length > 0 && (
            <div className="rounded-3xl border border-border bg-card p-5">
              <h2 className="text-lg">Prodotti extra</h2>
              <ul className="mt-3 divide-y divide-border">
                {detailedExtras.map(({ item, extra }) => (
                  <li key={item.id} className="flex items-center gap-3 py-3">
                    <span className="text-2xl" aria-hidden="true">{extra.emoji}</span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium">{extra.nome}</p>
                      <p className="text-xs text-muted-foreground">
                        {extra.formato} · {formatEuro(extra.prezzo)}
                      </p>
                    </div>
                    <div className="flex items-center gap-1 rounded-full border border-border p-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="size-8 rounded-full"
                        aria-label={`Diminuisci ${extra.nome}`}
                        onClick={() => setExtraQty(item.id, item.qty - 1)}
                      >
                        <Minus className="size-4" />
                      </Button>
                      <span className="w-7 text-center text-sm font-medium">{item.qty}</span>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="size-8 rounded-full"
                        aria-label={`Aumenta ${extra.nome}`}
                        onClick={() => setExtraQty(item.id, item.qty + 1)}
                      >
                        <Plus className="size-4" />
                      </Button>
                    </div>
                    <p className="w-20 text-right text-sm font-semibold text-primary">
                      {formatEuro(extra.prezzo * item.qty)}
                    </p>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="size-8 rounded-full text-muted-foreground hover:text-destructive"
                      aria-label={`Rimuovi ${extra.nome}`}
                      onClick={() => {
                        removeExtra(item.id);
                        toast(`${extra.nome} rimosso dal carrello`);
                      }}
                    >
                      <Trash2 className="size-4" />
                    </Button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="rounded-3xl border border-dashed border-border p-5 text-sm text-muted-foreground">
            Vuoi aggiungere olio, miele, conserve o formaggi?{" "}
            <Link to="/cassette" className="font-medium text-primary hover:underline">
              Scegli i prodotti extra
            </Link>
            .
          </div>
        </div>

        {/* Riepilogo */}
        <aside className="h-fit rounded-3xl border border-border bg-card p-6 shadow-[var(--shadow-card)] lg:sticky lg:top-24">
          <h2 className="text-xl">Riepilogo</h2>

          <div className="mt-5 space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Subtotale</span>
              <span className="font-medium">{formatEuro(subtotal)}</span>
            </div>
            {scontoAbbonamento > 0 && (
              <div className="flex justify-between text-terracotta">
                <span>Sconto consegna ricorrente</span>
                <span className="font-medium">−{formatEuro(scontoAbbonamento)}</span>
              </div>
            )}
            {discount > 0 && (
              <div className="flex justify-between text-terracotta">
                <span>Sconto {promo}</span>
                <span className="font-medium">−{formatEuro(discount)}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-muted-foreground">Consegna</span>
              <span className="font-medium">{shipping === 0 ? "Gratuita" : formatEuro(shipping)}</span>
            </div>
          </div>

          <Separator className="my-5" />

          <div className="flex items-baseline justify-between">
            <span className="text-base font-semibold">Totale</span>
            <span className="text-2xl font-semibold text-primary">{formatEuro(total)}</span>
          </div>

          <div className="mt-6">
            <Label htmlFor="promo" className="mb-2 flex items-center gap-2 text-sm font-medium">
              <TicketPercent className="size-4" aria-hidden="true" /> Codice promozionale
            </Label>
            {promo ? (
              <div className="flex items-center justify-between rounded-full bg-secondary px-4 py-2 text-sm">
                <span>
                  {promo} — {PROMO_CODES[promo]?.label}
                </span>
                <button type="button" onClick={removePromo} className="text-muted-foreground hover:text-destructive">
                  Rimuovi
                </button>
              </div>
            ) : (
              <form
                className="flex gap-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (applyPromo(code)) {
                    toast.success("Codice applicato");
                    setCode("");
                  }
                }}
              >
                <Input
                  id="promo"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="Es. BENVENUTO10"
                  className="h-11 rounded-full px-4"
                />
                <Button type="submit" variant="secondary" className="h-11 rounded-full px-5">
                  Applica
                </Button>
              </form>
            )}
            {promoError && !promo && (
              <p role="alert" className="mt-2 text-sm text-destructive">
                {promoError}
              </p>
            )}
          </div>

          <Button asChild size="lg" className="mt-6 h-13 w-full rounded-full text-base">
            <Link to="/checkout">Procedi al checkout</Link>
          </Button>

          <p className="mt-4 text-xs text-muted-foreground">
            Consegna {formatEuro(DELIVERY_FEE)}, gratuita sopra {formatEuro(FREE_SHIPPING_THRESHOLD)}. Valori
            dimostrativi. Il carrello viene salvato sul tuo dispositivo.
          </p>
        </aside>
      </section>
    </>
  );
}
