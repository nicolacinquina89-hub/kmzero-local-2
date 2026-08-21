import { createFileRoute, Link } from "@tanstack/react-router";
import { Sprout, MapPin, Truck, CalendarX2, PackageCheck, SkipForward, Settings2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CassettaCardCompact } from "@/components/CassettaCardCompact";
import { NewsletterForm } from "@/components/NewsletterForm";
import {
  cassette,
  COMUNI_SERVITI,
  CONFIG_ORDINE,
  formatData,
  GIORNI_CONSEGNA,
  getProduttore,
  images,
  prodottiSettimana,
  produttori,
  prossimaConsegna,
  recensioni,
} from "@/data/km-zero";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "KM Zero — La spesa settimanale fresca di raccolto a Vasto e San Salvo" },
      {
        name: "description",
        content:
          "Frutta e verdura di stagione dai produttori locali, raccolta entro 24 ore e consegnata a casa a Vasto e San Salvo. Scegli una volta, salti o modifichi quando vuoi.",
      },
      { property: "og:title", content: "KM Zero — La tua spesa settimanale, fresca di raccolto." },
      {
        property: "og:description",
        content: "Cassette di frutta e verdura locale consegnate a casa a Vasto e San Salvo.",
      },
    ],
  }),
  component: Home,
});

const prove = [
  { icon: Sprout, testo: "Raccolto entro 24 ore" },
  { icon: MapPin, testo: "Produttori e distanze visibili" },
  { icon: Truck, testo: `Consegna a ${COMUNI_SERVITI.join(" e ")}` },
  { icon: CalendarX2, testo: "Salta quando vuoi" },
];

const passaggi = [
  { titolo: "Scegli la cassetta", testo: "Piccola, Classica o Famiglia: trovi subito quella adatta a te." },
  { titolo: "Raccogliamo e componiamo", testo: "I produttori preparano ciò che è disponibile e di qualità." },
  { titolo: "Ricevi a casa", testo: "La consegna arriva nel giorno e nella fascia scelti." },
];

const gestione = [
  { icon: PackageCheck, titolo: "Ricevi", testo: "La cassetta arriva nel giorno che hai scelto." },
  { icon: SkipForward, titolo: "Salta", testo: "Sei via? Salti la consegna in un tocco." },
  { icon: Settings2, titolo: "Modifica", testo: "Cambi giorno, formato o frequenza quando vuoi." },
];

function Home() {
  const prima = prossimaConsegna();
  const prodottiVisibili = prodottiSettimana.slice(0, 6);
  const produttoreInEvidenza = produttori[0]!;

  return (
    <>
      {/* HERO */}
      <section className="bg-secondary/50">
        <div className="container-km grid items-center gap-10 py-10 lg:grid-cols-[1.05fr_1fr] lg:py-16">
          <div className="min-w-0">
            <p className="text-sm font-semibold tracking-wide text-terracotta uppercase">Il buono di qui, a casa tua.</p>
            <h1 className="mt-4 text-4xl leading-[1.06] md:text-6xl">La tua spesa settimanale, fresca di raccolto.</h1>
            <p className="mt-5 max-w-xl text-lg text-muted-foreground">
              Frutta e verdura di stagione dai produttori locali, raccolta entro 24 ore e consegnata a casa a{" "}
              {COMUNI_SERVITI.join(" e ")}.
            </p>
            <p className="mt-3 text-sm font-medium">Scegli una volta. Salta o modifica quando vuoi.</p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="h-13 rounded-full px-7 text-base">
                <Link to="/cassette">Trova la cassetta giusta</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="h-13 rounded-full bg-background px-7 text-base text-primary hover:text-primary">
                <a href="#raccolta">Guarda cosa raccogliamo questa settimana</a>
              </Button>
            </div>

            <p className="mt-5 text-sm text-muted-foreground">
              Da 16 € · Produttori locali · Consegna{" "}
              {GIORNI_CONSEGNA.map((g) => g.label.toLowerCase()).join(", ")}
            </p>
          </div>

          <img
            src={images.heroRaccolta}
            alt="Un produttore locale tiene una cassetta di verdura appena raccolta nel campo"
            width={1408}
            height={1056}
            className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-[var(--shadow-card)]"
          />
        </div>
      </section>

      {/* BARRA DELLE PROVE */}
      <section aria-label="Perché KM Zero" className="border-y border-border bg-primary text-primary-foreground">
        <ul className="container-km grid gap-x-6 gap-y-3 py-5 sm:grid-cols-2 lg:grid-cols-4">
          {prove.map((p) => (
            <li key={p.testo} className="flex min-w-0 items-center gap-2.5 text-sm">
              <p.icon className="size-4 shrink-0 text-terracotta-foreground/90" aria-hidden="true" />
              <span className="truncate">{p.testo}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* SELETTORE CASSETTA */}
      <section className="container-km py-14 md:py-20">
        <div className="max-w-2xl">
          <h2 className="text-3xl md:text-4xl">In quanti siete?</h2>
          <p className="mt-2 text-muted-foreground">Tre cassette, zero indecisione.</p>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {cassette.map((c) => (
            <CassettaCardCompact key={c.slug} cassetta={c} />
          ))}
        </div>
        <p className="mt-5 text-sm text-muted-foreground">
          Prezzo con consegna settimanale. Puoi modificare la frequenza quando vuoi.
        </p>
      </section>

      {/* RACCOLTA DELLA SETTIMANA */}
      <section id="raccolta" className="scroll-mt-24 bg-[#28302A] text-background">
        <div className="container-km grid items-center gap-10 py-14 lg:grid-cols-2 md:py-20">
          <img
            src={images.raccoltaSettimana}
            alt="Cassetta aperta con pomodori, zucchine, peperoni, melanzana, insalata e pesche appena raccolti"
            loading="lazy"
            width={1600}
            height={1104}
            className="aspect-[4/3] w-full rounded-[2rem] object-cover"
          />
          <div className="min-w-0">
            <h2 className="text-3xl md:text-4xl">Questa settimana arriva questo.</h2>
            <p className="mt-3 text-background/75">
              La composizione segue il raccolto: cambia con le stagioni, non con un catalogo industriale.
            </p>
            <ul className="mt-7 flex flex-wrap gap-2">
              {prodottiVisibili.map((p) => (
                <li
                  key={p.id}
                  className="rounded-full border border-background/25 px-3.5 py-1.5 text-sm transition-colors hover:border-terracotta"
                >
                  <span className="font-medium">{p.nome}</span>
                  <span className="text-background/60"> · {p.comune} · {p.distanzaKm} km</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-background/75">
              Prossima consegna disponibile: <span className="font-semibold text-background">{formatData(prima)}</span>
            </p>
            <Button asChild size="lg" className="mt-6 h-13 rounded-full bg-terracotta px-7 text-base text-terracotta-foreground hover:bg-terracotta/90">
              <Link to="/cassette">Prenota questa raccolta</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* STORIA DEL PRODUTTORE */}
      <section className="container-km py-14 md:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.1fr]">
          <img
            src={produttoreInEvidenza.immagine}
            alt={`${produttoreInEvidenza.produttore} dell'azienda ${produttoreInEvidenza.azienda}, a ${produttoreInEvidenza.comune}`}
            loading="lazy"
            width={1200}
            height={900}
            className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-[var(--shadow-card)]"
          />
          <div className="min-w-0">
            <p className="text-sm font-semibold tracking-wide text-terracotta uppercase">Chi coltiva</p>
            <h2 className="mt-3 text-3xl md:text-4xl">
              Le zucchine di questa settimana arrivano dall'{produttoreInEvidenza.azienda}, a{" "}
              {produttoreInEvidenza.distanzaKm} km.
            </h2>
            <p className="mt-4 text-muted-foreground">{produttoreInEvidenza.storiaBreve}</p>
            <p className="mt-3 text-muted-foreground">
              {produttoreInEvidenza.produttore} raccoglie a mano nei giorni che precedono la consegna, in base agli
              ordini della settimana: quello che arriva a casa tua è quello che c'è nel campo in questo momento.
            </p>
            <Button asChild variant="outline" size="lg" className="mt-7 h-12 rounded-full bg-card text-primary hover:text-primary">
              <Link to="/produttori/$slug" params={{ slug: produttoreInEvidenza.slug }}>
                Conosci chi le coltiva
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* COME FUNZIONA */}
      <section className="border-y border-border bg-secondary/50 py-14 md:py-20">
        <div className="container-km">
          <h2 className="text-3xl md:text-4xl">Come funziona</h2>
          <ol className="mt-8 grid gap-8 md:grid-cols-3">
            {passaggi.map((p, i) => (
              <li key={p.titolo} className="border-t-2 border-primary/25 pt-5">
                <span className="text-sm font-semibold text-terracotta">0{i + 1}</span>
                <h3 className="mt-2 text-xl">{p.titolo}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.testo}</p>
              </li>
            ))}
          </ol>
          <Button asChild variant="outline" className="mt-8 h-12 rounded-full bg-card text-primary hover:text-primary">
            <Link to="/come-funziona">Scopri come funziona</Link>
          </Button>
        </div>
      </section>

      {/* CONSEGNA RICORRENTE */}
      <section className="container-km py-14 md:py-20">
        <div className="max-w-2xl">
          <h2 className="text-3xl md:text-4xl">Ogni settimana, solo quando vuoi.</h2>
          <p className="mt-3 text-muted-foreground">
            Ricevi automaticamente la tua cassetta e gestisci tutto dall'area personale. Puoi saltare una consegna,
            cambiare giorno o interrompere in qualsiasi momento.
          </p>
        </div>
        <ul className="mt-8 grid gap-6 sm:grid-cols-3">
          {gestione.map((g) => (
            <li key={g.titolo} className="border-l-2 border-terracotta/60 pl-5">
              <g.icon className="size-6 text-terracotta" aria-hidden="true" />
              <h3 className="mt-3 text-lg">{g.titolo}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{g.testo}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* SOSTENIBILITÀ */}
      <section className="border-y border-border bg-secondary/50 py-14 md:py-20">
        <div className="container-km grid items-center gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl md:text-4xl">Più locale, meno passaggi.</h2>
            <p className="mt-4 text-muted-foreground">
              I prodotti vengono raccolti nella zona, riuniti in un'unica consegna e portati direttamente a casa, senza
              lunghi passaggi di distribuzione.
            </p>
          </div>
          <img
            src={images.campi}
            alt="Filari di melanzane e pomodori in un campo coltivato dell'alto vastese"
            loading="lazy"
            width={1600}
            height={900}
            className="aspect-[16/10] w-full rounded-[2rem] object-cover shadow-[var(--shadow-card)]"
          />
        </div>
      </section>

      {/* PROVA SOCIALE — solo con recensioni reali */}
      {recensioni.length > 0 && (
        <section className="container-km py-14 md:py-20">
          <h2 className="text-3xl md:text-4xl">Cosa dicono i clienti</h2>
          <ul className="mt-8 grid gap-6 md:grid-cols-3">
            {recensioni.map((r) => (
              <li key={`${r.nome}-${r.testo}`} className="border-t-2 border-primary/25 pt-5">
                <p className="text-base">“{r.testo}”</p>
                <p className="mt-3 text-sm text-muted-foreground">
                  {r.nome} · {r.comune}
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* CTA FINALE */}
      <section className="relative isolate overflow-hidden">
        <img
          src={images.tavolaTerritorio}
          alt="Tavola apparecchiata all'aperto con piatti di verdure di stagione condivisi in famiglia"
          loading="lazy"
          width={1600}
          height={1008}
          className="absolute inset-0 -z-10 size-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-[#28302A]/70" aria-hidden="true" />
        <div className="container-km py-20 text-background md:py-28">
          <div className="max-w-xl">
            <h2 className="text-3xl md:text-5xl">Porta il territorio a tavola.</h2>
            <p className="mt-4 text-background/85">
              Scegli la cassetta giusta per te e prenota la prossima raccolta.
            </p>
            <Button asChild size="lg" className="mt-7 h-13 rounded-full px-7 text-base">
              <Link to="/cassette">Scegli la tua cassetta</Link>
            </Button>
            <p className="mt-4 text-sm text-background/80">
              Ordina entro {CONFIG_ORDINE.labelScadenza} per ricevere nella prossima giornata disponibile
              ({formatData(prima)}).
            </p>
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="container-km py-14 md:py-20">
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl md:text-4xl">Ogni lunedì, scopri cosa raccogliamo.</h2>
            <p className="mt-3 max-w-lg text-muted-foreground">
              Ricevi in anteprima il contenuto della prossima cassetta e le date disponibili per la consegna.
            </p>
          </div>
          <div className="lg:justify-self-end">
            <NewsletterForm />
          </div>
        </div>
      </section>
    </>
  );
}
