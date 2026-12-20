import { useEffect } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ShoppingBasket,
  CalendarDays,
  Sprout,
  Truck,
  Leaf,
  Sun,
  Carrot,
  Citrus,
  Handshake,
  BadgeCheck,
  Repeat,
  Ban,
  ArrowRight,
} from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { CapChecker } from "@/components/CapChecker";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { CONFIG_ORDINE, GIORNI_CONSEGNA, FASCE_ORARIE, COMUNI_SERVITI, NOTA_VARIAZIONI } from "@/data/km-zero";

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

const giornoConsegna = GIORNI_CONSEGNA[0]!.label.toLowerCase();
const scadenzaCap =
  CONFIG_ORDINE.labelScadenza.charAt(0).toUpperCase() + CONFIG_ORDINE.labelScadenza.slice(1);

const passi = [
  {
    icon: ShoppingBasket,
    t: "Scegli la cassetta",
    d: "Piccola, Classica o Famiglia. Puoi escludere fino a 2 prodotti che non ti piacciono.",
  },
  {
    icon: CalendarDays,
    t: "Ordina entro domenica",
    d: `Gli ordini si chiudono ${CONFIG_ORDINE.labelScadenza}.`,
  },
  {
    icon: Sprout,
    t: "La prepariamo fresca",
    d: `Il ${giornoConsegna} componiamo la cassetta con il raccolto della settimana.`,
  },
  {
    icon: Truck,
    t: "La ricevi a casa",
    d: `Il ${giornoConsegna} dalle 17:00. In giornata ti scriviamo su WhatsApp l'orario esatto.`,
  },
];

const stagioni = [
  { icon: Leaf, n: "Primavera", d: "Più verdure a foglia.", tint: "text-mkt-green", strip: "bg-mkt-green" },
  { icon: Sun, n: "Estate", d: "Pomodori, zucchine e frutta da mangiare fresca.", tint: "text-mkt-sun-deep", strip: "bg-mkt-sun" },
  { icon: Carrot, n: "Autunno", d: "Ortaggi da radice e cavoli.", tint: "text-mkt-wood", strip: "bg-mkt-wood" },
  { icon: Citrus, n: "Inverno", d: "Cavoli, radici e agrumi.", tint: "text-mkt-green-deep", strip: "bg-mkt-green-deep" },
];

const regole = [
  {
    icon: Handshake,
    t: "Produttori visitati di persona",
    d: "Aziende agricole della zona di Vasto e San Salvo.",
  },
  {
    icon: BadgeCheck,
    t: "Solo informazioni confermate",
    d: "Nessuna certificazione dichiarata se non è documentata.",
  },
  {
    icon: Repeat,
    t: "Sostituzioni di pari valore",
    d: "Se un prodotto manca, ne ricevi uno equivalente.",
  },
  {
    icon: Ban,
    t: "Fino a 2 prodotti esclusi",
    d: "Li indichi nella pagina della cassetta.",
  },
];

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
      `Consegniamo una volta a settimana, il ${giornoConsegna}. In giornata, intorno alle 17:00, ti scriviamo su WhatsApp l'orario esatto del tuo passaggio. Gli ordini si chiudono ${CONFIG_ORDINE.labelScadenza}.`,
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
      `Al momento consegniamo a ${COMUNI_SERVITI.join(" e ")}. Stiamo valutando l'estensione ai comuni vicini in base alle richieste ricevute.`,
    ],
  },
];

function ComeFunziona() {
  // Draw the four-step market week when it scrolls into view.
  useEffect(() => {
    const el = document.getElementById("come-steps");
    if (!el) return;
    const reveal = () => el.classList.add("is-in");
    if (!("IntersectionObserver" in window)) {
      reveal();
      return;
    }
    el.classList.add("anim-ready");
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) {
      reveal();
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            reveal();
            io.disconnect();
          }
        }
      },
      { threshold: 0.3, rootMargin: "0px 0px -10% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <>
      <PageHeader
        title="Scegli la cassetta, scopri da dove arrivano i prodotti e ricevila a casa."
        subtitle="Tutto quello che succede tra il campo e la tua porta, in quattro passi."
      />

      {/* ===================== I QUATTRO PASSI ====================== */}
      <section className="container-km py-14 md:py-20">
        <h2 className="sr-only">Come funziona, in quattro passi</h2>
        <ol id="come-steps" className="mkt-itin">
          {passi.map((p, i) => (
            <li key={p.t} className="mkt-itin-stop">
              <span className="mkt-itin-disc" aria-hidden="true">
                <p.icon className="size-6" />
                <span className="mkt-itin-num">{i + 1}</span>
              </span>
              <div className="mkt-itin-body">
                <h3 className="text-xl text-mkt-ink">{p.t}</h3>
                <p className="mt-1.5 text-[0.95rem] leading-relaxed text-mkt-ink/70">{p.d}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* ===================== DI STAGIONE (almanacco) ============== */}
      <section className="border-y-2 border-mkt-wood/20 bg-secondary/30">
        <div className="container-km py-14 md:py-20">
          <div className="max-w-2xl">
            <h2 className="text-3xl text-mkt-ink md:text-4xl">
              Nella cassetta trovi quello che è di <span className="mkt-brush">stagione</span>.
            </h2>
            <p className="mt-4 text-lg text-mkt-ink/75">
              Il contenuto cambia durante l'anno perché seguiamo il raccolto. Più grande è la cassetta, più varietà
              trovi.
            </p>
          </div>

          <ul className="mt-10 grid grid-cols-1 gap-4 rounded-2xl border-2 border-mkt-wood/40 bg-mkt-wood/15 p-4 shadow-[var(--shadow-soft)] sm:grid-cols-2 sm:p-5 lg:grid-cols-4">
            {stagioni.map((s) => (
              <li
                key={s.n}
                className="relative overflow-hidden rounded-[0.7rem] border-2 border-mkt-wood-deep/45 bg-mkt-paper-light p-5 pt-6 shadow-[var(--shadow-soft)]"
              >
                <span className={`absolute inset-x-0 top-0 h-1.5 ${s.strip}`} aria-hidden="true" />
                <div className="flex items-center gap-2.5">
                  <s.icon className={`size-6 shrink-0 ${s.tint}`} aria-hidden="true" />
                  <h3 className="text-lg text-mkt-ink">{s.n}</h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-mkt-ink/70">{s.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ===================== LE REGOLE ============================ */}
      <section className="container-km py-14 md:py-20">
        <div className="max-w-2xl">
          <h2 className="text-3xl text-mkt-ink md:text-4xl">
            Le nostre <span className="mkt-brush">regole</span>, in breve.
          </h2>
        </div>
        <ul className="mt-10 grid gap-x-10 gap-y-7 rounded-2xl border-2 border-mkt-wood/40 bg-mkt-paper-light p-6 shadow-[var(--shadow-soft)] sm:grid-cols-2 sm:gap-y-8 sm:p-8">
          {regole.map((r) => (
            <li key={r.t} className="flex items-start gap-4">
              <span className="mkt-plate flex size-11 shrink-0 items-center justify-center text-mkt-green-deep">
                <r.icon className="size-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-lg text-mkt-ink">{r.t}</h3>
                <p className="mt-1 text-sm leading-relaxed text-mkt-ink/70">{r.d}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* ===================== DETTAGLI + CONSEGNA ================== */}
      <section className="border-t-2 border-mkt-wood/20 bg-mkt-paper-light">
        <div className="container-km grid gap-10 py-14 md:py-20 lg:grid-cols-[1.8fr_1fr] lg:gap-14">
          <div className="min-w-0">
            <h2 className="text-3xl text-mkt-ink md:text-4xl">
              Vuoi tutti i <span className="mkt-brush">dettagli</span>?
            </h2>
            <p className="mt-4 text-lg text-mkt-ink/75">Apri solo la domanda che ti interessa.</p>

            <Accordion type="single" collapsible className="mt-8">
              {sezioni.map((s, i) => (
                <AccordionItem key={s.t} value={`s${i}`} className="border-mkt-wood/25">
                  <AccordionTrigger className="py-5 text-left text-base text-mkt-ink hover:no-underline">
                    {s.t}
                  </AccordionTrigger>
                  <AccordionContent className="space-y-3 pb-5 text-[0.95rem] leading-relaxed text-mkt-ink/70">
                    {s.p.map((par, j) => (
                      <p key={j}>{par}</p>
                    ))}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link to="/cassette" className="mkt-btn mkt-btn-sun w-full justify-center sm:w-auto">
                Scopri le cassette
                <ArrowRight className="size-5" aria-hidden="true" />
              </Link>
              <Link to="/faq" className="mkt-btn mkt-btn-outline w-full justify-center sm:w-auto">
                Leggi le FAQ
              </Link>
            </div>
          </div>

          <aside className="h-fit lg:sticky lg:top-28">
            <h2 className="text-xl text-mkt-ink">Consegniamo a casa tua?</h2>
            <div className="mt-4">
              <CapChecker />
            </div>

            <dl className="mt-5 divide-y divide-mkt-wood/20 rounded-2xl border-2 border-mkt-wood/40 bg-mkt-paper-light px-5 text-sm shadow-[var(--shadow-soft)]">
              <div className="flex items-start justify-between gap-4 py-3.5">
                <dt className="text-mkt-ink/60">Consegna</dt>
                <dd className="text-right font-medium text-mkt-ink">
                  {GIORNI_CONSEGNA[0]!.label} {FASCE_ORARIE[0]!.label}
                </dd>
              </div>
              <div className="flex items-start justify-between gap-4 py-3.5">
                <dt className="text-mkt-ink/60">Ordini entro</dt>
                <dd className="text-right font-medium text-mkt-ink">{scadenzaCap}</dd>
              </div>
              <div className="flex items-start justify-between gap-4 py-3.5">
                <dt className="text-mkt-ink/60">Zone servite</dt>
                <dd className="text-right font-medium text-mkt-ink">{COMUNI_SERVITI.join(" e ")}</dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>
    </>
  );
}
