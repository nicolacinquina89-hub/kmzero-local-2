import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ShoppingBasket, User, MapPin, Menu } from "lucide-react";
import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import { useCart } from "@/lib/cart";
import { COMUNI_SERVITI, CONFIG_ORDINE } from "@/data/km-zero";

const nav = [
  { to: "/cassette", label: "Cassette" },
  { to: "/produttori", label: "Produttori" },
  { to: "/come-funziona", label: "Come funziona" },
  { to: "/chi-siamo", label: "Chi siamo" },
  { to: "/faq", label: "FAQ" },
  { to: "/contatti", label: "Contatti" },
] as const;

function CartButton() {
  const { count } = useCart();
  return (
    <Button asChild variant="ghost" className="relative h-11 rounded-full px-3">
      <Link to="/carrello" aria-label={`Carrello, ${count} prodotti`}>
        <ShoppingBasket className="size-5" />
        <span className="hidden text-sm font-medium lg:inline">Carrello</span>
        {count > 0 && (
          <span className="absolute top-0 right-0 flex size-5 items-center justify-center rounded-full bg-terracotta text-[11px] font-semibold text-terracotta-foreground">
            {count}
          </span>
        )}
      </Link>
    </Button>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/95 backdrop-blur">
      <div
        className={`overflow-hidden bg-primary text-primary-foreground transition-all duration-300 ${
          scrolled ? "max-h-0 opacity-0" : "max-h-16 opacity-100"
        }`}
      >
        <p className="container-km flex items-center justify-center gap-2 py-2 text-center text-xs sm:text-sm">
          <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
          <span>
            Consegniamo a {COMUNI_SERVITI.join(" e ")} · Ordina entro {CONFIG_ORDINE.labelScadenza} per la prossima
            consegna
          </span>
        </p>
      </div>

      <div
        className={`container-km flex items-center gap-2 transition-all duration-300 ${
          scrolled ? "h-14" : "h-16 md:h-20"
        }`}
      >
        <Logo />

        <nav
          aria-label="Navigazione principale"
          className="ml-4 hidden flex-1 items-center gap-3 overflow-x-auto md:flex lg:ml-8 lg:gap-6"
        >
          {nav.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="shrink-0 text-sm font-medium text-foreground/80 transition-colors hover:text-primary lg:text-base"
              activeProps={{ className: "text-primary font-semibold" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex flex-1 md:hidden" aria-hidden="true" />

        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="h-11 w-11 rounded-full md:hidden"
              aria-label="Apri menu"
            >
              <Menu className="size-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-3/4 max-w-xs">
            <SheetHeader>
              <SheetTitle className="text-left font-heading text-xl">Menu</SheetTitle>
            </SheetHeader>
            <nav aria-label="Navigazione mobile" className="mt-8 flex flex-col gap-2">
              {nav.map((l) => (
                <SheetClose asChild key={l.to}>
                  <Link
                    to={l.to}
                    className="rounded-xl px-3 py-3 text-base font-medium text-foreground/80 transition-colors hover:bg-muted hover:text-primary"
                    activeProps={{ className: "bg-primary/10 text-primary font-semibold" }}
                  >
                    {l.label}
                  </Link>
                </SheetClose>
              ))}
              <SheetClose asChild>
                <Button asChild className="mt-4 h-12 w-full rounded-full">
                  <Link to="/cassette">Ordina ora</Link>
                </Button>
              </SheetClose>
            </nav>
          </SheetContent>
        </Sheet>

        <div className="flex items-center gap-1">
          <Button asChild variant="ghost" className="hidden h-11 rounded-full px-3 sm:inline-flex">
            <Link to="/area-personale" aria-label="Area personale">
              <User className="size-5" />
              <span className="hidden text-sm font-medium lg:inline">Area personale</span>
            </Link>
          </Button>

          <CartButton />

          <Button asChild className="ml-1 hidden h-11 rounded-full md:inline-flex">
            <Link to="/cassette">Ordina ora</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
