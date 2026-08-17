import { createFileRoute, Link } from "@tanstack/react-router";
import {
  MapPin,
  CalendarCheck,
  Clock,
  Route as RouteIcon,
  ShoppingBasket,
  ListChecks,
  Truck,
  Leaf,
  Sprout,
  PackageCheck,
  Users,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CassettaCard } from "@/components/CassettaCard";
import { CapChecker } from "@/components/CapChecker";
import { NewsletterForm } from "@/components/NewsletterForm";
import {
  cassette,
  categorieFuture,
  images,
  prodottiSettimana,
  PROMESSE_ABBONAMENTO,
  SCONTO_SETTIMANALE,
  SCONTO_QUINDICINALE,
} from "@/data/km-zero";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "KM Zero — Cassette di frutta e verdura a domicilio a Vasto e San Salvo" },
      {
        name: "description",
        content:
          "Cassette di frutta e verdura di stagione dai produttori locali dell'Abruzzo, con provenienza trasparente e consegna a casa a Vasto e San Salvo.",
      },
      { property: "og:title", content: "KM Zero — Il buono di qui, a casa tua." },
      {
        property: "og:description",
        content:
          "La spesa locale a domicilio: cassette di frutta e verdura di stagione consegnate a Vasto e San Salvo.",
      },
    ],
  }),
  component: Home,
});

const vantaggi = [
  { icon: CalendarCheck, titolo: "Consegna ricorrente", testo: "Settimanale o ogni 2 settimane, senza riordinare." },
  { icon: Clock, titolo: "Raccolta 24h prima", testo: "Frutta e verdura raccolte il giorno prima della consegna." },
  { icon: RouteIcon, titolo: "Zero passaggi", testo: "Dal campo a casa tua: niente magazzini né grossisti." },
  { icon: Eye, titolo: "Origine visibile", testo: "Per ogni prodotto: produttore, comune e distanza." },
];

const passaggi = [
  { icon: ShoppingBasket, titolo: "Scegli la cassetta", testo: "Piccola, Classica o Famiglia. Scegli anche la cadenza." },
  { icon: ListChecks, titolo: "Noi la componiamo", testo: "Con il raccolto delle 24 ore precedenti alla consegna." },
  { icon: Truck, titolo: "Ricevi a casa", testo: "Sempre lo stesso giorno. Salti o annulli quando vuoi." },
];

function Home() {
  return (
    <>
      {/* HERO */}
      <section className="border-b border-border bg-secondary/40">
        <div className="container-km grid items-center gap-10 py-12 md:py-20 lg:grid-cols-2 lg:gap-16">
          <div>
            <Badge className="mb-5 rounded-full bg-terracotta px-3 py-1 text-terracotta-foreground hover:bg-terracotta">
              Consegna settimanale · raccolta 24h prima
            </Badge>
            <h1 className="text-4xl leading-[1.08] md:text-6xl">
              Verdura fresca a casa tua, ogni settimana.
            </h1>
            <p className="mt-5 max-w-xl text-lg text-muted-foreground">
              Attivi la cassetta una sola volta e ricevi frutta e verdura appena raccolta dai produttori di Vasto e San
              Salvo. Salti o annulli quando vuoi.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="h-13 rounded-full px-7 text-base">
                <Link to="/cassette">Scegli la tua cassetta</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="h-13 rounded-full bg-background px-7 text-base">
                <Link to="/come-funziona">Come funziona</Link>
              </Button>
            </div>

            <div className="mt-8 rounded-3xl border border-border bg-card p-5 shadow-[var(--shadow-soft)]">
              <p className="mb-3 flex items-center gap-2 text-sm font-medium">
                <MapPin className="size-4 text-primary" aria-hidden="true" />
                Consegniamo a casa tua? Inserisci il tuo comune
              </p>
              <CapChecker compact />
            </div>
          </div>

          <div className="relative">
            <img
              src={images.heroCassetta}
              alt="Una cassetta di legno piena di frutta e verdura fresca consegnata sull'uscio di casa"
              width={1600}
              height={1200}
              className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-[var(--shadow-lift)]"
            />
          </div>
        </div>
      </section>

      {/* FIDUCIA */}
      <section className="container-km py-12 md:py-16">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {vantaggi.map((v) => (
            <li key={v.titolo} className="rounded-3xl border border-border bg-card p-6 shadow-[var(--shadow-soft)]">
              <span className="flex size-11 items-center justify-center rounded-2xl bg-secondary text-primary">
                <v.icon className="size-5" aria-hidden="true" />
              </span>
              <h2 className="mt-4 text-base font-semibold">{v.titolo}</h2>
              <p className="mt-1.5 text-sm text-muted-foreground">{v.testo}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* CASSETTE IN EVIDENZA */}
      <section className="border-y border-border bg-primary py-14 text-primary-foreground md:py-20">
        <div className="container-km">
          <div className="max-w-2xl">
            <Badge className="mb-5 rounded-full bg-terracotta px-3 py-1 text-terracotta-foreground hover:bg-terracotta">
              {Math.round(SCONTO_SETTIMANALE * 100)}% di sconto settimanale ·{" "}
              {Math.round(SCONTO_QUINDICINALE * 100)}% ogni 2 settimane
            </Badge>
            <h2 className="text-3xl md:text-4xl">Scegli la cassetta, pensiamo noi al resto.</h2>
            <p className="mt-3 text-primary-foreground/80">
              Ogni consegna contiene frutta e verdura raccolte nelle 24 ore precedenti. Più attivi una consegna
              ricorrente, più risparmi.
            </p>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {cassette.map((c) => (
              <CassettaCard key={c.slug} cassetta={c} />
            ))}
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" variant="secondary" className="h-13 rounded-full px-7 text-base">
              <Link to="/cassette">
                Vedi tutte le cassette
                <ArrowRight className="ml-2 size-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* COME FUNZIONA */}
      <section className="container-km py-14 md:py-20">
        <h2 className="max-w-2xl text-3xl md:text-4xl">La spesa locale in tre passaggi.</h2>
        <ol className="mt-10 grid gap-6 md:grid-cols-3">
          {passaggi.map((p, i) => (
            <li key={p.titolo} className="rounded-3xl border border-border bg-card p-7 shadow-[var(--shadow-soft)]">
              <div className="flex items-center gap-3">
                <span className="flex size-9 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                  {i + 1}
                </span>
                <p.icon className="size-5 text-terracotta" aria-hidden="true" />
              </div>
              <h3 className="mt-5 text-xl">{p.titolo}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{p.testo}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* IMPATTO ZERO */}
      <section className="border-y border-border bg-secondary/40 py-14 md:py-20">
        <div className="container-km grid items-center gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl md:text-4xl">Perché siamo a impatto (quasi) zero.</h2>
            <p className="mt-4 text-muted-foreground">
              I prodotti passano dal campo direttamente a casa tua. Niente magazzini, niente grossisti, niente centri di
              smistamento: un solo viaggio di pochi chilometri.
            </p>
            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {[
                { icon: Sprout, testo: "Raccolta 24 ore prima" },
                { icon: RouteIcon, testo: "Nessun passaggio intermedio" },
                { icon: Truck, testo: "Un giro di consegne unico" },
                { icon: Leaf, testo: "Meno sprechi, meno chilometri" },
              ].map((b) => (
                <li
                  key={b.testo}
                  className="flex items-center gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-soft)]"
                >
                  <b.icon className="size-5 shrink-0 text-terracotta" aria-hidden="true" />
                  <span className="text-sm font-medium">{b.testo}</span>
                </li>
              ))}
            </ul>
          </div>
          <img
            src={images.campi}
            alt="Campi coltivati vicino alla costa adriatica in Abruzzo"
            loading="lazy"
            width={1600}
            height={900}
            className="aspect-[16/10] w-full rounded-[2rem] object-cover shadow-[var(--shadow-card)]"
          />
        </div>
      </section>

      {/* PROMESSE ABBONAMENTO */}
      <section className="container-km py-14 md:py-20">
        <div className="max-w-2xl">
          <h2 className="text-3xl md:text-4xl">Nessun vincolo, nessuna penale.</h2>
          <p className="mt-3 text-muted-foreground">
            La consegna ricorrente è comoda, non ti lega. Gestisci salti, spostamenti o cancellazioni in qualsiasi
            momento.
          </p>
        </div>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PROMESSE_ABBONAMENTO.map((v) => (
            <li key={v} className="flex items-start gap-3 rounded-3xl border border-border bg-card p-5 shadow-[var(--shadow-soft)]">
              <PackageCheck className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
              <span className="text-sm font-medium">{v}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* QUESTA SETTIMANA */}
      <section className="border-y border-border bg-secondary/40 py-14 md:py-20">
        <div className="container-km">
          <h2 className="text-3xl md:text-4xl">Questa settimana nella cassetta</h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Una selezione dimostrativa dei prodotti disponibili. La composizione può variare in base al raccolto.
          </p>
          <ul className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
            {prodottiSettimana.map((p) => (
              <li key={p.id} className="rounded-3xl bg-card p-5 text-center shadow-[var(--shadow-soft)]">
                <span className="text-4xl" aria-hidden="true">
                  {p.emoji}
                </span>
                <h3 className="mt-3 text-base font-semibold">{p.nome}</h3>
                <p className="mt-1 text-xs text-muted-foreground">
                  {p.comune} · {p.distanzaKm} km
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* PROSSIMAMENTE */}
      <section className="container-km py-14 md:py-20">
        <h2 className="text-3xl md:text-4xl">Presto, ancora più territorio.</h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Stiamo lavorando per portare nel catalogo altre specialità dei produttori della zona.
        </p>
        <ul className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {categorieFuture.map((c) => (
            <li
              key={c.nome}
              className="rounded-3xl border border-dashed border-border bg-card/60 p-5 text-center"
            >
              <span className="text-3xl" aria-hidden="true">
                {c.emoji}
              </span>
              <h3 className="mt-3 text-sm font-semibold">{c.nome}</h3>
              <Badge variant="secondary" className="mt-2 rounded-full text-[11px] font-normal">
                Prossimamente
              </Badge>
            </li>
          ))}
        </ul>
      </section>

      {/* NEWSLETTER */}
      <section className="container-km pb-20">
        <div className="rounded-[2rem] bg-primary px-6 py-12 text-primary-foreground md:px-12">
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl md:text-4xl">Resta vicino al territorio.</h2>
              <p className="mt-3 max-w-lg text-primary-foreground/80">
                Ricevi il contenuto delle cassette, le storie dei produttori e le nuove zone di consegna.
              </p>
            </div>
            <div className="lg:justify-self-end">
              <NewsletterForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
