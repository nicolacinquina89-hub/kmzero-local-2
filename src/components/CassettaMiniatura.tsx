import { Salad } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Segnaposto on-world della cassetta dove non c'è una foto reale: una
 * piastrella di legno con l'icona del raccolto. Dimensione via className.
 */
export function CassettaMiniatura({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "flex shrink-0 items-center justify-center rounded-2xl border-2 border-mkt-wood-deep bg-mkt-wood text-cream shadow-[var(--shadow-soft)]",
        className,
      )}
    >
      <Salad className="h-1/2 w-1/2" />
    </div>
  );
}
