import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export const Route = createFileRoute("/contatti")({
  head: () => ({
    meta: [
      { title: "Contatta KM Zero — Vasto e San Salvo" },
      {
        name: "description",
        content: "Scrivi a KM Zero per informazioni su ordini, consegne a Vasto e San Salvo o per proporti come produttore locale.",
      },
      { property: "og:title", content: "Contatti | KM Zero" },
      { property: "og:description", content: "Domande su ordini e consegne? Scrivici, rispondiamo entro un giorno lavorativo." },
    ],
  }),
  component: Contatti,
});

function Contatti() {
  const [inviato, setInviato] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ nome: "", email: "", messaggio: "" });

  return (
    <>
      <PageHeader
        eyebrow="Contatti"
        title="Parliamone"
        subtitle="Hai una domanda su un ordine, sulla consegna o vuoi proporci la tua azienda agricola? Scrivici."
      />

      <section className="container-km grid gap-10 py-10 lg:grid-cols-[1.4fr_1fr] lg:py-14">
        <div className="rounded-3xl border border-border bg-card p-6 md:p-8">
          {inviato ? (
            <div role="status">
              <h2 className="text-2xl">Messaggio inviato</h2>
              <p className="mt-3 text-muted-foreground">
                Grazie! Ti risponderemo entro un giorno lavorativo. (Invio dimostrativo: nessuna e-mail viene
                effettivamente recapitata.)
              </p>
              <Button className="mt-6 rounded-full" onClick={() => setInviato(false)}>
                Scrivi un altro messaggio
              </Button>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!form.nome.trim()) {
                  toast.error("Inserisci il tuo nome.");
                  return;
                }
                if (!/^\S+@\S+\.\S+$/.test(form.email)) {
                  toast.error("Inserisci un'e-mail valida.");
                  return;
                }
                if (form.messaggio.trim().length < 10) {
                  toast.error("Scrivi un messaggio di almeno 10 caratteri.");
                  return;
                }
                setLoading(true);
                window.setTimeout(() => {
                  setLoading(false);
                  setInviato(true);
                }, 700);
              }}
            >
              <h2 className="text-2xl">Scrivici</h2>
              <div className="mt-6 space-y-4">
                <div>
                  <Label htmlFor="c-nome" className="mb-2 block text-sm font-medium">Nome</Label>
                  <Input id="c-nome" value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })} className="h-12 rounded-full px-5" />
                </div>
                <div>
                  <Label htmlFor="c-email" className="mb-2 block text-sm font-medium">E-mail</Label>
                  <Input id="c-email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="h-12 rounded-full px-5" />
                </div>
                <div>
                  <Label htmlFor="c-msg" className="mb-2 block text-sm font-medium">Messaggio</Label>
                  <Textarea id="c-msg" value={form.messaggio} onChange={(e) => setForm({ ...form, messaggio: e.target.value })} className="min-h-32 rounded-2xl" />
                </div>
              </div>
              <Button type="submit" size="lg" disabled={loading} className="mt-6 h-13 rounded-full px-7 text-base">
                {loading ? "Invio in corso…" : "Invia messaggio"}
              </Button>
            </form>
          )}
        </div>

        <aside className="space-y-4">
          {[
            { icon: Mail, t: "E-mail", v: "info@kmzero.example (recapito dimostrativo)" },
            { icon: Phone, t: "Telefono", v: "+39 000 0000000 (recapito dimostrativo)" },
            { icon: MessageCircle, t: "Orari assistenza", v: "Lun-Ven 9:00-18:00" },
            { icon: MapPin, t: "Zone servite", v: "Vasto (66054) e San Salvo (66050)" },
          ].map((c) => (
            <div key={c.t} className="flex gap-4 rounded-3xl border border-border bg-card p-5">
              <c.icon className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <p className="font-medium">{c.t}</p>
                <p className="text-sm text-muted-foreground">{c.v}</p>
              </div>
            </div>
          ))}
          <p className="text-xs text-muted-foreground">
            Sostituire i recapiti con quelli reali prima della pubblicazione.
          </p>
        </aside>
      </section>
    </>
  );
}
