import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { images } from "@/data/km-zero";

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
        eyebrow="Chi siamo"
        title="Il mercato digitale dei produttori locali."
        subtitle="KM Zero riunisce i prodotti dei produttori locali in un'unica spesa semplice e comoda, consegnata direttamente a casa. Frutta, verdura e specialità del territorio, con provenienza trasparente e distanze reali."
      />

      <section className="container-km grid items-center gap-10 py-12 lg:grid-cols-2 lg:py-16">
        <img
          src={images.campi}
          alt="Campi coltivati tra Vasto e San Salvo, con il mare Adriatico sullo sfondo"
          loading="lazy"
          width={1600}
          height={900}
          className="aspect-[16/10] w-full rounded-[2rem] object-cover shadow-[var(--shadow-card)]"
        />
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
          <p className="text-sm">
            Nota: i contenuti di questa pagina sono dimostrativi e vanno completati con le informazioni reali del
            progetto (ragione sociale, sede, referenti).
          </p>
        </div>
      </section>

      <section className="container-km pb-16">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { t: "La nostra promessa", d: "La qualità dei produttori locali, in un unico ordine e direttamente a casa tua." },
            { t: "Trasparenza", d: "Mostriamo produttore, comune e distanza reale. Non dichiariamo caratteristiche non verificate." },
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
