import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { CalendarClock, Check } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { CassettaCard } from "@/components/CassettaCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import {
  cassette,
  formatEuro,
  NOTA_VARIAZIONI,
  PROMESSE_ABBONAMENTO,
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

const filtri = [
  { id: "tutte", label: "Tutte" },
  { id: "1-2", label: "1-2 persone", min: 1, max: 2 },
  { id: "2-3", label: "2-3 persone", min: 2, max: 3 },
  { id: "3-5", label: "3-5 persone", min: 3, max: 5 },
] as const;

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
];

function CassettePage() {
  const [filtro, setFiltro] = useState<string>("tutte");
  const attivo = filtri.find((f) => f.id === filtro);
  const visibili =
    !attivo || attivo.id === "tutte"
      ? cassette
      : cassette.filter((c) => c.personeMax >= attivo.min! && c.personeMin <= attivo.max!);

  return (
    <>
      <PageHeader
        eyebrow="Catalogo"
        title="Scegli la tua cassetta"
        subtitle="Tre formati, la stessa selezione stagionale. Scegli in base a quante persone siete: pensiamo noi a comporre la cassetta con il raccolto della settimana e a consegnarla a casa tua."
      />

      <section className="container-km py-10 md:py-14">
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-2 text-sm font-medium">Filtra per persone:</span>
          {filtri.map((f) => (
            <Button
              key={f.id}
              variant={filtro === f.id ? "default" : "outline"}
              size="sm"
              className="rounded-full"
              onClick={() => setFiltro(f.id)}
              aria-pressed={filtro === f.id}
            >
              {f.label}
            </Button>
          ))}
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibili.map((c) => (
            <CassettaCard key={c.slug} cassetta={c} />
          ))}
        </div>

        <p className="mt-6 text-sm text-muted-foreground">{NOTA_VARIAZIONI}</p>
      </section>

      {/* CONFRONTO */}
      <section className="container-km pb-12">
        <h2 className="text-2xl md:text-3xl">Confronta i formati</h2>
        <div className="mt-6 overflow-x-auto rounded-3xl border border-border bg-card">
          <table className="w-full min-w-[36rem] text-left text-sm">
            <caption className="sr-only">Confronto tra Cassetta Piccola, Classica e Famiglia</caption>
            <thead className="bg-secondary/60">
              <tr>
                <th scope="col" className="px-5 py-4 font-semibold">Formato</th>
                <th scope="col" className="px-5 py-4 font-semibold">Persone</th>
                <th scope="col" className="px-5 py-4 font-semibold">Peso indicativo</th>
                <th scope="col" className="px-5 py-4 font-semibold">Varietà indicative</th>
                <th scope="col" className="px-5 py-4 font-semibold">Prezzo</th>
              </tr>
            </thead>
            <tbody>
              {cassette.map((c) => (
                <tr key={c.slug} className="border-t border-border">
                  <th scope="row" className="px-5 py-4 font-medium">
                    {c.nome}
                    {c.evidenza && (
                      <Badge className="ml-2 rounded-full bg-terracotta text-terracotta-foreground hover:bg-terracotta">
                        {c.evidenza}
                      </Badge>
                    )}
                  </th>
                  <td className="px-5 py-4">{c.persone}</td>
                  <td className="px-5 py-4">{c.peso}</td>
                  <td className="px-5 py-4">{c.contenuto.length} tipi</td>
                  <td className="px-5 py-4 font-semibold text-primary">{formatEuro(c.prezzo)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">Prezzi dimostrativi, facilmente modificabili.</p>
      </section>

      {/* MODALITÀ ORDINE */}
      <section className="container-km pb-12">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border-2 border-primary bg-card p-7">
            <div className="flex items-center gap-2">
              <CalendarClock className="size-5 text-terracotta" aria-hidden="true" />
              <h2 className="text-xl">Consegna ricorrente</h2>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              La scelta consigliata: ricevi la cassetta ogni settimana (o ogni 15 giorni) con prodotti raccolti nelle
              24 ore precedenti, senza dover riordinare.
            </p>
            <ul className="mt-5 space-y-2 text-sm">
              {PROMESSE_ABBONAMENTO.map((v) => (
                <li key={v} className="flex items-center gap-2">
                  <Check className="size-4 text-primary" aria-hidden="true" /> {v}
                </li>
              ))}
            </ul>
            <Badge className="mt-6 rounded-full">
              Fino a −{Math.round(SCONTO_SETTIMANALE * 100)}% su ogni consegna
            </Badge>
          </div>

          <div className="rounded-3xl border border-border bg-card/60 p-7">
            <h2 className="text-xl">Ordine singolo</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Preferisci provare prima? Ordini una volta sola, senza rinnovi automatici.
            </p>
            <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
              {["Nessun impegno", "Scegli giorno e fascia oraria", "Paghi solo l'ordine effettuato"].map((v) => (
                <li key={v} className="flex items-center gap-2">
                  <Check className="size-4" aria-hidden="true" /> {v}
                </li>
              ))}
            </ul>
            <Button asChild variant="secondary" className="mt-6 rounded-full">
              <Link to="/cassette/$slug" params={{ slug: "classica" }}>
                Prova una cassetta
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* FAQ SPECIFICHE */}
      <section className="container-km pb-16">
        <h2 className="text-2xl md:text-3xl">Domande sulle variazioni stagionali</h2>
        <Accordion type="single" collapsible className="mt-6 rounded-3xl border border-border bg-card px-5">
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
