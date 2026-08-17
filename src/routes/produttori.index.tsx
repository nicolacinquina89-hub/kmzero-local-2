import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { MapPin } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { produttori } from "@/data/km-zero";

export const Route = createFileRoute("/produttori/")({
  head: () => ({
    meta: [
      { title: "I produttori locali di Vasto e San Salvo | KM Zero" },
      {
        name: "description",
        content:
          "Le aziende agricole del territorio che riforniscono le cassette KM Zero: comune, distanza reale e prodotti coltivati.",
      },
      { property: "og:title", content: "Conosci chi coltiva ciò che mangi | KM Zero" },
      {
        property: "og:description",
        content: "Storia, località e prodotti delle aziende agricole locali che riforniscono KM Zero.",
      },
    ],
  }),
  component: ProduttoriPage,
});

function ProduttoriPage() {
  const comuni = ["Tutti", ...new Set(produttori.map((p) => p.comune))];
  const tipologie = ["Tutte", ...new Set(produttori.flatMap((p) => p.tipologie))];

  const [comune, setComune] = useState("Tutti");
  const [tipo, setTipo] = useState("Tutte");
  const [maxKm, setMaxKm] = useState(30);

  const visibili = produttori.filter(
    (p) =>
      (comune === "Tutti" || p.comune === comune) &&
      (tipo === "Tutte" || p.tipologie.includes(tipo)) &&
      p.distanzaKm <= maxKm,
  );

  return (
    <>
      <PageHeader
        eyebrow="Territorio"
        title="Conosci chi coltiva ciò che mangi."
        subtitle="Dietro ogni prodotto c'è un'azienda, una famiglia e un territorio. Per questo mostriamo sempre chi lo produce e da dove arriva."
      />

      <section className="container-km py-10 md:py-14">
        <div className="grid gap-5 rounded-3xl border border-border bg-card p-6 md:grid-cols-3">
          <div>
            <p className="mb-2 text-sm font-medium">Comune</p>
            <div className="flex flex-wrap gap-2">
              {comuni.map((c) => (
                <Button
                  key={c}
                  size="sm"
                  variant={comune === c ? "default" : "outline"}
                  className="rounded-full"
                  onClick={() => setComune(c)}
                  aria-pressed={comune === c}
                >
                  {c}
                </Button>
              ))}
            </div>
          </div>
          <div>
            <p className="mb-2 text-sm font-medium">Tipologia di prodotto</p>
            <div className="flex flex-wrap gap-2">
              {tipologie.map((t) => (
                <Button
                  key={t}
                  size="sm"
                  variant={tipo === t ? "default" : "outline"}
                  className="rounded-full"
                  onClick={() => setTipo(t)}
                  aria-pressed={tipo === t}
                >
                  {t}
                </Button>
              ))}
            </div>
          </div>
          <div>
            <label htmlFor="distanza" className="mb-2 block text-sm font-medium">
              Distanza massima: {maxKm} km
            </label>
            <input
              id="distanza"
              type="range"
              min={5}
              max={30}
              step={1}
              value={maxKm}
              onChange={(e) => setMaxKm(Number(e.target.value))}
              className="w-full accent-[var(--color-primary)]"
            />
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibili.map((p) => (
            <article key={p.slug} className="overflow-hidden rounded-3xl bg-card shadow-[var(--shadow-card)]">
              <img
                src={p.immagine}
                alt={`${p.produttore} dell'azienda ${p.azienda} nel comune di ${p.comune}`}
                loading="lazy"
                width={1200}
                height={900}
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="p-6">
                <h2 className="text-lg">{p.azienda}</h2>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                  <MapPin className="size-4 text-terracotta" aria-hidden="true" />
                  {p.comune} · {p.distanzaKm} km da {p.distanzaDa}
                </p>
                <p className="mt-3 text-sm">{p.storiaBreve}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.tipologie.map((t) => (
                    <Badge key={t} variant="secondary" className="rounded-full font-normal">
                      {t}
                    </Badge>
                  ))}
                </div>
                <Button asChild variant="outline" className="mt-5 w-full rounded-full">
                  <Link to="/produttori/$slug" params={{ slug: p.slug }}>
                    Conosci il produttore
                  </Link>
                </Button>
              </div>
            </article>
          ))}
        </div>

        {visibili.length === 0 && (
          <p className="mt-10 rounded-3xl border border-dashed border-border p-8 text-center text-muted-foreground">
            Nessun produttore corrisponde ai filtri selezionati.
          </p>
        )}

        <p className="mt-8 text-sm text-muted-foreground">
          Nomi aziendali, distanze e storie sono contenuti dimostrativi da sostituire con dati reali e verificati.
          Le certificazioni vengono indicate solo quando documentate dal produttore.
        </p>
      </section>
    </>
  );
}
