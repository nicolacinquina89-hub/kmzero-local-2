import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

/**
 * Barra d'azione fissa in basso, solo mobile (<md).
 * Compare quando l'utente ha superato la prima schermata e si nasconde
 * vicino al footer, così da non coprirne i link.
 * `to` che inizia con "#" fa scroll nella pagina; altrimenti è un Link di rotta.
 */
export function StickyMobileCta({
  to,
  label,
  showAfter = 460,
}: {
  to: string;
  label: string;
  showAfter?: number;
}) {
  const [visible, setVisible] = useState(false);
  const isHash = to.startsWith("#");

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const nearBottom = y + window.innerHeight >= document.documentElement.scrollHeight - 180;
      setVisible(y > showAfter && !nearBottom);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [showAfter]);

  const buttonClass =
    "h-12 w-full rounded-full border-2 border-mkt-sun-deep !bg-mkt-sun !text-mkt-ink shadow-[var(--shadow-card)] hover:!bg-[#ffc02f]";

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-mkt-sun-deep/25 bg-background/95 px-4 pt-3 backdrop-blur transition-transform duration-300 md:hidden ${
        visible ? "translate-y-0" : "pointer-events-none translate-y-full"
      }`}
      style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
      aria-hidden={!visible}
    >
      <Button asChild className={buttonClass}>
        {isHash ? <a href={to}>{label}</a> : <Link to={to}>{label}</Link>}
      </Button>
    </div>
  );
}
