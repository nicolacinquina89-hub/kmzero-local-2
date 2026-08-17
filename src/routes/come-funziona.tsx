import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { CapChecker } from "@/components/CapChecker";
import { GIORNI_CONSEGNA, FASCE_ORARIE, CAP_SERVITI, NOTA_VARIAZIONI } from "@/data/km-zero";

export const Route = createFileRoute("/come-funziona")({
  head: () => ({
    meta: [
      { title: "Come funziona la spesa a km zero | KM Zero" },
      {
        name: "description",
        content:
          "Come selezioniamo i produttori, come componiamo la cassetta, come funziona la consegna a Vasto e San Salvo e cosa succede se un prodotto non è disponibile.",
      },
      { property: "og:title", content: "Come funziona | KM Zero" },
      {
        property: "og:description",
        content: "Dalla selezione dei produttori alla consegna a casa: tutti i passaggi di un ordine KM Zero.",
      },
    ],
  }),
  component: ComeFunziona,
});

const sezioni = [
  {
    t: "Come selezioniamo i produttori",
    p: [
      "Andiamo di persona nelle aziende agricole della zona di Vasto e San Salvo. Valutiamo cosa coltivano, in che periodo, con quali quantità e con quale continuità possono rifornirci.",
      "Pubblichiamo solo le informazioni che il produttore ci conferma: comune, distanza, prodotti e metodo di lavoro. Non attribuiamo certificazioni che non siano documentate.",
    ],
  },
  {
    t: "Come viene composta la cassetta",
    p: [
      "Ogni settimana raccogliamo la disponibilità dei produttori e componiamo le tre cassette bilanciando frutta e verdura, prodotti da consumare subito e prodotti che si conservano più a lungo.",
      "Il numero di varietà cresce con il formato: la Piccola contiene meno tipi, la Famiglia più varietà e quantità maggiori.",
    ],
  },
  {
    t: "Perché il contenuto cambia durante l'anno",
    p: [
      "Perché seguiamo il raccolto. In primavera trovi più verdure a foglia, in estate pomodori, zucchine e frutta da consumare fresca, in autunno e inverno ortaggi da radice, cavoli e agrumi.",
      NOTA_VARIAZIONI,
    ],
  },
  {
    t: "Come funziona la consegna",
    p: [
      `Consegniamo il ${GIORNI_CONSEGNA.map((g) => g.label.toLowerCase()).join(", ")}, nella fascia ${FASCE_ORARIE.map((f) => f.label).join(" o ")}. Giorno e fascia si scelgono durante il checkout.`,
      "Prepariamo la cassetta il giorno stesso della consegna. Se non sei in casa puoi indicare nelle note un luogo sicuro o il nominativo di un vicino.",
    ],
  },
  {
    t: "Cosa succede se un prodotto non è disponibile",
    p: [
      "Lo sostituiamo con un prodotto di valore equivalente, per quanto possibile della stessa categoria. Se non esiste un'alternativa, aumentiamo la quantità degli altri prodotti.",
      "Nella scheda dell'ordine trovi sempre il contenuto effettivo della settimana.",
    ],
  },
  {
    t: "Come gestiamo i prodotti non graditi",
    p: [
      "Nella pagina di ogni cassetta puoi indicare fino a due prodotti che preferisci non ricevere. La sostituzione avviene solo se è disponibile un'alternativa equivalente.",
      "Non gestiamo esclusioni superiori a due prodotti, perché la cassetta perderebbe l'equilibrio con cui viene composta.",
    ],
  },
  {
    t: "Quali zone sono servite",
    p: [
      `Al momento consegniamo a ${CAP_SERVITI.map((c) => `${c.comune} (${c.cap})`).join(" e ")}. Stiamo valutando l'estensione ai comuni vicini in base alle richieste ricevute.`,
    ],
  },
];

function ComeFunziona() {
  return (
    <>
      <PageHeader
        eyebrow="Come funziona"
        title="Scegli la cassetta, scopri da dove arrivano i prodotti e ricevila a casa."
        subtitle="Tutto quello che succede tra il campo e la tua porta, spiegato senza giri di parole."
      />

      <section className="container-km grid gap-10 py-12 lg:grid-cols-[2fr_1fr] lg:py-16">
        <div className="space-y-10">
          {sezioni.map((s) => (
            <article key={s.t}>
              <h2 className="text-2xl md:text-3xl">{s.t}</h2>
              <div className="mt-3 space-y-3 text-muted-foreground">
                {s.p.map((par, i) => (
                  <p key={i}>{par}</p>
                ))}
              </div>
            </article>
          ))}

          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg" className="rounded-full">
              <Link to="/cassette">Scopri le cassette</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="rounded-full bg-card">
              <Link to="/faq">Leggi le FAQ</Link>
            </Button>
          </div>
        </div>

        <aside className="h-fit lg:sticky lg:top-24">
          <h2 className="text-xl">Consegniamo a casa tua?</h2>
          <div className="mt-4">
            <CapChecker />
          </div>
        </aside>
      </section>
    </>
  );
}
