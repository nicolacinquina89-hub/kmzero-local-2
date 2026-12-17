import { useEffect } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Sprout, MapPin, Truck, Users, Weight, ArrowRight, ShieldCheck, PackageCheck } from "lucide-react";
import { NewsletterForm } from "@/components/NewsletterForm";
import { StickyMobileCta } from "@/components/StickyMobileCta";
import { FamiglieServite } from "@/components/FamiglieServite";
import {
  cassette,
  CONFIG_ORDINE,
  formatData,
  formatEuro,
  GARANZIA_QUALITA,
  GIORNI_CONSEGNA,
  images,
  produttori,
  prossimaConsegna,
  recensioni,
  SCONTO_ABBONAMENTO,
} from "@/data/km-zero";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "KM Zero — Frutta e verdura di stagione, a casa tua" },
      {
        name: "description",
        content:
          "Frutta e verdura di stagione dai produttori di Vasto e San Salvo, raccolta entro 24 ore e consegnata a casa. Scegli la cassetta e salti quando vuoi.",
      },
      { property: "og:title", content: "KM Zero — Il mercato di qui, a casa tua." },
      {
        property: "og:description",
        content: "Cassette di frutta e verdura locale consegnate a casa, ogni settimana.",
      },
    ],
  }),
  component: Home,
});

const passaggi = [
  { titolo: "Scegli la cassetta", testo: "Piccola, Classica o Famiglia. Puoi togliere fino a 2 prodotti che non vuoi." },
  {
    titolo: "Ricevi ogni settimana",
    testo: `Sempre lo stesso giorno, il ${GIORNI_CONSEGNA[0]!.label.toLowerCase()}. La provi una volta e dalla seconda consegna costa meno.`,
  },
  { titolo: "Salti o disdici quando vuoi", testo: "Gestisci tutto dall'area personale, senza vincoli né penali." },
];

const scontoPct = Math.round(SCONTO_ABBONAMENTO * 100);

function Home() {
  const prima = prossimaConsegna();
  const produttore = produttori[0]!;

  // Draw the harvest → preparation → delivery route when it scrolls into view.
  useEffect(() => {
    const el = document.getElementById("itinerario");
    if (!el) return;
    const reveal = () => el.classList.add("is-in");
    // No IntersectionObserver → just show it (no fabricated motion).
    if (!("IntersectionObserver" in window)) {
      reveal();
      return;
    }
    el.classList.add("anim-ready");
    // Already on screen at load (short page / large viewport) → play now.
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
      {/* ============================ HERO ============================ */}
      <section className="relative overflow-hidden bg-mkt-paper">
        <div className="mkt-awning mkt-anim-awning h-9 w-full md:h-12" aria-hidden="true" />
        <div className="mkt-valance mkt-anim-awning w-full" aria-hidden="true" />

        <div className="container-km py-8 md:py-14">
          <div className="mkt-anim-1 min-w-0 max-w-3xl">
            <h1 className="text-[2rem] text-mkt-ink sm:text-5xl lg:text-[3.3rem]">
              Frutta e verdura,
              <br />
              <span className="font-hand font-bold text-mkt-red" style={{ fontSize: "1.2em", lineHeight: 0.85 }}>
                fresche di raccolto,
              </span>
              <br />
              direttamente a casa tua.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-mkt-ink/80">
              Frutta e verdura di stagione raccolte dai produttori qui intorno e consegnate a casa entro 24 ore. Per
              chi vuole mangiare bene ogni settimana, senza doverci pensare.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link to="/cassette" id="hero-cta" className="mkt-btn mkt-btn-sun w-full justify-center sm:w-auto">
                Scegli la tua cassetta
                <ArrowRight className="size-5" aria-hidden="true" />
              </Link>
              <a href="#raccolta" className="mkt-btn mkt-btn-outline w-full justify-center sm:w-auto">
                La raccolta di questa settimana
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* ================== COME ARRIVA (freschezza) ================= */}
      <section className="container-km py-16 md:py-20">
        <div className="max-w-2xl">
          <h2 className="text-3xl text-mkt-ink md:text-4xl">
            Dal campo a casa in <span className="mkt-brush">meno di 24 ore</span>.
          </h2>
          <p className="mt-4 text-lg text-mkt-ink/75">
            Più corta è la strada, più la freschezza resta intatta.
          </p>
        </div>

        <ol id="itinerario" className="mkt-itin mt-12 md:mt-16">
          {[
            { icon: Sprout, t: "Raccolta", d: "Colta sulla pianta nei giorni prima della consegna." },
            {
              icon: PackageCheck,
              t: "Preparazione",
              d: "Smistata in giornata, in un solo passaggio. Niente celle frigorifere.",
            },
            { icon: Truck, t: "Consegna", d: "Dalla raccolta a casa tua entro 24 ore." },
          ].map((s) => (
            <li key={s.t} className="mkt-itin-stop">
              <span className="mkt-itin-disc" aria-hidden="true">
                <s.icon className="size-6" />
              </span>
              <div className="mkt-itin-body">
                <h3 className="text-xl text-mkt-ink">{s.t}</h3>
                <p className="mt-1.5 text-[0.95rem] leading-relaxed text-mkt-ink/70">{s.d}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* ======================= BOX SELECTOR ======================== */}
      <section className="container-km py-16 md:py-24">
        <div className="max-w-2xl">
          <h2 className="text-3xl text-mkt-ink md:text-4xl">
            In quanti siete a <span className="mkt-brush">tavola</span>?
          </h2>
          <p className="mt-4 text-lg text-mkt-ink/75">
            Tre formati, la stessa selezione di stagione. Scegli quello giusto per la tua tavola.
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3 md:gap-7">
          {cassette.map((c) => {
            const nomeBreve = c.nome.replace("Cassetta ", "");
            const dentro = c.contenuto.slice(0, 5);
            const extra = c.contenuto.length - dentro.length;
            return (
              <article key={c.slug} className="mkt-crate relative flex flex-col p-4 pt-5">
                {c.evidenza && (
                  <span className="mkt-offerta absolute -top-3 right-4 z-10 text-sm">{c.evidenza}</span>
                )}

                <div className="overflow-hidden rounded-[0.6rem] border-2 border-mkt-wood-deep">
                  <img
                    src={c.immagine}
                    alt={`${c.nome}: frutta e verdura di stagione appena raccolta`}
                    loading="lazy"
                    width={1254}
                    height={1254}
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>

                <div className="mt-4 flex items-start justify-between gap-3">
                  <span className="mkt-plate px-3 py-1.5 text-base">{nomeBreve}</span>
                  <span className="mkt-price text-[1.7rem]">{formatEuro(c.prezzo)}</span>
                </div>

                <div className="mt-3 flex flex-1 flex-col rounded-[0.6rem] border-2 border-mkt-wood-deep bg-mkt-paper-light p-4">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm font-medium text-mkt-ink/80">
                    <span className="flex items-center gap-1.5">
                      <Users className="size-4 shrink-0 text-mkt-green" aria-hidden="true" /> {c.persone}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Weight className="size-4 shrink-0 text-mkt-green" aria-hidden="true" /> {c.peso}
                    </span>
                  </div>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-mkt-ink/80">
                    Questa settimana: {dentro.join(" · ")}
                    {extra > 0 ? ` e altri ${extra}` : ""}.
                  </p>
                  <p className="mt-3 border-t border-mkt-wood/30 pt-2.5 text-xs font-semibold text-mkt-green-deep">
                    a consegna · risparmi il {scontoPct}% dalla seconda
                  </p>
                </div>

                <Link
                  to="/cassette/$slug"
                  params={{ slug: c.slug }}
                  className="mkt-btn mkt-btn-sun mt-4 w-full justify-center"
                >
                  Scegli la {nomeBreve}
                </Link>
              </article>
            );
          })}
        </div>
      </section>

      {/* =================== ABBONAMENTO SENZA VINCOLI ============== */}
      <section className="border-y-2 border-mkt-wood/30 bg-mkt-green text-mkt-paper-light">
        <div className="container-km py-16 md:py-24">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl">Ricevila ogni settimana, senza pensarci</h2>
            <p className="mt-4 text-lg text-mkt-paper-light/85">
              Scegli una volta e pensiamo noi al resto. Salti o disdici quando vuoi, senza vincoli né penali, e
              gestisci tutto dall'area personale.
            </p>
          </div>
          <ol className="mt-10 grid gap-8 sm:grid-cols-3">
            {passaggi.map((p, i) => (
              <li key={p.titolo}>
                <span className="font-hand text-4xl font-bold leading-none text-mkt-sun">{i + 1}</span>
                <h3 className="mt-2 text-xl text-mkt-paper-light">{p.titolo}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mkt-paper-light/80">{p.testo}</p>
              </li>
            ))}
          </ol>
          <Link to="/come-funziona" className="mkt-btn mkt-btn-sun mt-10">
            Scopri come funziona
          </Link>
        </div>
      </section>

      {/* ====================== PRODUTTORE ========================== */}
      <section id="raccolta" className="container-km scroll-mt-24 py-16 md:py-24">
        <div className="grid items-center gap-10 md:grid-cols-[1fr_1.05fr] lg:gap-14">
          <figure className="mkt-crate overflow-hidden p-3">
            <div className="overflow-hidden rounded-[0.6rem] border-2 border-mkt-wood-deep">
              <img
                src={produttore.immagine}
                alt={`${produttore.produttore} dell'azienda ${produttore.azienda}, a ${produttore.comune}`}
                loading="lazy"
                width={1200}
                height={900}
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <figcaption className="flex items-center gap-2 px-1 pt-3 pb-1 text-mkt-paper-light">
              <MapPin className="size-4 shrink-0 text-mkt-sun" aria-hidden="true" />
              <span className="font-hand text-xl font-bold">
                {produttore.azienda} · {produttore.comune}, {produttore.distanzaKm} km
              </span>
            </figcaption>
          </figure>

          <div className="min-w-0">
            <h2 className="text-3xl text-mkt-ink md:text-4xl">
              Le zucchine di questa settimana arrivano dall'{produttore.azienda}.
            </h2>
            <p className="mt-4 text-lg text-mkt-ink/75">{produttore.storiaBreve}</p>
            <p className="mt-3 text-mkt-ink/75">
              {produttore.produttore} raccoglie a mano nei giorni che precedono la consegna, in base agli ordini della
              settimana: quello che arriva a casa tua è quello che c'è nel campo in questo momento.
            </p>
            <p className="mt-7 text-mkt-ink/75">
              Prossima consegna disponibile:{" "}
              <span className="font-semibold text-mkt-green-deep">{formatData(prima)}</span>
            </p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link to="/cassette" className="mkt-btn mkt-btn-sun justify-center">
                Prenota questa raccolta
                <ArrowRight className="size-5" aria-hidden="true" />
              </Link>
              <Link to="/produttori" className="mkt-btn mkt-btn-outline justify-center">
                Conosci chi coltiva
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== PROVA SOCIALE (reale) ================= */}
      {recensioni.length > 0 && (
        <section className="container-km py-16 md:py-24">
          <h2 className="text-3xl text-mkt-ink md:text-4xl">Cosa dicono i clienti</h2>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {recensioni.map((r) => (
              <li key={`${r.nome}-${r.testo}`} className="mkt-tag !flex-col !items-start gap-3 !rounded-xl p-5">
                <p className="text-base text-mkt-ink">“{r.testo}”</p>
                <p className="text-sm text-mkt-ink/65">
                  {r.nome} · {r.comune}
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* ========================= CTA FINALE ======================= */}
      <section className="relative isolate overflow-hidden">
        <div className="mkt-valance absolute inset-x-0 top-0 z-10" aria-hidden="true" />
        <img
          src={images.tavolaTerritorio}
          alt="Tavola apparecchiata all'aperto con piatti di verdure di stagione condivisi in famiglia"
          loading="lazy"
          width={1600}
          height={1008}
          className="absolute inset-0 -z-10 size-full object-cover"
        />
        <div
          className="absolute inset-0 -z-10"
          style={{
            background:
              "linear-gradient(90deg, rgba(31,24,16,0.94) 0%, rgba(31,24,16,0.82) 30%, rgba(31,24,16,0.36) 60%, rgba(31,24,16,0) 82%), linear-gradient(0deg, rgba(31,24,16,0.5) 0%, rgba(31,24,16,0) 42%)",
          }}
          aria-hidden="true"
        />
        <div className="container-km py-20 text-mkt-paper-light [text-shadow:0_1px_10px_rgba(20,14,8,0.38)] md:py-28">
          <div className="max-w-xl">
            <h2 className="text-3xl md:text-5xl">
              Porta il{" "}
              <span className="font-hand font-bold text-mkt-sun" style={{ fontSize: "1.1em" }}>
                mercato
              </span>{" "}
              a tavola.
            </h2>
            <p className="mt-5 text-lg text-mkt-paper-light/90">
              La cassetta adatta a te.
              <br />
              Direttamente dal produttore.
              <br />
              Raccolta seguendo le stagioni.
            </p>
            <Link to="/cassette" className="mkt-btn mkt-btn-sun mt-7">
              Scegli la tua cassetta
              <ArrowRight className="size-5" aria-hidden="true" />
            </Link>
            <p className="mt-5 flex items-center gap-2 text-sm text-mkt-paper-light/90">
              <ShieldCheck className="size-4 shrink-0 text-mkt-sun" aria-hidden="true" />
              {GARANZIA_QUALITA}
            </p>
            <p className="mt-3 text-sm text-mkt-paper-light/80">
              Ordina entro {CONFIG_ORDINE.labelScadenza} per ricevere nella prossima giornata disponibile (
              {formatData(prima)}).
            </p>
          </div>
        </div>
      </section>

      {/* ========================= NEWSLETTER ======================= */}
      <section className="container-km py-16 md:py-24">
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl text-mkt-ink md:text-4xl">Ogni lunedì, scopri cosa raccogliamo.</h2>
            <p className="mt-4 max-w-lg text-lg text-mkt-ink/75">
              Ricevi in anteprima il contenuto della prossima cassetta e le date disponibili per la consegna.
            </p>
          </div>
          <div className="lg:justify-self-end">
            <NewsletterForm />
          </div>
        </div>
      </section>

      <FamiglieServite />
      <StickyMobileCta to="/cassette" label="Ordina la tua cassetta" />
    </>
  );
}
