import { FAMIGLIE_SERVITE_BASE } from "@/data/km-zero";

/**
 * Contatore "famiglie servite".
 *
 * Il numero mostrato = FAMIGLIE_SERVITE_BASE (valore reale impostato a mano)
 * + gli abbonamenti confermati su QUESTO dispositivo (localStorage).
 * Senza backend non esiste un conteggio globale condiviso: la base è l'àncora
 * reale, l'incremento locale è un best-effort. Per un contatore live e globale
 * va sostituito con una lettura/scrittura su un endpoint lato server.
 */
const STORAGE_KEY = "kmzero-famiglie-v1";

function leggiLocali(): number {
  if (typeof window === "undefined") return 0;
  const raw = window.localStorage.getItem(STORAGE_KEY);
  const n = raw ? Number(raw) : 0;
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : 0;
}

/** Totale famiglie servite da mostrare (base reale + abbonamenti locali). */
export function famiglieServite(): number {
  return FAMIGLIE_SERVITE_BASE + leggiLocali();
}

/** Registra un nuovo abbonamento confermato e restituisce il totale aggiornato. */
export function registraAbbonamento(): number {
  if (typeof window === "undefined") return FAMIGLIE_SERVITE_BASE;
  const next = leggiLocali() + 1;
  try {
    window.localStorage.setItem(STORAGE_KEY, String(next));
  } catch {
    /* storage non disponibile: ignoriamo, resta il valore di base */
  }
  return FAMIGLIE_SERVITE_BASE + next;
}
