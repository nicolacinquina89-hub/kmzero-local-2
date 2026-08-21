import { FREQUENZE, type FrequenzaId } from "@/data/km-zero";

/** Selettore frequenza condiviso tra pagina prodotto e carrello. */
export function FrequenzaSelector({
  value,
  onChange,
  idPrefix = "freq",
}: {
  value: FrequenzaId;
  onChange: (id: FrequenzaId) => void;
  idPrefix?: string;
}) {
  return (
    <fieldset>
      <legend className="text-sm font-semibold">Ogni quanto la vuoi ricevere?</legend>
      <div className="mt-3 grid gap-2 sm:grid-cols-3">
        {FREQUENZE.map((f) => {
          const attiva = value === f.id;
          return (
            <button
              key={f.id}
              type="button"
              id={`${idPrefix}-${f.id}`}
              aria-pressed={attiva}
              onClick={() => onChange(f.id)}
              className={`min-h-11 rounded-xl border px-3 py-3 text-left text-sm transition-colors ${
                attiva
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card hover:border-primary/50"
              }`}
            >
              <span className="block font-medium">{f.label}</span>
              <span className={`block text-xs ${attiva ? "text-primary-foreground/80" : "text-muted-foreground"}`}>
                {f.sconto > 0 ? `−${Math.round(f.sconto * 100)}% dalla seconda` : "Nessun rinnovo"}
              </span>
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
