import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { MapPin, Sprout, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cassette, getProduttore } from "@/data/km-zero";

export const Route = createFileRoute("/produttori/$slug")({
  loader: ({ params }) => {
    const produttore = getProduttore(params.slug);
    if (!produttore) throw notFound();
    return { produttore };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Produttore non disponibile | KM Zero" }, { name: "robots", content: "noindex" }] };
    }
    const p = loaderData.produttore;
    const descr = `${p.azienda} a ${p.comune}. ${p.storiaBreve}`;
    return {
      meta: [
        { title: `${p.azienda} — produttore locale a ${p.comune} | KM Zero` },
        { name: "description", content: descr },
        { property: "og:title", content: `${p.azienda} | KM Zero` },
        { property: "og:description", content: descr },
      ],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: p.azienda,
            description: p.storiaBreve,
            address: { "@type": "PostalAddress", addressLocality: p.comune, addressRegion: "Abruzzo", addressCountry: "IT" },
          }),
        },
      ],
    };
  },
  component: DettaglioProduttore,
});

function DettaglioProduttore() {
  const { produttore: p } = Route.useLoaderData();
  const cassetteConProdotti = cassette.filter((c) => c.produttori.includes(p.slug));

  return (
    <>
      <div className="container-km pt-6">
        <nav aria-label="Percorso" className="text-sm text-muted-foreground">
          <Link to="/" className="hover:text-primary">Home</Link>
          <span className="mx-2">/</span>
          <Link to="/produttori" className="hover:text-primary">Produttori</Link>
          <span className="mx-2">/</span>
          <span className="text-foreground">{p.azienda}</span>
        </nav>
      </div>

      <section className="container-km grid gap-10 py-8 lg:grid-cols-2 lg:py-12">
        {p.immagine.startsWith("/__l5e") ? (
          <div className="mkt-crate flex aspect-[4/3] w-full flex-col items-center justify-center gap-4 p-8">
            <span className="mkt-plate px-5 py-2.5 text-center text-base">{p.azienda}</span>
            <span className="mkt-tag text-sm">
              <MapPin className="size-4 text-mkt-red" aria-hidden="true" />
              {p.comune}
            </span>
          </div>
        ) : (
          <img
            src={p.immagine}
            alt={`${p.produttore} dell'azienda ${p.azienda} a ${p.comune}`}
            width={1200}
            height={900}
            className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-[var(--shadow-card)]"
          />
        )}
        <div>
          <h1 className="text-3xl md:text-4xl">{p.azienda}</h1>
          <p className="mt-2 text-lg text-muted-foreground">{p.produttore}</p>
          <p className="mt-4 flex items-center gap-2 text-sm">
            <MapPin className="size-4 text-terracotta" aria-hidden="true" />
            {p.comune}
          </p>

          <div className="mt-6 space-y-3 text-muted-foreground">
            {p.storia.map((par, i) => (
              <p key={i}>{par}</p>
            ))}
          </div>

          <h2 className="mt-8 text-lg">Cosa coltiva</h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {p.prodotti.map((pr) => (
              <li key={pr}>
                <Badge variant="secondary" className="rounded-full font-normal">
                  {pr}
                </Badge>
              </li>
            ))}
          </ul>

          {p.metodo && (
            <p className="mt-6 flex gap-3 rounded-3xl bg-secondary/60 p-5 text-sm">
              <Sprout className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
              <span>
                <span className="font-medium">Metodo di produzione dichiarato: </span>
                {p.metodo}. Indichiamo solo le informazioni verificate direttamente con il produttore; non sono
                dichiarate certificazioni.
              </span>
            </p>
          )}
        </div>
      </section>

      <section className="border-t border-border bg-secondary/40 py-12">
        <div className="container-km">
          <h2 className="flex items-center gap-2 text-2xl md:text-3xl">
            <Package className="size-6 text-terracotta" aria-hidden="true" />
            Dove trovi i suoi prodotti
          </h2>
          <div className="mt-6 flex flex-wrap gap-3">
            {cassetteConProdotti.map((c) => (
              <Button key={c.slug} asChild variant="outline" className="rounded-full bg-card">
                <Link to="/cassette/$slug" params={{ slug: c.slug }}>
                  {c.nome}
                </Link>
              </Button>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
