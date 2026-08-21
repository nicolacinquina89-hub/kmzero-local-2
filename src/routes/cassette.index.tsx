import { createFileRoute } from "@tanstack/react-router";
import { CalendarDays, Info } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { CassettaCardCompact } from "@/components/CassettaCardCompact";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import {
  cassette,
  CONFIG_ORDINE,
  formatData,
  formatEuro,
  NOTA_VARIAZIONI,
  prossimaConsegna,
  SCONTO_QUINDICINALE,
  SCONTO_SETTIMANALE,
} from "@/data/km-zero";

export const Route = createFileRoute("/cassette/")({
  head: () => ({
    meta: [
      { title: "Cassette frutta e verdura a Vasto e San Salvo | KM Zero" },
      {
        name: "description",
        content:
          "Scegli la cassetta di frutta e verdura di stagione più adatta a te: Piccola, Classica o Famiglia. Consegna a domicilio a Vasto e San Salvo.",
      },
      { property: "og:title", content: "Scegli la tua cassetta | KM Zero" },
      {
        property: "og:description",
        content: "Tre formati di cassette di frutta e verdura locale, con consegna a Vasto e San Salvo.",
      },
    ],
  }),
  component: CassettePage,
});

const faqCassette = [
  {
    d: "Perché il contenuto cambia ogni settimana?",
    r: "Perché componiamo la cassetta con quello che i produttori raccolgono in quel momento. È la conseguenza diretta della stagionalità.",
  },
  {
    d: "Posso escludere dei prodotti?",
    r: "Sì, fino a due prodotti per cassetta. La sostituzione avviene solo se disponibile un'alternativa equivalente.",
  },
  {
    d: "Il peso indicato è garantito?",
    r: "Il peso è indicativo e può variare leggermente in base ai formati raccolti. Il valore complessivo resta equivalente.",
  },
  {
    d: "Posso saltare una consegna?",
    r: "Sì. Dall'area personale puoi saltare una consegna, cambiare formato e interrompere quando vuoi.",
  },
];

function CassettePage() {
  const prima = prossimaConsegna();

  return (
    <>
      <PageHeader
        eyebrow="Scegli"
        title="In quanti siete?"
        subtitle="Tre formati, la stessa selezione stagionale. Pensiamo noi a comporre la cassetta con il raccolto della settimana e a consegnarla a casa tua."
      />

      <section className="container-km py-10 md:py-14">
        <p className="flex items-center gap-2 text-sm text-muted-foreground">
          <CalendarDays className="size-4 text-terracotta" aria-hidden="true" />
          Prossima consegna disponibile: <strong className="text-foreground">{formatData(prima)}</strong> — ordina
          entro {CONFIG_ORDINE.labelScadenza}.
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {cassette.map((c) => (
            <CassettaCardCompact key={c.slug} cassetta={c} />
          ))}
        </div>

        <p className="mt-6 text-sm text-muted-foreground">{NOTA_VARIAZIONI}</p>
      </section>

      {/* CONFRONTO */}
      <section className="container-km pb-12">
        <h2 className="text-2xl md:text-3xl">Confronta i formati</h2>
        <div className="mt-6 overflow-x-auto rounded-2xl border border-border bg-card">
          <table className="w-full min-w-[34rem] text-left text-sm">
            <caption className="sr-only">Confronto tra Cassetta Piccola, Classica e Famiglia</caption>
            <thead className="bg-secondary/60">
              <tr>
                <th scope="col" className="px-5 py-4 font-semibold">Formato</th>
                <th scope="col" className="px-5 py-4 font-semibold">Persone</th>
                <th scope="col" className="px-5 py-4 font-semibold">Quantità indicativa</th>
                <th scope="col" className="px-5 py-4 font-semibold">Prima consegna</th>
                <th scope="col" className="px-5 py-4 font-semibold">Dalla seconda</th>
              </tr>
            </thead>
            <tbody>
              {cassette.map((c) => (
                <tr key={c.slug} className="border-t border-border">
                  <th scope="row" className="px-5 py-4 font-medium">{c.nome}</th>
                  <td className="px-5 py-4">{c.persone}</td>
                  <td className="px-5 py-4">{c.peso}</td>
                  <td className="px-5 py-4 font-semibold text-primary">{formatEuro(c.prezzo)}</td>
                  <td className="px-5 py-4">{formatEuro(c.prezzo * (1 - SCONTO_SETTIMANALE))}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          Con la consegna settimanale risparmi il {Math.round(SCONTO_SETTIMANALE * 100)}% dalla seconda consegna, con
          quella ogni 2 settimane il {Math.round(SCONTO_QUINDICINALE * 100)}%.
        </p>

        <div className="mt-6 flex gap-3 rounded-2xl border border-border bg-card p-5 text-sm">
          <Info className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
          <p className="text-muted-foreground">
            L'Organizzazione Mondiale della Sanità consiglia ogni settimana circa 2,8 kg di frutta e verdura per adulto,
            2,45 kg per i bambini dai 6 ai 9 anni e 1,75 kg per i bambini dai 2 ai 5 anni.
          </p>
        </div>
      </section>

      {/* FAQ SPECIFICHE */}
      <section className="container-km pb-16">
        <h2 className="text-2xl md:text-3xl">Domande frequenti</h2>
        <Accordion type="single" collapsible className="mt-6 rounded-2xl border border-border bg-card px-5">
          {faqCassette.map((f, i) => (
            <AccordionItem key={f.d} value={`f${i}`}>
              <AccordionTrigger className="text-left text-base">{f.d}</AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground">{f.r}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
    </>
  );
}
