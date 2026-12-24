import { useRef, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { toast } from "sonner";
import { Check, CheckCircle2, CreditCard, Wallet, Banknote, Smartphone, Loader2, ArrowLeft, ArrowRight, Lock, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { Checkbox } from "@/components/ui/checkbox";
import { PageHeader } from "@/components/PageHeader";
import { Logo } from "@/components/Logo";
import { CassettaMiniatura } from "@/components/CassettaMiniatura";
import { COMUNI_SERVITI, comuneServito, FASCE_ORARIE, formatEuro, getFrequenza, GIORNI_CONSEGNA, whatsappLink } from "@/data/km-zero";
import { useCart } from "@/lib/cart";
import { registraAbbonamento } from "@/lib/famiglie";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Checkout | KM Zero" },
      { name: "description", content: "Completa l'ordine: dati, indirizzo, giorno di consegna e pagamento." },
      { property: "og:title", content: "Checkout | KM Zero" },
      { property: "og:description", content: "Completa il tuo ordine di prodotti locali con consegna a domicilio." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Checkout,
});

type Dati = {
  nome: string;
  cognome: string;
  email: string;
  telefono: string;
  indirizzo: string;
  civico: string;
  cap: string;
  citta: string;
  note: string;
  giorno: string;
  fascia: string;
  pagamento: string;
};

const steps = ["Dati", "Consegna", "Pagamento", "Riepilogo"];

const EMAIL_RE = /^\S+@\S+\.\S+$/;

// Dove inviare gli ordini: Web App di Google Apps Script. Di norma si legge dalla
// variabile di build VITE_ORDER_WEBHOOK_URL (così è sovrascrivibile senza toccare il
// codice); in mancanza si usa l'URL predefinito qui sotto. È un endpoint "solo
// scrittura": aggiunge una riga al foglio ordini e invia un'email al titolare.
const DEFAULT_WEBHOOK_URL =
  "https://script.google.com/macros/s/AKfycbxNPlHZ91da1ndEoAGR24ILZ2806l84wfYORYpOFjhWQXMn33IQeu7UcSpzErWZV6C1/exec";
const WEBHOOK_URL =
  (import.meta.env.VITE_ORDER_WEBHOOK_URL as string | undefined) || DEFAULT_WEBHOOK_URL;

// Token condiviso inviato nel payload: lo script scarta le richieste che non lo
// contengono. Non è sicurezza perfetta (è visibile nel bundle), ma blocca bot e
// abusi casuali contro l'endpoint pubblico. Sovrascrivibile con VITE_ORDER_TOKEN.
const ORDER_TOKEN =
  (import.meta.env.VITE_ORDER_TOKEN as string | undefined) || "kmz_8sPq2Lf9Rv3Xy7Nm4Kd6Tb1Wz5Hc0Jg";

async function inviaOrdine(payload: Record<string, unknown>): Promise<"ok" | "non-configurato" | "errore"> {
  if (!WEBHOOK_URL) return "non-configurato";
  try {
    // text/plain + no-cors = richiesta "semplice" senza preflight CORS, che Apps Script
    // riceve senza problemi (fire-and-forget: la risposta non è leggibile, va bene così).
    await fetch(WEBHOOK_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
    });
    return "ok";
  } catch {
    return "errore";
  }
}

// Quali campi vengono validati in ogni passo (per errori inline + riepilogo).
const CAMPI_STEP: Record<number, (keyof Dati)[]> = {
  0: ["nome", "cognome", "email", "telefono"],
  1: ["indirizzo", "civico", "cap", "citta"],
};

// Messaggio d'errore per singolo campo ("" = valido).
function messaggioCampo(k: keyof Dati, d: Dati): string {
  switch (k) {
    case "nome":
      return d.nome.trim() ? "" : "Inserisci il nome.";
    case "cognome":
      return d.cognome.trim() ? "" : "Inserisci il cognome.";
    case "email":
      return EMAIL_RE.test(d.email) ? "" : "Inserisci un'e-mail valida.";
    case "telefono":
      return d.telefono.trim().length >= 6 ? "" : "Inserisci un numero di telefono valido.";
    case "indirizzo":
      return d.indirizzo.trim() ? "" : "Inserisci l'indirizzo.";
    case "civico":
      return d.civico.trim() ? "" : "Inserisci il numero civico.";
    case "cap":
      return /^\d{5}$/.test(d.cap.trim()) ? "" : "Inserisci un CAP di 5 cifre.";
    case "citta":
      if (!d.citta.trim()) return "Inserisci la città.";
      if (!comuneServito(d.citta)) return `Consegniamo solo nei comuni di ${COMUNI_SERVITI.join(" e ")}.`;
      return "";
    default:
      return "";
  }
}

function Checkout() {
  const { detailed, detailedExtras, subtotal, shipping, discount, scontoAbbonamento, ricorrenti, total, totaleRicorrente, clear } = useCart();
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [ordineFatto, setOrdineFatto] = useState(false);
  const [avvisatoZona, setAvvisatoZona] = useState(false);
  const [privacyOk, setPrivacyOk] = useState(false);
  const [errori, setErrori] = useState<Partial<Record<keyof Dati, string>>>({});
  const [d, setD] = useState<Dati>({
    nome: "",
    cognome: "",
    email: "",
    telefono: "",
    indirizzo: "",
    civico: "",
    cap: "",
    citta: "",
    note: "",
    giorno: GIORNI_CONSEGNA[0]!.id,
    fascia: FASCE_ORARIE[0]!.id,
    pagamento: "consegna",
  });

  const set = (k: keyof Dati, v: string) => {
    setD((prev) => ({ ...prev, [k]: v }));
    if (k === "citta") setAvvisatoZona(false);
    // Se il campo mostrava già un errore, azzeralo appena ridiventa valido (feedback live,
    // non solo al blur o al submit). La città resta affidata al messaggio live sotto il campo.
    setErrori((prev) => {
      if (!prev[k]) return prev;
      const n = { ...prev };
      if (k === "citta") {
        delete n[k];
        return n;
      }
      const m = messaggioCampo(k, { ...d, [k]: v });
      if (m) n[k] = m;
      else delete n[k];
      return n;
    });
  };
  const cittaServita = comuneServito(d.citta);

  const alertErrori = useRef<HTMLDivElement>(null);

  const valida = (s: number): Partial<Record<keyof Dati, string>> => {
    const e: Partial<Record<keyof Dati, string>> = {};
    for (const k of CAMPI_STEP[s] ?? []) {
      const m = messaggioCampo(k, d);
      if (m) e[k] = m;
    }
    return e;
  };

  // Valida al blur solo se l'utente ha scritto qualcosa (niente errori prematuri
  // su un campo ancora intatto). Per la città la copertura del comune resta
  // affidata al messaggio live sotto il campo e al controllo finale su "Continua".
  const onBlurCampo = (k: keyof Dati) => {
    const val = d[k].trim();
    setErrori((prev) => {
      const n = { ...prev };
      if (!val || k === "citta") {
        delete n[k];
        return n;
      }
      const m = messaggioCampo(k, d);
      if (m) n[k] = m;
      else delete n[k];
      return n;
    });
  };

  const vaiAlCampo = (id: string) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ block: "center", behavior: "smooth" });
    el?.focus({ preventScroll: true });
  };

  const avanti = () => {
    const e = valida(step);
    setErrori(e);
    if (Object.keys(e).length === 0) {
      setStep((s) => Math.min(steps.length - 1, s + 1));
    } else {
      requestAnimationFrame(() => alertErrori.current?.focus());
    }
  };

  const waLink = whatsappLink("Ciao! Ho una domanda sul mio ordine KM Zero.");

  const conferma = async () => {
    if (!privacyOk) {
      toast.error("Per procedere accetta l'informativa sulla privacy.");
      return;
    }
    setLoading(true);
    // Incrementa il contatore "famiglie servite" solo se l'ordine contiene
    // almeno un abbonamento (consegna ricorrente), non per gli ordini singoli.
    const haAbbonamento = detailed.some(({ item }) => item.frequenza !== "singolo");
    const payload = {
      token: ORDER_TOKEN,
      inviatoIl: new Date().toISOString(),
      cliente: { nome: d.nome, cognome: d.cognome, email: d.email, telefono: d.telefono },
      consegna: {
        indirizzo: d.indirizzo,
        civico: d.civico,
        cap: d.cap,
        citta: d.citta,
        giorno: GIORNI_CONSEGNA.find((g) => g.id === d.giorno)?.label ?? d.giorno,
        fascia: FASCE_ORARIE.find((f) => f.id === d.fascia)?.label ?? d.fascia,
        note: d.note,
      },
      pagamento: "Contanti alla consegna",
      cassette: detailed.map(({ item, cassetta }) => ({
        nome: cassetta.nome,
        quantita: item.qty,
        prezzo: cassetta.prezzo,
        frequenza: getFrequenza(item.frequenza).breve,
        esclusi: item.esclusi ?? [],
      })),
      extra: detailedExtras.map(({ item, extra }) => ({
        nome: extra.nome,
        formato: extra.formato,
        quantita: item.qty,
        prezzo: extra.prezzo,
      })),
      totale: total,
      totaleRicorrente: ricorrenti > 0 ? totaleRicorrente : null,
    };

    const esito = await inviaOrdine(payload);
    setLoading(false);
    if (esito === "errore") {
      toast.error("Non siamo riusciti a inviare l'ordine. Riprova, o scrivici su WhatsApp.");
      return;
    }
    setOrdineFatto(true);
    if (haAbbonamento) registraAbbonamento();
    clear();
    toast.success("Ordine inviato");
  };

  if (ordineFatto) {
    return (
      <>
      <BarraCheckout />
      <div className="container-km py-20 text-center">
        <CheckCircle2 className="mx-auto size-14 text-primary" aria-hidden="true" />
        <h1 className="mt-6 text-3xl">Ordine ricevuto!</h1>
        <p className="mx-auto mt-3 max-w-md text-muted-foreground">
          Grazie {d.nome || ""}! Abbiamo ricevuto la tua richiesta. Ti contattiamo a breve (telefono o WhatsApp) per
          confermare giorno e orario. Pagherai comodamente in contanti alla consegna.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button asChild className="rounded-full">
            <Link to="/area-personale">Vai all'area personale</Link>
          </Button>
          <Button asChild variant="outline" className="rounded-full text-primary hover:text-primary">
            <Link to="/cassette">Torna alle cassette</Link>
          </Button>
        </div>
      </div>
      </>
    );
  }

  if (detailed.length === 0 && detailedExtras.length === 0) {
    return (
      <>
        <BarraCheckout />
        <PageHeader title="Checkout" subtitle="Il carrello è vuoto: aggiungi una cassetta per procedere." />
        <div className="container-km py-14 text-center">
          <Button asChild size="lg" className="rounded-full">
            <Link to="/cassette">Vedi le cassette</Link>
          </Button>
        </div>
      </>
    );
  }

  return (
    <>
      <BarraCheckout />
      <PageHeader title="Completa il tuo ordine" subtitle="Pochi passaggi: dati, consegna, pagamento e conferma." />

      <section className="container-km grid gap-8 py-10 lg:grid-cols-[1.5fr_1fr] lg:py-14">
        <div>
          {/* Step indicator */}
          <ol className="mb-8 flex flex-wrap gap-2" aria-label="Fasi del checkout">
            {steps.map((s, i) => (
              <li key={s} className="flex items-center gap-2">
                <span
                  aria-current={i === step ? "step" : undefined}
                  className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium ${
                    i === step
                      ? "bg-primary text-primary-foreground"
                      : i < step
                        ? "bg-secondary text-primary"
                        : "bg-card text-muted-foreground"
                  }`}
                >
                  {i < step ? <Check className="size-4" aria-hidden="true" /> : <span>{i + 1}</span>}
                  {s}
                </span>
              </li>
            ))}
          </ol>

          {Object.keys(errori).length > 0 && (
            <div
              ref={alertErrori}
              tabIndex={-1}
              role="alert"
              className="mb-6 rounded-2xl border border-destructive/40 bg-destructive/10 p-4 text-sm outline-none"
            >
              <p className="font-medium text-destructive">C'è un problema. Controlla questi campi:</p>
              <ul className="mt-2 space-y-1">
                {(Object.entries(errori) as [keyof Dati, string][]).map(([id, msg]) => (
                  <li key={id}>
                    <button
                      type="button"
                      onClick={() => vaiAlCampo(id)}
                      className="text-left text-destructive underline underline-offset-2 hover:no-underline"
                    >
                      {msg}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="rounded-3xl border border-border bg-card p-6 md:p-8">
            {step === 0 && (
              <fieldset>
                <legend className="text-xl">Dati personali</legend>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <Field id="nome" label="Nome" value={d.nome} onChange={(v) => set("nome", v)} onBlur={() => onBlurCampo("nome")} error={errori.nome} autoComplete="given-name" />
                  <Field id="cognome" label="Cognome" value={d.cognome} onChange={(v) => set("cognome", v)} onBlur={() => onBlurCampo("cognome")} error={errori.cognome} autoComplete="family-name" />
                  <Field id="email" label="E-mail" type="email" value={d.email} onChange={(v) => set("email", v)} onBlur={() => onBlurCampo("email")} error={errori.email} helper="Ti inviamo qui la conferma dell'ordine." autoComplete="email" />
                  <Field id="telefono" label="Telefono" type="tel" value={d.telefono} onChange={(v) => set("telefono", v)} onBlur={() => onBlurCampo("telefono")} error={errori.telefono} helper="Lo usiamo solo per avvisarti sulla consegna." autoComplete="tel" />
                </div>
              </fieldset>
            )}

            {step === 1 && (
              <fieldset>
                <legend className="text-xl">Indirizzo e consegna</legend>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <Field id="indirizzo" label="Indirizzo" value={d.indirizzo} onChange={(v) => set("indirizzo", v)} onBlur={() => onBlurCampo("indirizzo")} error={errori.indirizzo} autoComplete="address-line1" />
                  <Field id="civico" label="Numero civico" value={d.civico} onChange={(v) => set("civico", v)} onBlur={() => onBlurCampo("civico")} error={errori.civico} />
                  <Field id="cap" label="CAP" value={d.cap} onChange={(v) => set("cap", v.replace(/\D/g, "").slice(0, 5))} onBlur={() => onBlurCampo("cap")} error={errori.cap} autoComplete="postal-code" />
                  <Field id="citta" label="Città" value={d.citta} onChange={(v) => set("citta", v)} onBlur={() => onBlurCampo("citta")} error={d.citta.trim() ? undefined : errori.citta} autoComplete="address-level2" />
                </div>

                {d.citta.trim() && cittaServita && (
                  <p className="mt-3 text-sm text-primary" aria-live="polite">
                    Consegniamo nel tuo comune.
                  </p>
                )}

                {d.citta.trim() && !cittaServita && (
                  <div className="mt-3 rounded-2xl border border-mkt-sun-deep/30 bg-mkt-sun/10 p-4" aria-live="polite">
                    {avvisatoZona ? (
                      <p className="flex items-start gap-2 text-sm font-medium text-mkt-green-deep">
                        <CheckCircle2 className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
                        Perfetto: ti scriviamo appena arriviamo a {d.citta.trim()}.
                      </p>
                    ) : (
                      <>
                        <p className="text-sm">
                          Stiamo allargando le consegne zona per zona. Ti avvisiamo appena arriviamo da te — e nessun
                          ordine parte finché la tua zona non è coperta.
                        </p>
                        <Button
                          type="button"
                          variant="secondary"
                          className="mt-3 h-11 rounded-full px-5"
                          onClick={() => {
                            if (!EMAIL_RE.test(d.email)) {
                              toast.error("Aggiungi la tua e-mail nel passo precedente per essere avvisato.");
                              return;
                            }
                            setAvvisatoZona(true);
                            toast.success("Ti avviseremo appena arriviamo nella tua zona.");
                          }}
                        >
                          Avvisami quando arrivo nella tua zona
                        </Button>
                      </>
                    )}
                  </div>
                )}

                <div className="mt-6">
                  <Label htmlFor="note" className="mb-2 block text-sm font-medium">
                    Note per la consegna
                  </Label>
                  <Textarea
                    id="note"
                    value={d.note}
                    onChange={(e) => set("note", e.target.value)}
                    placeholder="Es. citofono, piano, dove lasciare la cassetta se non sono in casa"
                    className="min-h-24 rounded-2xl"
                  />
                </div>

                <div className="mt-6 rounded-2xl border border-border bg-secondary/40 p-4 text-sm">
                  <p className="font-medium">Consegna il {GIORNI_CONSEGNA[0]!.label.toLowerCase()}</p>
                  <p className="mt-1 text-muted-foreground">
                    Consegniamo una volta a settimana, il lunedì. In giornata, intorno alle 17:00, ti scriviamo su
                    WhatsApp l'orario esatto del tuo passaggio. Gli ordini si chiudono la domenica alle 18:00.
                  </p>
                </div>
              </fieldset>
            )}

            {step === 2 && (
              <fieldset>
                <legend className="text-xl">Metodo di pagamento</legend>
                <p className="mt-2 text-sm text-muted-foreground">
                  Per ora si paga <strong className="text-foreground">in contanti alla consegna</strong>. I pagamenti
                  online arrivano a breve.
                </p>

                <div className="mt-6 space-y-3">
                  {/* Metodo attivo: contanti alla consegna */}
                  <div className="flex items-start gap-3 rounded-2xl border-2 border-mkt-green/60 bg-mkt-green/5 p-4">
                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-mkt-green">
                      <Check className="size-3.5 text-white" aria-hidden="true" />
                    </span>
                    <Banknote className="mt-0.5 size-5 shrink-0 text-mkt-green-deep" aria-hidden="true" />
                    <span>
                      <span className="block font-medium">Contanti alla consegna</span>
                      <span className="block text-sm text-muted-foreground">
                        Paghi al corriere quando ricevi la cassetta. Nessun anticipo.
                      </span>
                    </span>
                  </div>

                  {/* Metodi in arrivo: mostrati ma disabilitati */}
                  {[
                    { label: "Carta di credito o debito", icon: CreditCard },
                    { label: "PayPal", icon: Wallet },
                    { label: "Google Pay", icon: Smartphone },
                  ].map((p) => (
                    <div
                      key={p.label}
                      aria-disabled="true"
                      className="flex items-center gap-3 rounded-2xl border border-dashed border-border bg-muted/40 p-4 opacity-75"
                    >
                      <Lock className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                      <p.icon className="size-5 shrink-0 text-muted-foreground" aria-hidden="true" />
                      <span className="flex-1 font-medium text-muted-foreground">{p.label}</span>
                      <span className="shrink-0 rounded-full bg-mkt-sun/20 px-3 py-1 text-xs font-semibold text-mkt-sun-deep">
                        Presto disponibile
                      </span>
                    </div>
                  ))}
                </div>
              </fieldset>
            )}

            {step === 3 && (
              <div>
                <h2 className="text-xl">Riepilogo ordine</h2>
                <dl className="mt-6 space-y-3 text-sm">
                  <Riga t="Intestatario" v={`${d.nome} ${d.cognome}`} />
                  <Riga t="Contatti" v={`${d.email} · ${d.telefono}`} />
                  <Riga t="Indirizzo" v={`${d.indirizzo} ${d.civico}, ${d.cap} ${d.citta}`} />
                  <Riga
                    t="Consegna"
                    v={`${GIORNI_CONSEGNA.find((g) => g.id === d.giorno)?.label} · ${FASCE_ORARIE.find((f) => f.id === d.fascia)?.label}`}
                  />
                  <Riga t="Pagamento" v={d.pagamento === "carta" ? "Carta" : d.pagamento === "paypal" ? "PayPal" : "Alla consegna"} />
                  {d.note && <Riga t="Note" v={d.note} />}
                </dl>

                <Separator className="my-6" />

                <ul className="space-y-2 text-sm">
                  {detailed.map(({ item, cassetta }) => (
                    <li key={item.slug} className="flex justify-between">
                      <span>
                        {cassetta.nome} × {item.qty}
                      </span>
                      <span className="font-medium">{formatEuro(cassetta.prezzo * item.qty)}</span>
                    </li>
                  ))}
                  {detailedExtras.map(({ item, extra }) => (
                    <li key={item.id} className="flex justify-between">
                      <span>
                        {extra.nome} ({extra.formato}) × {item.qty}
                      </span>
                      <span className="font-medium">{formatEuro(extra.prezzo * item.qty)}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex items-start gap-3 rounded-2xl border border-border bg-secondary/40 p-4">
                  <Checkbox
                    id="privacy-consenso"
                    checked={privacyOk}
                    onCheckedChange={(v) => setPrivacyOk(v === true)}
                    className="mt-0.5"
                    aria-describedby="privacy-consenso-desc"
                  />
                  <Label htmlFor="privacy-consenso" id="privacy-consenso-desc" className="text-sm font-normal leading-relaxed">
                    Ho letto l'
                    <a
                      href="/privacy"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-mkt-green-deep underline underline-offset-2 hover:no-underline"
                    >
                      informativa sulla privacy
                    </a>{" "}
                    e acconsento al trattamento dei miei dati per la gestione e la consegna dell'ordine.
                  </Label>
                </div>

                <Button
                  size="lg"
                  className="mt-4 h-13 w-full rounded-full border-2 border-mkt-sun-deep !bg-mkt-sun text-base !text-mkt-ink shadow-[var(--shadow-card)] hover:!bg-[#ffc02f]"
                  onClick={conferma}
                  disabled={loading || !privacyOk}
                >
                  {loading && <Loader2 className="mr-2 size-4 animate-spin" aria-hidden="true" />}
                  Conferma ordine
                </Button>
                <div className="mt-4 space-y-2 text-center text-xs text-muted-foreground">
                  <p className="flex items-center justify-center gap-2">
                    <Lock className="size-3.5 shrink-0 text-mkt-green" aria-hidden="true" />
                    Nessun pagamento online: paghi in contanti alla consegna · usiamo i tuoi dati solo per l'ordine.
                  </p>
                  {waLink && (
                    <p className="flex items-center justify-center gap-2">
                      <MessageCircle className="size-3.5 shrink-0 text-mkt-green" aria-hidden="true" />
                      <span>
                        Un dubbio prima di confermare?{" "}
                        <a
                          href={waLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-mkt-green-deep underline-offset-2 hover:underline"
                        >
                          Scrivici su WhatsApp
                        </a>
                        .
                      </span>
                    </p>
                  )}
                </div>
              </div>
            )}

            <div className="mt-8 flex justify-between gap-3">
              <Button
                variant="outline"
                className="rounded-full"
                onClick={() => setStep((s) => Math.max(0, s - 1))}
                disabled={step === 0}
              >
                <ArrowLeft className="mr-2 size-4" aria-hidden="true" /> Indietro
              </Button>
              {step < steps.length - 1 && (
                <Button className="rounded-full border-2 border-mkt-sun-deep !bg-mkt-sun !text-mkt-ink hover:!bg-[#ffc02f]" onClick={avanti}>
                  Continua <ArrowRight className="ml-2 size-4" aria-hidden="true" />
                </Button>
              )}
            </div>
          </div>
        </div>

        <aside className="h-fit rounded-3xl border border-border bg-card p-6 shadow-[var(--shadow-card)] lg:sticky lg:top-24">
          <h2 className="text-lg">Il tuo ordine</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {detailed.map(({ item, cassetta }) => {
              const contenuto = cassetta.contenuto.filter((p) => !(item.esclusi ?? []).includes(p));
              return (
                <li key={item.slug} className="flex items-start gap-3">
                  <CassettaMiniatura className="size-12 shrink-0 rounded-xl" />
                  <span className="flex-1">
                    {cassetta.nome} × {item.qty}
                    <span className="block text-xs text-muted-foreground">
                      Consegna {getFrequenza(item.frequenza).breve}
                    </span>
                    {contenuto.length > 0 && (
                      <span className="mt-1 block text-xs text-muted-foreground">
                        <span className="font-medium text-foreground/70">Questa settimana:</span> {contenuto.join(" · ")}
                      </span>
                    )}
                  </span>
                  <span className="shrink-0 font-medium">{formatEuro(cassetta.prezzo * item.qty)}</span>
                </li>
              );
            })}
            {detailedExtras.map(({ item, extra }) => (
              <li key={item.id} className="flex items-center gap-3">
                <span className="flex-1">
                  {extra.nome} × {item.qty}
                  <span className="block text-xs text-muted-foreground">{extra.formato} · extra</span>
                </span>
                <span className="font-medium">{formatEuro(extra.prezzo * item.qty)}</span>
              </li>
            ))}
          </ul>
          <Separator className="my-5" />
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Subtotale</span>
              <span>{formatEuro(subtotal)}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-mkt-green-deep">
                <span>Sconto</span>
                <span>−{formatEuro(discount)}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-muted-foreground">Consegna</span>
              <span>{shipping === 0 ? "Gratuita" : formatEuro(shipping)}</span>
            </div>
          </div>
          <Separator className="my-5" />
          <div className="flex items-baseline justify-between">
            <span className="font-semibold">Totale alla consegna</span>
            <span className="rounded-lg bg-mkt-sun px-2.5 py-1 text-2xl font-semibold text-mkt-ink">{formatEuro(total)}</span>
          </div>
          {ricorrenti > 0 && (
            <>
              {totaleRicorrente > 0 && (
                <p className="mt-2 text-sm text-muted-foreground">
                  Dalla seconda consegna <strong className="text-foreground">{formatEuro(totaleRicorrente)}</strong>{" "}
                  a consegna (risparmi {formatEuro(scontoAbbonamento)}).
                </p>
              )}
              <p className="mt-4 rounded-2xl bg-secondary/60 p-4 text-xs text-muted-foreground">
                Consegna ricorrente attiva: ricevi la cassetta con la cadenza scelta, sempre con prodotti raccolti
                nelle 24 ore precedenti. Puoi saltare una consegna o annullare quando vuoi dall'area personale.
              </p>
            </>
          )}
        </aside>
      </section>
    </>
  );
}

function Riga({ t, v }: { t: string; v: string }) {
  return (
    <div className="flex flex-wrap justify-between gap-2 border-b border-border pb-2">
      <dt className="text-muted-foreground">{t}</dt>
      <dd className="text-right font-medium">{v}</dd>
    </div>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  type = "text",
  autoComplete,
  placeholder,
  disabled,
  error,
  onBlur,
  helper,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  autoComplete?: string;
  placeholder?: string;
  disabled?: boolean;
  error?: string;
  onBlur?: () => void;
  helper?: string;
}) {
  const errId = `${id}-error`;
  const helpId = `${id}-help`;
  const describedBy = [helper ? helpId : null, error ? errId : null].filter(Boolean).join(" ") || undefined;
  return (
    <div>
      <Label htmlFor={id} className="mb-2 block text-sm font-medium">
        {label}
      </Label>
      <Input
        id={id}
        type={type}
        value={value}
        placeholder={placeholder ?? ""}
        autoComplete={autoComplete ?? "off"}
        disabled={disabled ?? false}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={`h-12 rounded-full px-5 ${error ? "border-destructive" : ""}`}
      />
      {helper && (
        <p id={helpId} className="mt-1.5 px-1 text-sm text-muted-foreground">
          {helper}
        </p>
      )}
      {error && (
        <p id={errId} className="mt-0.5 px-1 text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

function BarraCheckout() {
  return (
    <div className="border-b border-border bg-background">
      <div className="container-km flex h-16 items-center justify-between gap-3">
        <Logo />
        <Link to="/carrello" className="text-sm font-medium text-primary hover:underline">
          Torna al carrello
        </Link>
      </div>
    </div>
  );
}
