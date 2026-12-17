import { Link } from "@tanstack/react-router";
import { CreditCard, Truck } from "lucide-react";
import { LogoMark } from "@/components/Logo";

const colonne = [
  {
    titolo: "Acquista",
    voci: [
      { to: "/cassette", label: "Cassette" },
      { to: "/produttori", label: "Produttori" },
      { to: "/come-funziona", label: "Come funziona" },
    ],
  },
  {
    titolo: "Assistenza",
    voci: [
      { to: "/faq", label: "FAQ" },
      { to: "/contatti", label: "Contatti" },
      { to: "/area-personale", label: "Area personale" },
    ],
  },
  {
    titolo: "Legale",
    voci: [
      { to: "/privacy", label: "Privacy Policy" },
      { to: "/cookie", label: "Cookie Policy" },
      { to: "/termini", label: "Termini e condizioni" },
    ],
  },
] as const;

export function Footer() {
  return (
    <footer className="relative mt-24 bg-primary text-primary-foreground">
      <div className="mkt-valance" aria-hidden="true" />
      <div className="container-km grid gap-10 py-14 md:grid-cols-4">
        <div>
          <LogoMark />
          <p className="mt-2 font-hand text-2xl leading-none text-primary-foreground">Il buono di qui, a casa tua.</p>
          <p className="mt-4 max-w-xs text-sm text-primary-foreground/70">
            Il mercato digitale dei produttori locali di Vasto e San Salvo.
          </p>
        </div>

        {colonne.map((c) => (
          <nav key={c.titolo} aria-label={c.titolo}>
            <h3 className="text-sm font-semibold tracking-wide uppercase">{c.titolo}</h3>
            <ul className="mt-4 space-y-2.5">
              {c.voci.map((v) => (
                <li key={v.to}>
                  <Link
                    to={v.to}
                    className="text-sm text-primary-foreground/80 transition-colors hover:text-primary-foreground hover:underline"
                  >
                    {v.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="border-t border-primary-foreground/15">
        <div className="container-km flex flex-col gap-5 py-6 md:flex-row md:items-center md:justify-between">
          <p className="flex items-center gap-2 text-sm text-primary-foreground/80">
            <Truck className="size-4 shrink-0" aria-hidden="true" />
            Servizio attualmente disponibile a Vasto e San Salvo.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <span className="flex items-center gap-2 text-sm text-primary-foreground/80">
              <CreditCard className="size-4" aria-hidden="true" />
              Carta · PayPal · Contanti alla consegna
            </span>
          </div>
        </div>
        <div className="container-km pb-8 text-xs text-primary-foreground/60">
          © {new Date().getFullYear()} KM Zero — Il buono di qui, a casa tua.
        </div>
      </div>
    </footer>
  );
}
