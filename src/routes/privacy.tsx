import { createFileRoute, Link } from "@tanstack/react-router";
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
      <PageHeader title="Privacy Policy" subtitle="Come trattiamo i tuoi dati quando ordini una cassetta KM Zero." />
      <section className="container-km max-w-3xl space-y-6 py-12 text-muted-foreground">
        <p className="text-sm">Ultimo aggiornamento: 24 dicembre 2026.</p>

        <section>
          <h2 className="text-xl text-foreground">Titolare del trattamento</h2>
          <p className="mt-2">
            Il titolare del trattamento dei dati è KM0 srl, Via Liquirizia 44, San Salvo, P.IVA 02120230453. Per
            qualsiasi richiesta sui tuoi dati puoi scrivere a km0@gmail.com o usare la pagina{" "}
            <Link to="/contatti" className="font-medium text-primary underline underline-offset-2">
              Contatti
            </Link>
            .
          </p>
        </section>

        <section>
          <h2 className="text-xl text-foreground">Dati che raccogliamo</h2>
          <p className="mt-2">
            Quando completi un ordine raccogliamo i dati che inserisci nel checkout: nome e cognome, e-mail, telefono,
            indirizzo di consegna (via, civico, CAP, città) ed eventuali note per la consegna. Se ti iscrivi alla
            newsletter raccogliamo il tuo indirizzo e-mail. <strong>Non raccogliamo dati di pagamento</strong>: al
            momento si paga solo in contanti alla consegna.
          </p>
        </section>

        <section>
          <h2 className="text-xl text-foreground">Perché trattiamo i tuoi dati e su quale base</h2>
          <ul className="mt-2 list-disc space-y-2 pl-5">
            <li>
              Per <strong>gestire e consegnare il tuo ordine</strong> e contattarti riguardo alla consegna (anche per
              telefono o WhatsApp): base giuridica l'esecuzione del contratto (art. 6.1.b GDPR).
            </li>
            <li>
              Per <strong>adempiere a obblighi di legge</strong>, ad esempio fiscali e contabili (art. 6.1.c GDPR).
            </li>
            <li>
              Per inviarti la <strong>newsletter</strong>, solo se ti iscrivi: base giuridica il consenso (art. 6.1.a),
              che puoi revocare in ogni momento.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl text-foreground">A chi comunichiamo i dati</h2>
          <p className="mt-2">
            I dati dell'ordine vengono trasmessi e conservati tramite servizi di Google (Google Apps Script, Fogli
            Google e Gmail), che li tratta come responsabile per nostro conto per registrare l'ordine e avvisarci. Il
            sito è ospitato su Cloudflare. Se ci scrivi su WhatsApp, la conversazione è gestita da Meta. Questi
            fornitori possono trattare i dati anche al di fuori dell'Unione Europea, sulla base delle garanzie previste
            dal GDPR (ad esempio le clausole contrattuali standard). Non vendiamo né cediamo i tuoi dati a terzi per
            finalità di marketing.
          </p>
        </section>

        <section>
          <h2 className="text-xl text-foreground">Per quanto tempo li conserviamo</h2>
          <p className="mt-2">
            Conserviamo i dati dell'ordine per il tempo necessario a gestirlo e per i relativi obblighi di legge (in
            genere fino a 10 anni per i documenti fiscali). I dati usati per la newsletter restano fino alla tua
            disiscrizione.
          </p>
        </section>

        <section>
          <h2 className="text-xl text-foreground">I tuoi diritti</h2>
          <p className="mt-2">
            Puoi chiedere in ogni momento l'accesso, la rettifica, la cancellazione, la limitazione o la portabilità dei
            tuoi dati, e opporti al trattamento, scrivendo a km0@gmail.com. Hai inoltre il diritto di proporre
            reclamo al Garante per la protezione dei dati personali (www.garanteprivacy.it).
          </p>
        </section>
      </section>
    </>
  );
}
