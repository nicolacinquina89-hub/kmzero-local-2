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
      <PageHeader title="Cookie Policy" subtitle="Cookie e memorizzazione locale usati dal sito KM Zero." />
      <section className="container-km max-w-3xl space-y-6 py-12 text-muted-foreground">
        <p className="text-sm">Ultimo aggiornamento: 24 dicembre 2026.</p>

        <section>
          <h2 className="text-xl text-foreground">Memorizzazione locale (carrello)</h2>
          <p className="mt-2">
            Il contenuto del carrello e alcune preferenze vengono salvati nel tuo browser (localStorage) perché la
            selezione non vada persa tra una visita e l'altra. Questi dati restano sul tuo dispositivo, non vengono
            inviati a terzi e non sono usati per profilazione.
          </p>
        </section>

        <section>
          <h2 className="text-xl text-foreground">Cookie tecnici</h2>
          <p className="mt-2">
            Usiamo solo i cookie strettamente necessari al funzionamento del sito e alla sessione di acquisto. Per
            legge non richiedono il tuo consenso.
          </p>
        </section>

        <section>
          <h2 className="text-xl text-foreground">Statistiche e marketing</h2>
          <p className="mt-2">
            Al momento non utilizziamo cookie di analisi o di marketing di terze parti. Se in futuro li introdurremo,
            aggiorneremo questa pagina e ti chiederemo il consenso preventivo.
          </p>
        </section>
      </section>
    </>
  );
}
