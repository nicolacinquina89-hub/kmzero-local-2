import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { MappaItalia } from "@/components/MappaItalia";

export const Route = createFileRoute("/chi-siamo")({
  head: () => ({
    meta: [
      { title: "Chi siamo — il mercato digitale dei produttori locali | KM Zero" },
      {
        name: "description",
        content:
          "KM Zero nasce tra Vasto e San Salvo per riunire i prodotti dei produttori locali in un'unica spesa, con provenienza trasparente e consegna a domicilio.",
      },
      { property: "og:title", content: "Chi siamo | KM Zero" },
      {
        property: "og:description",
        content: "Un progetto nato in Abruzzo per rendere semplice acquistare dai produttori locali.",
      },
    ],
  }),
  component: ChiSiamo,
});

function ChiSiamo() {
  return (
    <>
      <PageHeader
        title="Il mercato digitale dei produttori locali."
        subtitle="KM Zero riunisce i prodotti dei produttori locali in un'unica spesa semplice e comoda, consegnata direttamente a casa. Frutta, verdura e specialità del territorio, con provenienza trasparente."
      />

      <section className="container-km grid items-center gap-10 py-12 lg:grid-cols-2 lg:py-16">
        <div className="overflow-hidden rounded-[2rem] bg-mkt-green text-cream shadow-[var(--shadow-card)]">
          <div className="mkt-awning h-4" aria-hidden="true" />
          <div className="mkt-valance" aria-hidden="true" />
          <div className="flex flex-col items-center justify-center gap-4 px-8 py-14 text-center">
            <span className="mkt-plate px-5 py-2.5 text-base">Vasto · San Salvo</span>
            <p className="font-hand text-4xl leading-none text-mkt-sun">il mercato di qui</p>
            <p className="max-w-xs text-sm text-cream/85">
              Aziende agricole del territorio, un solo ordine, provenienza sempre visibile.
            </p>
          </div>
        </div>
        <div className="space-y-4 text-muted-foreground">
          <h2 className="text-2xl text-foreground md:text-3xl">Siamo partiti da qui</h2>
          <p>
            KM Zero nasce tra Vasto e San Salvo, in Abruzzo. Qui ci sono aziende agricole che lavorano bene e clienti
            che vorrebbero comprare da loro, ma non hanno il tempo di girare tra più aziende in una settimana.
          </p>
          <p>
            Abbiamo scelto di risolvere esattamente questo: selezioniamo i produttori, riuniamo i loro prodotti in
            un'unica cassetta e la consegniamo a casa. Un solo ordine, più produttori, provenienza sempre visibile.
          </p>
          <p>
            Iniziamo con frutta e verdura di stagione. Man mano che i rapporti con i produttori crescono, aggiungeremo
            miele, olio, formaggi, conserve, passate, confetture, farine e legumi.
          </p>
        </div>
      </section>

      <section className="container-km pb-4">
        <MappaItalia />
      </section>

      <section className="container-km py-12">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { t: "La nostra promessa", d: "La qualità dei produttori locali, in un unico ordine e direttamente a casa tua." },
            { t: "Trasparenza", d: "Mostriamo sempre il produttore e il comune di provenienza. Non dichiariamo caratteristiche non verificate." },
            { t: "Stagionalità", d: "Vendiamo quello che viene raccolto adesso, non quello che sarebbe comodo avere sempre." },
          ].map((c) => (
            <article key={c.t} className="rounded-3xl border border-border bg-card p-7 shadow-[var(--shadow-soft)]">
              <h2 className="text-xl">{c.t}</h2>
              <p className="mt-3 text-sm text-muted-foreground">{c.d}</p>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <Button asChild size="lg" className="rounded-full">
            <Link to="/cassette">Scopri le cassette</Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="rounded-full bg-card">
            <Link to="/produttori">Conosci i produttori</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
