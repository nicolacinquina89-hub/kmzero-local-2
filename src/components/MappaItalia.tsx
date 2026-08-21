import mappaItaliaAsset from "@/assets/mappa-italia.png.asset.json";

/**
 * Mappa dell'Italia: mostra l'avanzamento della copertura nazionale.
 * Oggi serviamo Vasto e San Salvo; l'obiettivo è espandersi un territorio alla volta.
 */
export function MappaItalia() {
  return (
    <div className="rounded-[2rem] border border-border bg-card p-6 shadow-[var(--shadow-card)] md:p-8">
      <div className="grid items-center gap-8 md:grid-cols-[minmax(0,220px)_1fr]">
        <img
          src={mappaItaliaAsset.url}
          alt="Mappa stilizzata dell'Italia con l'area attualmente servita"
          loading="lazy"
          width={220}
          height={286}
          className="mx-auto w-full max-w-[220px]"
        />

        <div className="space-y-4">
          <h2 className="text-2xl md:text-3xl">Work in Progress</h2>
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
