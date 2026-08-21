import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { toast } from "sonner";
import { Check, CheckCircle2, CreditCard, Wallet, Banknote, Loader2, ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import { PageHeader } from "@/components/PageHeader";
import { Logo } from "@/components/Logo";
import { COMUNI_SERVITI, comuneServito, FASCE_ORARIE, formatEuro, getFrequenza, GIORNI_CONSEGNA } from "@/data/km-zero";
import { useCart } from "@/lib/cart";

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

function Checkout() {
  const { detailed, detailedExtras, subtotal, shipping, discount, scontoAbbonamento, ricorrenti, total, totaleRicorrente, clear } = useCart();
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [ordineFatto, setOrdineFatto] = useState(false);
  const [errori, setErrori] = useState<string[]>([]);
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
    pagamento: "carta",
  });

  const set = (k: keyof Dati, v: string) => setD((prev) => ({ ...prev, [k]: v }));
  const cittaServita = comuneServito(d.citta);

  const valida = (s: number): string[] => {
    const e: string[] = [];
    if (s === 0) {
      if (!d.nome.trim()) e.push("Inserisci il nome.");
      if (!d.cognome.trim()) e.push("Inserisci il cognome.");
      if (!/^\S+@\S+\.\S+$/.test(d.email)) e.push("Inserisci un'e-mail valida.");
      if (d.telefono.trim().length < 6) e.push("Inserisci un numero di telefono valido.");
    }
    if (s === 1) {
      if (!d.indirizzo.trim()) e.push("Inserisci l'indirizzo.");
      if (!d.civico.trim()) e.push("Inserisci il numero civico.");
      if (!/^\d{5}$/.test(d.cap.trim())) e.push("Inserisci un CAP di 5 cifre.");
      if (!d.citta.trim()) e.push("Inserisci la città.");
      else if (!cittaServita) e.push(`Consegniamo solo nei comuni di ${COMUNI_SERVITI.join(" e ")}.`);
    }
    return e;
  };

  const avanti = () => {
    const e = valida(step);
    setErrori(e);
    if (e.length === 0) setStep((s) => Math.min(steps.length - 1, s + 1));
  };

  const conferma = () => {
    setLoading(true);
    // Solo interfaccia: nessuna transazione reale.
    // Struttura pronta per una futura integrazione con Stripe (createServerFn -> PaymentIntent).
    window.setTimeout(() => {
      setLoading(false);
      setOrdineFatto(true);
      clear();
      toast.success("Ordine dimostrativo confermato");
    }, 900);
  };

  if (ordineFatto) {
    return (
      <>
      <BarraCheckout />
      <div className="container-km py-20 text-center">
        <CheckCircle2 className="mx-auto size-14 text-primary" aria-hidden="true" />
        <h1 className="mt-6 text-3xl">Ordine confermato</h1>
        <p className="mx-auto mt-3 max-w-md text-muted-foreground">
          Grazie {d.nome || ""}! Questo è un ordine dimostrativo: nessun pagamento è stato elaborato. Riceverai la
          conferma via e-mail quando il servizio sarà attivo.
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

          {errori.length > 0 && (
            <div role="alert" className="mb-6 rounded-2xl border border-destructive/40 bg-destructive/10 p-4 text-sm">
              <ul className="list-inside list-disc space-y-1">
                {errori.map((e) => (
                  <li key={e}>{e}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="rounded-3xl border border-border bg-card p-6 md:p-8">
            {step === 0 && (
              <fieldset>
                <legend className="text-xl">Dati personali</legend>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <Field id="nome" label="Nome" value={d.nome} onChange={(v) => set("nome", v)} autoComplete="given-name" />
                  <Field id="cognome" label="Cognome" value={d.cognome} onChange={(v) => set("cognome", v)} autoComplete="family-name" />
                  <Field id="email" label="E-mail" type="email" value={d.email} onChange={(v) => set("email", v)} autoComplete="email" />
                  <Field id="telefono" label="Telefono" type="tel" value={d.telefono} onChange={(v) => set("telefono", v)} autoComplete="tel" />
                </div>
              </fieldset>
            )}

            {step === 1 && (
              <fieldset>
                <legend className="text-xl">Indirizzo e consegna</legend>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <Field id="indirizzo" label="Indirizzo" value={d.indirizzo} onChange={(v) => set("indirizzo", v)} autoComplete="address-line1" />
                  <Field id="civico" label="Numero civico" value={d.civico} onChange={(v) => set("civico", v)} />
                  <Field id="cap" label="CAP" value={d.cap} onChange={(v) => set("cap", v.replace(/\D/g, "").slice(0, 5))} autoComplete="postal-code" />
                  <Field id="citta" label="Città" value={d.citta} onChange={(v) => set("citta", v)} autoComplete="address-level2" />
                </div>

                {d.citta.trim() && (
                  <p className={`mt-3 text-sm ${cittaServita ? "text-primary" : "text-destructive"}`} aria-live="polite">
                    {cittaServita
                      ? "Consegniamo nel tuo comune."
                      : `Non consegniamo ancora qui. Serviamo ${COMUNI_SERVITI.join(" e ")}.`}
                  </p>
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

                <div className="mt-6 grid gap-6 sm:grid-cols-2">
                  <fieldset>
                    <legend className="mb-3 text-sm font-medium">Giorno di consegna</legend>
                    <RadioGroup value={d.giorno} onValueChange={(v) => set("giorno", v)} className="gap-2">
                      {GIORNI_CONSEGNA.map((g) => (
                        <label key={g.id} className="flex cursor-pointer items-center gap-3 rounded-2xl border border-border p-3 text-sm hover:bg-secondary/60">
                          <RadioGroupItem value={g.id} id={`g-${g.id}`} />
                          <span>{g.label}</span>
                        </label>
                      ))}
                    </RadioGroup>
                  </fieldset>
                  <fieldset>
                    <legend className="mb-3 text-sm font-medium">Fascia oraria</legend>
                    <RadioGroup value={d.fascia} onValueChange={(v) => set("fascia", v)} className="gap-2">
                      {FASCE_ORARIE.map((f) => (
                        <label key={f.id} className="flex cursor-pointer items-center gap-3 rounded-2xl border border-border p-3 text-sm hover:bg-secondary/60">
                          <RadioGroupItem value={f.id} id={`f-${f.id}`} />
                          <span>{f.label}</span>
                        </label>
                      ))}
                    </RadioGroup>
                  </fieldset>
                </div>
              </fieldset>
            )}

            {step === 2 && (
              <fieldset>
                <legend className="text-xl">Metodo di pagamento</legend>
                <RadioGroup value={d.pagamento} onValueChange={(v) => set("pagamento", v)} className="mt-6 gap-3">
                  {[
                    { id: "carta", label: "Carta di credito o debito", icon: CreditCard, nota: "Interfaccia dimostrativa, pronta per l'integrazione con Stripe." },
                    { id: "paypal", label: "PayPal", icon: Wallet, nota: "Reindirizzamento simulato." },
                    { id: "consegna", label: "Pagamento alla consegna", icon: Banknote, nota: "Opzione configurabile in base alla zona." },
                  ].map((p) => (
                    <label
                      key={p.id}
                      className="flex cursor-pointer items-start gap-3 rounded-2xl border border-border p-4 hover:bg-secondary/60"
                    >
                      <RadioGroupItem value={p.id} id={`p-${p.id}`} className="mt-1" />
                      <p.icon className="mt-0.5 size-5 text-primary" aria-hidden="true" />
                      <span>
                        <span className="block font-medium">{p.label}</span>
                        <span className="block text-sm text-muted-foreground">{p.nota}</span>
                      </span>
                    </label>
                  ))}
                </RadioGroup>

                {d.pagamento === "carta" && (
                  <div className="mt-6 grid gap-4 rounded-2xl bg-secondary/50 p-5 sm:grid-cols-2">
                    <Field id="carta-numero" label="Numero carta" value="" onChange={() => {}} placeholder="0000 0000 0000 0000" disabled />
                    <Field id="carta-scadenza" label="Scadenza" value="" onChange={() => {}} placeholder="MM/AA" disabled />
                    <p className="text-xs text-muted-foreground sm:col-span-2">
                      Campi disattivati: in questa versione non viene elaborata alcuna transazione reale.
                    </p>
                  </div>
                )}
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

                <Button
                  size="lg"
                  className="mt-8 h-13 w-full rounded-full text-base"
                  onClick={conferma}
                  disabled={loading}
                >
                  {loading && <Loader2 className="mr-2 size-4 animate-spin" aria-hidden="true" />}
                  Conferma ordine
                </Button>
                <p className="mt-3 text-center text-xs text-muted-foreground">
                  Checkout dimostrativo: nessun pagamento verrà addebitato.
                </p>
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
                <Button className="rounded-full" onClick={avanti}>
                  Continua <ArrowRight className="ml-2 size-4" aria-hidden="true" />
                </Button>
              )}
            </div>
          </div>
        </div>

        <aside className="h-fit rounded-3xl border border-border bg-card p-6 shadow-[var(--shadow-card)] lg:sticky lg:top-24">
          <h2 className="text-lg">Il tuo ordine</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {detailed.map(({ item, cassetta }) => (
              <li key={item.slug} className="flex items-center gap-3">
                <img src={cassetta.immagine} alt="" loading="lazy" width={100} height={100} className="size-12 rounded-xl object-cover" />
                <span className="flex-1">
                  {cassetta.nome} × {item.qty}
                  <span className="block text-xs text-muted-foreground">
                    Consegna {getFrequenza(item.frequenza).breve}
                  </span>
                </span>
                <span className="font-medium">{formatEuro(cassetta.prezzo * item.qty)}</span>
              </li>
            ))}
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
              <div className="flex justify-between text-terracotta">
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
            <span className="font-semibold">Paghi oggi</span>
            <span className="text-2xl font-semibold text-primary">{formatEuro(total)}</span>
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
                nelle 24 ore precedenti. Puoi saltare, spostare o annullare quando vuoi dall'area personale.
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
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  autoComplete?: string;
  placeholder?: string;
  disabled?: boolean;
}) {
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
        className="h-12 rounded-full px-5"
      />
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
