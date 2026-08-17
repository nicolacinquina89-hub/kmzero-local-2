import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";

export const Route = createFileRoute("/cookie")({
  head: () => ({
    meta: [
      { title: "Cookie Policy | KM Zero" },
      { name: "description", content: "Quali cookie e tecnologie di memorizzazione utilizza il sito KM Zero." },
      { property: "og:title", content: "Cookie Policy | KM Zero" },
      { property: "og:description", content: "Informativa sui cookie e sulla memorizzazione locale del carrello." },
    ],
  }),
  component: Cookie,
});

function Cookie() {
  return (
    <>
      <PageHeader title="Cookie Policy" subtitle="Bozza da completare con l'elenco reale dei servizi di terze parti utilizzati." />
      <section className="container-km max-w-3xl space-y-6 py-12 text-muted-foreground">
        <p className="rounded-2xl bg-secondary/60 p-4 text-sm text-foreground">
          Testo segnaposto da adeguare quando saranno attivi analytics, pagamenti e strumenti di marketing.
        </p>
        <section>
          <h2 className="text-xl text-foreground">Memorizzazione locale</h2>
          <p className="mt-2">
            Il contenuto del carrello viene salvato nel browser (localStorage) per non perdere la selezione tra una
            visita e l'altra. Non viene usato per profilazione.
          </p>
        </section>
        <section>
          <h2 className="text-xl text-foreground">Cookie tecnici</h2>
          <p className="mt-2">Necessari al funzionamento del sito e alla gestione della sessione di acquisto.</p>
        </section>
      </section>
    </>
  );
}
