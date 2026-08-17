import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, ShoppingBasket, User } from "lucide-react";
import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useCart } from "@/lib/cart";

const nav = [
  { to: "/cassette", label: "Cassette" },
  { to: "/produttori", label: "Produttori" },
  { to: "/come-funziona", label: "Come funziona" },
  { to: "/chi-siamo", label: "Chi siamo" },
] as const;

function CartButton() {
  const { count } = useCart();
  return (
    <Button asChild variant="ghost" size="icon" className="relative rounded-full">
      <Link to="/carrello" aria-label={`Carrello, ${count} prodotti`}>
        <ShoppingBasket className="size-5" />
        {count > 0 && (
          <span className="absolute -top-0.5 -right-0.5 flex size-5 items-center justify-center rounded-full bg-terracotta text-[11px] font-semibold text-terracotta-foreground">
            {count}
          </span>
        )}
      </Link>
    </Button>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/90 backdrop-blur">
      <div className="container-km flex h-16 items-center gap-3 md:h-20">
        <Logo />

        <nav aria-label="Navigazione principale" className="ml-8 hidden items-center gap-6 lg:flex">
          {nav.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
              activeProps={{ className: "text-primary font-semibold" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-1">
          <Button asChild variant="ghost" size="icon" className="hidden rounded-full sm:inline-flex">
            <Link to="/area-personale" aria-label="Area personale">
              <User className="size-5" />
            </Link>
          </Button>

          <CartButton />

          <Button asChild className="ml-1 hidden rounded-full sm:inline-flex">
            <Link to="/cassette">Ordina ora</Link>
          </Button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="rounded-full lg:hidden" aria-label="Apri il menu">
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[86vw] max-w-sm">
              <SheetHeader>
                <SheetTitle className="text-left">
                  <Logo />
                </SheetTitle>
              </SheetHeader>
              <nav aria-label="Navigazione mobile" className="mt-2 flex flex-col gap-1 px-4">
                {[...nav, { to: "/faq", label: "FAQ" }, { to: "/contatti", label: "Contatti" }, { to: "/area-personale", label: "Area personale" }].map((l) => (
                  <Link
                    key={l.to}
                    to={l.to}
                    onClick={() => setOpen(false)}
                    className="rounded-xl px-3 py-3 text-base font-medium transition-colors hover:bg-secondary"
                    activeProps={{ className: "bg-secondary text-primary" }}
                  >
                    {l.label}
                  </Link>
                ))}
                <Button asChild className="mt-4 w-full rounded-full">
                  <Link to="/cassette" onClick={() => setOpen(false)}>
                    Ordina ora
                  </Link>
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
