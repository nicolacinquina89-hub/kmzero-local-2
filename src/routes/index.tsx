import { createFileRoute, Link } from "@tanstack/react-router";
import {
  MapPin,
  Eye,
  Leaf,
  CalendarCheck,
  ShoppingBasket,
  ListChecks,
  Truck,
  PackageCheck,
  Users,
  Route as RouteIcon,
  Quote,
  RefreshCw,
  Sprout,
  Clock,
  PauseCircle,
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
  produttori,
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
  { icon: CalendarCheck, titolo: "Consegna settimanale", testo: "La tua cassetta arriva ogni settimana, sempre nello stesso giorno." },
  { icon: Clock, titolo: "Raccolta 24h prima", testo: "Frutta e verdura raccolte il giorno prima della consegna." },
  { icon: RouteIcon, titolo: "Zero passaggi intermedi", testo: "Dal campo a casa tua: niente magazzini, niente centri di smistamento." },
  { icon: Eye, titolo: "Origine trasparente", testo: "Per ogni prodotto: produttore, comune e distanza." },
];

const passaggi = [
  { icon: ShoppingBasket, titolo: "Scegli la tua cassetta", testo: "Trova la quantità più adatta alla tua famiglia e la cadenza che preferisci." },
  { icon: ListChecks, titolo: "Noi la componiamo ogni settimana", testo: "Con quello che i produttori raccolgono nelle 24 ore prima della consegna." },
  { icon: Truck, titolo: "La ricevi sempre lo stesso giorno", testo: "Senza riordinare: salti, sposti o annulli quando vuoi." },
];

const benefici = [
  { icon: PackageCheck, testo: "Un solo ordine, ogni settimana" },
  { icon: Users, testo: "Più produttori locali" },
  { icon: RouteIcon, testo: "Meno spostamenti" },
  { icon: Eye, testo: "Provenienza sempre visibile" },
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
              Ogni settimana, verdura appena raccolta a casa tua.
            </h1>
            <p className="mt-5 max-w-xl text-lg text-muted-foreground">
              Attivi la tua cassetta una volta e la ricevi sempre lo stesso giorno: frutta e verdura raccolte nelle
              24 ore precedenti dai produttori di Vasto e San Salvo. Salti o annulli quando vuoi.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="h-13 rounded-full px-7 text-base">
                <Link to="/cassette">Attiva la consegna settimanale</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="h-13 rounded-full bg-background px-7 text-base">
                <Link to="/come-funziona">Come funziona</Link>
              </Button>
            </div>
            <p className="mt-5 flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="size-4 text-primary" aria-hidden="true" />
              Consegna attualmente disponibile a Vasto e San Salvo.
            </p>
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

      {/* ABBONAMENTO SETTIMANALE */}
      <section className="border-y border-border bg-primary py-14 text-primary-foreground md:py-20">
        <div className="container-km grid items-center gap-10 lg:grid-cols-2">
          <div>
            <Badge className="mb-5 rounded-full bg-terracotta px-3 py-1 text-terracotta-foreground hover:bg-terracotta">
              Il modo migliore di usare KM Zero
            </Badge>
            <h2 className="text-3xl md:text-4xl">La spesa di frutta e verdura, risolta per sempre.</h2>
            <p className="mt-4 max-w-xl text-primary-foreground/80">
              KM Zero nasce come consegna ricorrente: attivi la cassetta una volta sola e ogni settimana ricevi
              quello che i produttori hanno appena raccolto. Niente lista della spesa, niente code, niente verdura
              ferma in magazzino da giorni.
            </p>
            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {PROMESSE_ABBONAMENTO.map((v) => (
                <li key={v} className="flex items-start gap-3 rounded-2xl bg-primary-foreground/10 p-4 text-sm">
                  <RefreshCw className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                  {v}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" variant="secondary" className="h-13 rounded-full px-7 text-base">
                <Link to="/cassette">Scegli la tua cassetta settimanale</Link>
              </Button>
            </div>
            <p className="mt-4 text-sm text-primary-foreground/70">
              Con la consegna ricorrente risparmi il {Math.round(SCONTO_SETTIMANALE * 100)}% ogni settimana o il{" "}
              {Math.round(SCONTO_QUINDICINALE * 100)}% ogni 2 settimane (sconti dimostrativi, modificabili).
            </p>
          </div>

          <ul className="grid gap-4">
            {[
              { icon: CalendarCheck, t: "Attivi una volta", d: "Scegli cassetta, giorno e fascia oraria: valgono per tutte le consegne successive." },
              { icon: Sprout, t: "Ricevi il raccolto della settimana", d: "La composizione segue la stagione e quello che i campi danno in quel momento." },
              { icon: PauseCircle, t: "Gestisci senza vincoli", d: "Salti una settimana quando sei via, cambi formato o annulli in qualsiasi momento." },
            ].map((b) => (
              <li key={b.t} className="flex gap-4 rounded-3xl bg-primary-foreground/10 p-6">
                <b.icon className="mt-0.5 size-6 shrink-0" aria-hidden="true" />
                <div>
                  <h3 className="text-lg text-primary-foreground">{b.t}</h3>
                  <p className="mt-1 text-sm text-primary-foreground/80">{b.d}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* IMPATTO ZERO */}
      <section className="container-km py-14 md:py-20">
        <div className="max-w-2xl">
          <h2 className="text-3xl md:text-4xl">Perché siamo a impatto (quasi) zero.</h2>
          <p className="mt-3 text-muted-foreground">
            Non è uno slogan: dipende da come funziona la filiera. I prodotti passano dal campo direttamente a casa
            tua, senza passaggi intermedi.
          </p>
        </div>
        <ol className="mt-8 grid gap-4 md:grid-cols-3">
          {[
            {
              icon: Sprout,
              t: "1. Raccolta 24 ore prima",
              d: "I produttori raccolgono in base agli ordini della settimana: niente scorte, niente sprechi, verdura davvero fresca.",
            },
            {
              icon: RouteIcon,
              t: "2. Nessun passaggio intermedio",
              d: "Niente grossisti, magazzini o centri di smistamento: un solo viaggio di pochi chilometri dal campo alla tua porta.",
            },
            {
              icon: Truck,
              t: "3. Un giro di consegne unico",
              d: "Le consegne ricorrenti si concentrano negli stessi giorni e zone: meno viaggi per noi e meno spostamenti per te.",
            },
          ].map((s) => (
            <li key={s.t} className="rounded-3xl border border-border bg-card p-6 shadow-[var(--shadow-soft)]">
              <span className="flex size-11 items-center justify-center rounded-2xl bg-secondary text-primary">
                <s.icon className="size-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-lg">{s.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.d}</p>
            </li>
          ))}
        </ol>
        <p className="mt-5 flex gap-2 text-sm text-muted-foreground">
          <Leaf className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
          Parliamo di impatto ridotto in termini di chilometri percorsi e sprechi evitati: non dichiariamo dati di
          CO₂ risparmiata perché non sono ancora stati misurati.
        </p>
      </section>

      {/* CASSETTE IN EVIDENZA */}
      <section className="container-km py-8 md:py-14">
        <div className="max-w-2xl">
          <h2 className="text-3xl md:text-4xl">Scegli la cassetta, poi pensiamo noi a ogni settimana.</h2>
          <p className="mt-3 text-muted-foreground">
            Ogni consegna contiene frutta e verdura raccolte nelle 24 ore precedenti. Attivi la cadenza settimanale
            o, se preferisci, ordini una volta sola.
          </p>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {cassette.map((c) => (
            <CassettaCard key={c.slug} cassetta={c} />
          ))}
        </div>
      </section>

      {/* COME FUNZIONA */}
      <section className="border-y border-border bg-secondary/40 py-14 md:py-20">
        <div className="container-km">
          <h2 className="max-w-2xl text-3xl md:text-4xl">La spesa locale, senza perdere tempo.</h2>
          <ol className="mt-10 grid gap-6 md:grid-cols-3">
            {passaggi.map((p, i) => (
              <li key={p.titolo} className="rounded-3xl bg-card p-7 shadow-[var(--shadow-card)]">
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
        </div>
      </section>

      {/* VERIFICA COPERTURA */}
      <section className="container-km py-14 md:py-20">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="text-3xl md:text-4xl">Consegniamo a casa tua?</h2>
            <p className="mt-3 max-w-lg text-muted-foreground">
              Inserisci il tuo CAP e scopri subito se la tua zona è servita. Se non ci siamo ancora arrivati, ti
              avvisiamo appena partiamo.
            </p>
          </div>
          <CapChecker />
        </div>
      </section>

      {/* PRODUTTORI */}
      <section className="border-y border-border bg-secondary/40 py-14 md:py-20">
        <div className="container-km">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl">Conosci chi coltiva ciò che mangi.</h2>
            <p className="mt-3 text-muted-foreground">
              Dietro ogni prodotto c'è un'azienda, una famiglia e un territorio. Per questo mostriamo sempre chi lo
              produce e da dove arriva.
            </p>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {produttori.map((p) => (
              <article key={p.slug} className="overflow-hidden rounded-3xl bg-card shadow-[var(--shadow-card)]">
                <img
                  src={p.immagine}
                  alt={`${p.produttore} dell'azienda ${p.azienda} a ${p.comune}`}
                  loading="lazy"
                  width={1200}
                  height={900}
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="p-6">
                  <h3 className="text-lg">{p.azienda}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {p.produttore} · {p.comune} · {p.distanzaKm} km da {p.distanzaDa}
                  </p>
                  <p className="mt-3 text-sm">{p.storiaBreve}</p>
                  <p className="mt-3 text-sm text-muted-foreground">Fornisce: {p.prodotti.join(", ")}</p>
                  <Button asChild variant="outline" className="mt-5 w-full rounded-full">
                    <Link to="/produttori/$slug" params={{ slug: p.slug }}>
                      Conosci il produttore
                    </Link>
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PERCHÉ KM ZERO */}
      <section className="container-km py-14 md:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <img
            src={images.campi}
            alt="Campi coltivati vicino alla costa adriatica in Abruzzo"
            loading="lazy"
            width={1600}
            height={900}
            className="aspect-[16/10] w-full rounded-[2rem] object-cover shadow-[var(--shadow-card)]"
          />
          <div>
            <h2 className="text-3xl md:text-4xl">Il mercato contadino, con la comodità di un e-commerce.</h2>
            <p className="mt-4 text-muted-foreground">
              Acquistare direttamente dai produttori locali spesso richiede tempo, spostamenti e diversi ordini. KM
              Zero seleziona i produttori, riunisce i loro prodotti e li consegna con un unico acquisto.
            </p>
            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {benefici.map((b) => (
                <li key={b.testo} className="flex items-center gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-soft)]">
                  <b.icon className="size-5 shrink-0 text-terracotta" aria-hidden="true" />
                  <span className="text-sm font-medium">{b.testo}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* QUESTA SETTIMANA */}
      <section className="border-y border-border bg-secondary/40 py-14 md:py-20">
        <div className="container-km">
          <h2 className="text-3xl md:text-4xl">Questa settimana nella cassetta</h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Una selezione dimostrativa dei prodotti disponibili. La composizione può variare in base al raccolto e
            alla disponibilità.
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

      {/* TESTIMONIANZE */}
      <section className="container-km pb-14 md:pb-20">
        <h2 className="text-3xl md:text-4xl">Le voci di chi ordina</h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Questa sezione è predisposta per le recensioni dei clienti. Le card qui sotto sono segnaposto: vanno
          sostituite con testimonianze reali e verificabili.
        </p>
        <ul className="mt-8 grid gap-6 md:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <li
              key={i}
              className="rounded-3xl border border-dashed border-border bg-card/60 p-6"
              aria-label={`Segnaposto testimonianza ${i}`}
            >
              <Quote className="size-6 text-sage" aria-hidden="true" />
              <p className="mt-4 text-sm text-muted-foreground">
                Spazio riservato a una testimonianza reale di un cliente di Vasto o San Salvo.
              </p>
              <p className="mt-5 text-xs font-medium tracking-wide text-terracotta uppercase">
                Contenuto da sostituire
              </p>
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
