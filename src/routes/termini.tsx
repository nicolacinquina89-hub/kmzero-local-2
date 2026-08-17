import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { CAP_SERVITI, DELIVERY_FEE, formatEuro, FREE_SHIPPING_THRESHOLD } from "@/data/km-zero";

export const Route = createFileRoute("/termini")({
  head: () => ({
    meta: [
      { title: "Termini e condizioni | KM Zero" },
      { name: "description", content: "Condizioni di vendita, consegna e gestione degli ordini di KM Zero." },
      { property: "og:title", content: "Termini e condizioni | KM Zero" },
      { property: "og:description", content: "Condizioni di vendita e consegna delle cassette KM Zero." },
    ],
  }),
  component: Termini,
});

function Termini() {
  return (
    <>
      <PageHeader title="Termini e condizioni" subtitle="Bozza da completare con i dati legali dell'azienda e la revisione di un consulente." />
      <section className="container-km max-w-3xl space-y-6 py-12 text-muted-foreground">
        <p className="rounded-2xl bg-secondary/60 p-4 text-sm text-foreground">
          Testo segnaposto: prezzi, soglie e condizioni indicati nel sito sono dimostrativi e vanno confermati.
        </p>
        <section>
          <h2 className="text-xl text-foreground">Zone di consegna</h2>
          <p className="mt-2">{CAP_SERVITI.map((c) => `${c.comune} (${c.cap})`).join(", ")}.</p>
        </section>
        <section>
          <h2 className="text-xl text-foreground">Costi di consegna</h2>
          <p className="mt-2">
            {formatEuro(DELIVERY_FEE)} per ordine, gratuita sopra {formatEuro(FREE_SHIPPING_THRESHOLD)}.
          </p>
        </section>
        <section>
          <h2 className="text-xl text-foreground">Composizione della cassetta</h2>
          <p className="mt-2">
            Il contenuto è indicativo e può variare in base alla disponibilità e alla qualità del raccolto. In caso di
            variazioni viene fornito un prodotto di valore equivalente.
          </p>
        </section>
        <section>
          <h2 className="text-xl text-foreground">Pagamenti</h2>
          <p className="mt-2">
            In questa versione del sito il pagamento non viene elaborato. L'integrazione con un fornitore di pagamenti
            verrà attivata prima dell'apertura del servizio.
          </p>
        </section>
      </section>
    </>
  );
}
