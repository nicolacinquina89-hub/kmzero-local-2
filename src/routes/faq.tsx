import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { faq } from "@/data/km-zero";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "Domande frequenti sulla consegna di prodotti locali | KM Zero" },
      {
        name: "description",
        content:
          "Zone di consegna, giorni disponibili, composizione delle cassette, prodotti non graditi, costi e modalità di contatto.",
      },
      { property: "og:title", content: "Domande frequenti | KM Zero" },
      { property: "og:description", content: "Tutte le risposte su cassette, consegna e provenienza dei prodotti." },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faq.map((f) => ({
            "@type": "Question",
            name: f.d,
            acceptedAnswer: { "@type": "Answer", text: f.r },
          })),
        }),
      },
    ],
  }),
  component: FaqPage,
});

function FaqPage() {
  return (
    <>
      <PageHeader
        eyebrow="Assistenza"
        title="Domande frequenti"
        subtitle="Le risposte alle domande che riceviamo più spesso su cassette, consegna e provenienza dei prodotti."
      />

      <section className="container-km py-10 md:py-14">
        <Accordion type="single" collapsible className="rounded-3xl border border-border bg-card px-5">
          {faq.map((f, i) => (
            <AccordionItem key={f.d} value={`faq-${i}`}>
              <AccordionTrigger className="text-left text-base md:text-lg">
                <h2 className="text-base font-medium md:text-lg">{f.d}</h2>
              </AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground md:text-base">{f.r}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="mt-10 rounded-3xl bg-secondary/60 p-7">
          <h2 className="text-xl">Non hai trovato quello che cercavi?</h2>
          <p className="mt-2 text-sm text-muted-foreground">Scrivici: rispondiamo di norma entro un giorno lavorativo.</p>
          <Button asChild className="mt-5 rounded-full">
            <Link to="/contatti">Vai ai contatti</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
