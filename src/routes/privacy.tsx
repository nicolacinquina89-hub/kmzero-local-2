import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy | KM Zero" },
      { name: "description", content: "Come KM Zero tratta i dati personali dei clienti per ordini e consegne." },
      { property: "og:title", content: "Privacy Policy | KM Zero" },
      { property: "og:description", content: "Informativa sul trattamento dei dati personali di KM Zero." },
    ],
  }),
  component: Privacy,
});

function Privacy() {
  return (
    <>
      <PageHeader title="Privacy Policy" subtitle="Bozza da completare con il titolare del trattamento e i dati reali dell'azienda." />
      <section className="container-km max-w-3xl space-y-6 py-12 text-muted-foreground">
        <p className="rounded-2xl bg-secondary/60 p-4 text-sm text-foreground">
          Testo segnaposto. Prima della pubblicazione va redatto con il supporto di un consulente, indicando titolare,
          base giuridica, finalità, tempi di conservazione e diritti dell'interessato.
        </p>
        <section>
          <h2 className="text-xl text-foreground">Dati raccolti</h2>
          <p className="mt-2">Dati di contatto e di consegna necessari a evadere l'ordine: nome, e-mail, telefono, indirizzo, note di consegna.</p>
        </section>
        <section>
          <h2 className="text-xl text-foreground">Finalità</h2>
          <p className="mt-2">Gestione dell'ordine, comunicazioni sulla consegna e, previo consenso, invio della newsletter.</p>
        </section>
        <section>
          <h2 className="text-xl text-foreground">Diritti</h2>
          <p className="mt-2">Puoi chiedere accesso, rettifica o cancellazione dei tuoi dati scrivendo ai recapiti indicati nella pagina Contatti.</p>
        </section>
      </section>
    </>
  );
}
