import { createFileRoute } from "@tanstack/react-router";
import { CalendarDays, Sprout } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { CassettaCardCompact } from "@/components/CassettaCardCompact";
import { StickyMobileCta } from "@/components/StickyMobileCta";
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
      { title: "Cassette di frutta e verdura di stagione | KM Zero" },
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
      <PageHeader title="In quanti siete?" />

      <section className="container-km py-10 md:py-14">
        <p className="flex items-start gap-3 rounded-2xl border border-mkt-green/30 bg-secondary/40 p-4 text-sm text-muted-foreground">
          <Sprout className="mt-0.5 size-5 shrink-0 text-mkt-green" aria-hidden="true" />
          <span>
            L'OMS consiglia almeno <strong className="text-foreground">400&nbsp;g</strong> di frutta e verdura al giorno
            per un adulto — <strong className="text-foreground">250&nbsp;g</strong> sotto i 6 anni,{" "}
            <strong className="text-foreground">350&nbsp;g</strong> fino ai 9. Conta chi siete a tavola e scegli la
            cassetta che vi copre la settimana.
          </span>
        </p>

        <div id="formati" className="mt-8 grid scroll-mt-24 gap-6 md:grid-cols-3">
          {cassette.map((c) => (
            <CassettaCardCompact key={c.slug} cassetta={c} />
          ))}
        </div>

        <p className="mt-8 flex items-center gap-2 text-sm text-muted-foreground">
          <CalendarDays className="size-4 text-terracotta" aria-hidden="true" />
          Prossima consegna disponibile: <strong className="text-foreground">{formatData(prima)}</strong> — ordina
          entro {CONFIG_ORDINE.labelScadenza}.
        </p>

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

      <StickyMobileCta to="#formati" label="Scegli il formato" />
    </>
  );
}
