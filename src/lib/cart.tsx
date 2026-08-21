import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import {
  cassette,
  DELIVERY_FEE,
  FREE_SHIPPING_THRESHOLD,
  getExtra,
  getFrequenza,
  PROMO_CODES,
  type Extra,
  type Cassetta,
  type FrequenzaId,
} from "@/data/km-zero";

export type CartItem = {
  slug: string;
  qty: number;
  esclusi?: string[] | undefined;
  frequenza: FrequenzaId;
};

export type ExtraItem = { id: string; qty: number };

type CartContextValue = {
  items: CartItem[];
  extras: ExtraItem[];
  detailedExtras: { item: ExtraItem; extra: Extra }[];
  extrasTotal: number;
  detailed: { item: CartItem; cassetta: Cassetta }[];
  count: number;
  subtotal: number;
  shipping: number;
  discount: number;
  /** Risparmio applicato dalla seconda consegna in poi. */
  scontoAbbonamento: number;
  ricorrenti: number;
  /** Totale da pagare oggi: prima consegna a prezzo pieno. */
  total: number;
  /** Totale di ogni consegna successiva, sconto ricorrente incluso. */
  totaleRicorrente: number;
  promo: string | null;
  promoError: string | null;
  ready: boolean;
  add: (slug: string, qty?: number, esclusi?: string[] | undefined, frequenza?: FrequenzaId) => void;
  setFrequenza: (slug: string, frequenza: FrequenzaId) => void;
  setQty: (slug: string, qty: number) => void;
  remove: (slug: string) => void;
  clear: () => void;
  addExtra: (id: string, qty?: number) => void;
  setExtraQty: (id: string, qty: number) => void;
  removeExtra: (id: string) => void;
  setEsclusi: (slug: string, esclusi: string[]) => void;
  applyPromo: (code: string) => boolean;
  removePromo: () => void;
};

const STORAGE_KEY = "kmzero-cart-v1";

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [extraItems, setExtraItems] = useState<ExtraItem[]>([]);
  const [promo, setPromo] = useState<string | null>(null);
  const [promoError, setPromoError] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as { items?: CartItem[]; extras?: ExtraItem[]; promo?: string | null };
        if (Array.isArray(parsed.items))
          setItems(parsed.items.map((i) => ({ ...i, frequenza: i.frequenza ?? "settimanale" })));
        if (Array.isArray(parsed.extras)) setExtraItems(parsed.extras);
        if (parsed.promo) setPromo(parsed.promo);
      }
    } catch {
      /* storage non disponibile */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ items, extras: extraItems, promo }));
    } catch {
      /* storage non disponibile */
    }
  }, [items, extraItems, promo, ready]);

  const add = useCallback(
    (slug: string, qty = 1, esclusi?: string[], frequenza: FrequenzaId = "settimanale") => {
      setItems((prev) => {
        const found = prev.find((i) => i.slug === slug);
        if (found) {
          return prev.map((i) =>
            i.slug === slug ? { ...i, qty: i.qty + qty, esclusi: esclusi ?? i.esclusi, frequenza } : i,
          );
        }
        return [...prev, { slug, qty, esclusi, frequenza }];
      });
    },
    [],
  );

  const addExtra = useCallback((id: string, qty = 1) => {
    setExtraItems((prev) => {
      const found = prev.find((e) => e.id === id);
      if (found) return prev.map((e) => (e.id === id ? { ...e, qty: e.qty + qty } : e));
      return [...prev, { id, qty }];
    });
  }, []);

  const setExtraQty = useCallback((id: string, qty: number) => {
    setExtraItems((prev) =>
      qty <= 0 ? prev.filter((e) => e.id !== id) : prev.map((e) => (e.id === id ? { ...e, qty } : e)),
    );
  }, []);

  const removeExtra = useCallback((id: string) => {
    setExtraItems((prev) => prev.filter((e) => e.id !== id));
  }, []);

  const setEsclusi = useCallback((slug: string, esclusi: string[]) => {
    setItems((prev) => prev.map((i) => (i.slug === slug ? { ...i, esclusi } : i)));
  }, []);

  const setFrequenza = useCallback((slug: string, frequenza: FrequenzaId) => {
    setItems((prev) => prev.map((i) => (i.slug === slug ? { ...i, frequenza } : i)));
  }, []);

  const setQty = useCallback((slug: string, qty: number) => {
    setItems((prev) =>
      qty <= 0 ? prev.filter((i) => i.slug !== slug) : prev.map((i) => (i.slug === slug ? { ...i, qty } : i)),
    );
  }, []);

  const remove = useCallback((slug: string) => {
    setItems((prev) => prev.filter((i) => i.slug !== slug));
  }, []);

  const clear = useCallback(() => {
    setItems([]);
    setExtraItems([]);
    setPromo(null);
  }, []);

  const applyPromo = useCallback((code: string) => {
    const key = code.trim().toUpperCase();
    if (PROMO_CODES[key]) {
      setPromo(key);
      setPromoError(null);
      return true;
    }
    setPromoError("Codice non valido o scaduto.");
    return false;
  }, []);

  const removePromo = useCallback(() => {
    setPromo(null);
    setPromoError(null);
  }, []);

  const value = useMemo<CartContextValue>(() => {
    const detailed = items
      .map((item) => {
        const c = cassette.find((x) => x.slug === item.slug);
        return c ? { item, cassetta: c } : null;
      })
      .filter((x): x is { item: CartItem; cassetta: Cassetta } => x !== null);

    const detailedExtras = extraItems
      .map((item) => {
        const e = getExtra(item.id);
        return e ? { item, extra: e } : null;
      })
      .filter((x): x is { item: ExtraItem; extra: Extra } => x !== null);

    const extrasTotal = detailedExtras.reduce((s, d) => s + d.extra.prezzo * d.item.qty, 0);
    const subtotal = detailed.reduce((s, d) => s + d.cassetta.prezzo * d.item.qty, 0) + extrasTotal;
    const scontoAbbonamento = detailed.reduce(
      (s, d) => s + d.cassetta.prezzo * d.item.qty * getFrequenza(d.item.frequenza).sconto,
      0,
    );
    const ricorrenti = detailed.filter((d) => d.item.frequenza !== "singolo").length;
    const discount = promo && PROMO_CODES[promo] ? subtotal * PROMO_CODES[promo].sconto : 0;
    // La prima consegna è sempre a prezzo pieno: lo sconto ricorrente parte dalla seconda.
    const base = subtotal - discount;
    const shipping = subtotal === 0 || base >= FREE_SHIPPING_THRESHOLD ? 0 : DELIVERY_FEE;
    const baseRicorrente = subtotal - scontoAbbonamento;
    const shippingRicorrente =
      subtotal === 0 || baseRicorrente >= FREE_SHIPPING_THRESHOLD ? 0 : DELIVERY_FEE;

    return {
      items,
      extras: extraItems,
      detailedExtras,
      extrasTotal,
      detailed,
      count: items.reduce((s, i) => s + i.qty, 0) + extraItems.reduce((s, e) => s + e.qty, 0),
      subtotal,
      shipping,
      discount,
      scontoAbbonamento,
      ricorrenti,
      total: base + shipping,
      totaleRicorrente: ricorrenti > 0 ? baseRicorrente + shippingRicorrente : 0,
      promo,
      promoError,
      ready,
      add,
      setFrequenza,
      setQty,
      remove,
      clear,
      addExtra,
      setExtraQty,
      removeExtra,
      setEsclusi,
      applyPromo,
      removePromo,
    };
  }, [
    items,
    extraItems,
    promo,
    promoError,
    ready,
    add,
    setFrequenza,
    setQty,
    remove,
    clear,
    addExtra,
    setExtraQty,
    removeExtra,
    setEsclusi,
    applyPromo,
    removePromo,
  ]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

const EMPTY_CART: CartContextValue = {
  items: [],
  extras: [],
  detailed: [],
  detailedExtras: [],
  extrasTotal: 0,
  count: 0,
  subtotal: 0,
  shipping: 0,
  discount: 0,
  scontoAbbonamento: 0,
  totaleRicorrente: 0,
  ricorrenti: 0,
  total: 0,
  promo: null,
  promoError: null,
  ready: false,
  add: () => {},
  setFrequenza: () => {},
  setQty: () => {},
  remove: () => {},
  clear: () => {},
  addExtra: () => {},
  setExtraQty: () => {},
  removeExtra: () => {},
  setEsclusi: () => {},
  applyPromo: () => false,
  removePromo: () => {},
};

/**
 * Restituisce lo stato del carrello. Fuori dal CartProvider (per esempio
 * durante un ricaricamento parziale in sviluppo) restituisce un carrello
 * vuoto invece di interrompere il rendering della pagina.
 */
export function useCart() {
  return useContext(CartContext) ?? EMPTY_CART;
}
