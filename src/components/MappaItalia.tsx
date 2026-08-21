/**
 * Mappa stilizzata dell'Italia: mostra le zone servite oggi (Vasto e San Salvo)
 * e l'avanzamento della copertura nazionale.
 */
export function MappaItalia() {
  return (
    <div className="rounded-[2rem] border border-border bg-card p-6 shadow-[var(--shadow-card)] md:p-8">
      <div className="grid items-center gap-8 md:grid-cols-[minmax(0,220px)_1fr]">
        <svg
          viewBox="0 0 200 260"
          role="img"
          aria-label="Mappa dell'Italia con evidenziata l'area servita tra Vasto e San Salvo, in Abruzzo"
          className="mx-auto w-full max-w-[220px]"
        >
          <g fill="var(--color-muted)" stroke="var(--color-border)" strokeWidth="1.5" strokeLinejoin="round">
            <path d="M40,55 L70,32 L100,38 L128,26 L152,42 L148,62 L126,66 L118,88 L134,108 L152,140 L170,168 L186,182 L178,196 L158,186 L150,206 L132,214 L118,198 L104,178 L92,156 L74,138 L58,120 L46,96 L34,74 Z" />
            <path d="M104,222 L138,218 L128,240 Z" />
            <path d="M28,140 L44,138 L46,172 L30,174 Z" />
          </g>
          <circle cx="140" cy="116" r="16" fill="var(--color-terracotta)" opacity="0.18" />
          <circle cx="140" cy="116" r="5" fill="var(--color-terracotta)" />
          <text x="150" y="112" fontSize="9" fill="var(--color-foreground)">
            Vasto
          </text>
          <text x="150" y="124" fontSize="9" fill="var(--color-foreground)">
            San Salvo
          </text>
        </svg>

        <div className="space-y-4">
          <h2 className="text-2xl md:text-3xl">Oggi consegniamo a Vasto e San Salvo</h2>
          <p className="text-muted-foreground">
            Siamo appena partiti. L'obiettivo è portare la spesa dei produttori locali in tutta Italia, un territorio
            alla volta, mantenendo lo stesso rapporto diretto con chi coltiva.
          </p>

          <div>
            <div className="flex items-baseline justify-between text-sm">
              <span className="font-medium">Copertura Italia — Work in Progress</span>
              <span className="font-semibold text-terracotta">0,1%</span>
            </div>
            <div
              className="mt-2 h-3 w-full overflow-hidden rounded-full bg-muted"
              role="progressbar"
              aria-valuenow={0.1}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Copertura del territorio italiano"
            >
              <div className="h-full rounded-full bg-terracotta" style={{ width: "0.8%", minWidth: "6px" }} />
            </div>
            <p className="mt-2 text-xs text-muted-foreground">2 comuni serviti su circa 7.900 comuni italiani.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
