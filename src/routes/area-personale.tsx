import { createFileRoute, Link } from "@tanstack/react-router";
import { toast } from "sonner";
import { CalendarClock, MapPin, Package, RefreshCw, Salad, User } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cassette, formatEuro } from "@/data/km-zero";
import { useCart } from "@/lib/cart";

export const Route = createFileRoute("/area-personale")({
  head: () => ({
    meta: [
      { title: "Area personale | KM Zero" },
      { name: "description", content: "Dati, indirizzi, ordini e preferenze alimentari del tuo account KM Zero." },
      { property: "og:title", content: "Area personale | KM Zero" },
      { property: "og:description", content: "Gestisci dati, indirizzi e ordini del tuo account KM Zero." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AreaPersonale,
});

const ordini = [
  { id: "KMZ-0007", data: "12 agosto", stato: "Consegnato", cassetta: "classica", qty: 1 },
  { id: "KMZ-0006", data: "5 agosto", stato: "Consegnato", cassetta: "famiglia", qty: 1 },
  { id: "KMZ-0008", data: "19 agosto", stato: "In preparazione", cassetta: "piccola", qty: 2 },
];

function AreaPersonale() {
  const { add } = useCart();

  return (
    <>
      <PageHeader
        eyebrow="Interfaccia dimostrativa"
        title="La tua area personale"
        subtitle="Questa sezione mostra come funzionerà l'account cliente. I dati visualizzati sono di esempio e non sono collegati a un sistema di accesso reale."
      />

      <section className="container-km py-10 md:py-14">
        <Tabs defaultValue="ordini">
          <TabsList className="flex h-auto w-full flex-wrap justify-start gap-1 rounded-full bg-secondary p-1">
            <TabsTrigger value="ordini" className="rounded-full px-4 py-2">Ordini</TabsTrigger>
            <TabsTrigger value="dati" className="rounded-full px-4 py-2">Dati personali</TabsTrigger>
            <TabsTrigger value="indirizzi" className="rounded-full px-4 py-2">Indirizzi</TabsTrigger>
            <TabsTrigger value="preferenze" className="rounded-full px-4 py-2">Preferenze</TabsTrigger>
            <TabsTrigger value="abbonamento" className="rounded-full px-4 py-2">Abbonamento</TabsTrigger>
          </TabsList>

          <TabsContent value="ordini" className="mt-8 space-y-4">
            {ordini.map((o) => {
              const c = cassette.find((x) => x.slug === o.cassetta)!;
              return (
                <article key={o.id} className="flex flex-wrap items-center gap-4 rounded-3xl border border-border bg-card p-5">
                  <img src={c.immagine} alt="" loading="lazy" width={100} height={100} className="size-16 rounded-2xl object-cover" />
                  <div className="min-w-40 flex-1">
                    <p className="flex items-center gap-2 font-medium">
                      <Package className="size-4 text-primary" aria-hidden="true" />
                      Ordine {o.id}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {o.data} · {c.nome} × {o.qty} · {formatEuro(c.prezzo * o.qty)}
                    </p>
                  </div>
                  <Badge variant={o.stato === "Consegnato" ? "secondary" : "default"} className="rounded-full">
                    {o.stato}
                  </Badge>
                  <Button
                    variant="outline"
                    className="rounded-full"
                    onClick={() => {
                      add(c.slug, o.qty);
                      toast.success(`${c.nome} aggiunta di nuovo al carrello`);
                    }}
                  >
                    <RefreshCw className="mr-2 size-4" aria-hidden="true" />
                    Riordina
                  </Button>
                </article>
              );
            })}
            <p className="text-sm text-muted-foreground">Ordini di esempio: da collegare allo storico reale.</p>
          </TabsContent>

          <TabsContent value="dati" className="mt-8">
            <div className="grid max-w-2xl gap-4 rounded-3xl border border-border bg-card p-6 sm:grid-cols-2">
              {[
                { id: "ap-nome", l: "Nome", v: "Giulia" },
                { id: "ap-cognome", l: "Cognome", v: "Esempio" },
                { id: "ap-email", l: "E-mail", v: "giulia@esempio.it" },
                { id: "ap-tel", l: "Telefono", v: "+39 000 0000000" },
              ].map((f) => (
                <div key={f.id}>
                  <Label htmlFor={f.id} className="mb-2 block text-sm font-medium">{f.l}</Label>
                  <Input id={f.id} defaultValue={f.v} className="h-12 rounded-full px-5" />
                </div>
              ))}
              <Button className="mt-2 rounded-full sm:col-span-2 sm:w-fit" onClick={() => toast.success("Dati salvati (dimostrativo)")}>
                <User className="mr-2 size-4" aria-hidden="true" /> Salva modifiche
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="indirizzi" className="mt-8 grid gap-4 md:grid-cols-2">
            {[
              { t: "Casa", v: "Via Esempio 10, 66054 Vasto" },
              { t: "Ufficio", v: "Corso Esempio 2, 66050 San Salvo" },
            ].map((a) => (
              <article key={a.t} className="rounded-3xl border border-border bg-card p-6">
                <p className="flex items-center gap-2 font-medium">
                  <MapPin className="size-4 text-terracotta" aria-hidden="true" /> {a.t}
                </p>
                <p className="mt-2 text-sm text-muted-foreground">{a.v}</p>
                <div className="mt-4 flex gap-2">
                  <Button variant="outline" size="sm" className="rounded-full">Modifica</Button>
                  <Button variant="ghost" size="sm" className="rounded-full text-muted-foreground">Elimina</Button>
                </div>
              </article>
            ))}
          </TabsContent>

          <TabsContent value="preferenze" className="mt-8">
            <div className="max-w-2xl rounded-3xl border border-border bg-card p-6">
              <p className="flex items-center gap-2 font-medium">
                <Salad className="size-4 text-primary" aria-hidden="true" /> Preferenze alimentari
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                Indica fino a due prodotti che preferisci non ricevere. Li sostituiamo quando è disponibile
                un'alternativa equivalente.
              </p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <Input placeholder="Prodotto non gradito 1" aria-label="Prodotto non gradito 1" className="h-12 rounded-full px-5" />
                <Input placeholder="Prodotto non gradito 2" aria-label="Prodotto non gradito 2" className="h-12 rounded-full px-5" />
              </div>
              <Button className="mt-4 rounded-full" onClick={() => toast.success("Preferenze salvate (dimostrativo)")}>
                Salva preferenze
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="abbonamento" className="mt-8">
            <div className="max-w-2xl rounded-3xl border border-border bg-card p-7">
              <p className="flex items-center gap-2 font-medium">
                <CalendarClock className="size-4 text-terracotta" aria-hidden="true" /> Consegna ricorrente
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                Interfaccia dimostrativa: da qui gestirai la tua consegna settimanale o quindicinale — saltare una
                settimana, spostare il giorno, cambiare formato o annullare, senza vincoli.
              </p>
              <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
                {["Cadenza: ogni settimana", "Prossima consegna: mercoledì, 9:00 – 13:00", "Cassetta Classica × 1"].map(
                  (v) => (
                    <li key={v}>· {v}</li>
                  ),
                )}
              </ul>
              <div className="mt-5 flex flex-wrap gap-2">
                <Button variant="secondary" className="rounded-full" disabled>
                  Salta la prossima consegna
                </Button>
                <Button variant="outline" className="rounded-full" disabled>
                  Annulla la ricorrenza
                </Button>
              </div>
              <p className="mt-3 text-xs text-muted-foreground">Dati dimostrativi, da collegare a un backend.</p>
            </div>
          </TabsContent>

        </Tabs>

        <div className="mt-10">
          <Button asChild variant="outline" className="rounded-full bg-card">
            <Link to="/cassette">Ordina una nuova cassetta</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
