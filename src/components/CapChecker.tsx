import { useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, MapPin } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CAP_SERVITI } from "@/data/km-zero";

type Esito = null | { ok: true; comune: string } | { ok: false };

export function CapChecker({ compact = false }: { compact?: boolean }) {
  const [cap, setCap] = useState("");
  const [loading, setLoading] = useState(false);
  const [esito, setEsito] = useState<Esito>(null);
  const [email, setEmail] = useState("");
  const [iscritto, setIscritto] = useState(false);

  const verifica = (e: FormEvent) => {
    e.preventDefault();
    if (!/^\d{5}$/.test(cap.trim())) {
      toast.error("Inserisci un CAP valido di 5 cifre.");
      return;
    }
    setLoading(true);
    setIscritto(false);
    // Verifica simulata lato frontend.
    window.setTimeout(() => {
      const trovato = CAP_SERVITI.find((c) => c.cap === cap.trim());
      setEsito(trovato ? { ok: true, comune: trovato.comune } : { ok: false });
      setLoading(false);
    }, 500);
  };

  return (
    <div className={compact ? "" : "rounded-3xl border border-border bg-card p-6 shadow-[var(--shadow-card)] md:p-8"}>
      <form onSubmit={verifica} className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <div className="flex-1">
          <Label htmlFor="cap" className="mb-2 block text-sm font-medium">
            Il tuo CAP
          </Label>
          <Input
            id="cap"
            inputMode="numeric"
            autoComplete="postal-code"
            placeholder="Es. 66054"
            value={cap}
            maxLength={5}
            onChange={(e) => setCap(e.target.value.replace(/\D/g, ""))}
            className="h-12 rounded-full bg-background px-5 text-base"
          />
        </div>
        <Button type="submit" disabled={loading} className="h-12 rounded-full px-6 text-base">
          {loading ? <Loader2 className="mr-2 size-4 animate-spin" aria-hidden="true" /> : <MapPin className="mr-2 size-4" aria-hidden="true" />}
          Verifica copertura
        </Button>
      </form>

      <div aria-live="polite" className="mt-4">
        {esito?.ok && (
          <div className="flex items-start gap-3 rounded-2xl bg-secondary p-4">
            <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
            <p className="text-sm">
              <span className="font-semibold">Ottima notizia! Consegniamo nella tua zona.</span>
              <br />
              <span className="text-muted-foreground">Zona di consegna: {esito.comune}.</span>
            </p>
          </div>
        )}

        {esito && !esito.ok && (
          <div className="rounded-2xl border border-terracotta/30 bg-terracotta/10 p-4">
            <p className="text-sm">
              <span className="font-semibold">Non siamo ancora arrivati qui.</span> Lasciaci la tua e-mail e ti
              avviseremo appena il servizio sarà disponibile.
            </p>
            {iscritto ? (
              <p className="mt-3 text-sm font-medium text-primary">
                Grazie! Ti scriveremo appena arriviamo nella tua zona.
              </p>
            ) : (
              <form
                className="mt-3 flex flex-col gap-2 sm:flex-row"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!/^\S+@\S+\.\S+$/.test(email)) {
                    toast.error("Inserisci un indirizzo e-mail valido.");
                    return;
                  }
                  setIscritto(true);
                }}
              >
                <Label htmlFor="cap-email" className="sr-only">
                  Indirizzo e-mail
                </Label>
                <Input
                  id="cap-email"
                  type="email"
                  placeholder="La tua e-mail"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-11 flex-1 rounded-full bg-background px-5"
                />
                <Button type="submit" variant="secondary" className="h-11 rounded-full px-5">
                  Avvisami
                </Button>
              </form>
            )}
          </div>
        )}
      </div>

      <p className="mt-4 text-xs text-muted-foreground">
        Verifica dimostrativa. CAP attualmente serviti: {CAP_SERVITI.map((c) => `${c.cap} ${c.comune}`).join(" · ")}.
      </p>
    </div>
  );
}
