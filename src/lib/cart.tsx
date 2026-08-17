import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import {
  cassette,
  DELIVERY_FEE,
  FREE_SHIPPING_THRESHOLD,
  getFrequenza,
  PROMO_CODES,
  type Cassetta,
  type FrequenzaId,
} from "@/data/km-zero";

export type CartItem = {
  slug: string;
  qty: number;
  esclusi?: string[] | undefined;
  frequenza: FrequenzaId;
};

type CartContextValue = {
  items: CartItem[];
  detailed: { item: CartItem; cassetta: Cassetta }[];
  count: number;
  subtotal: number;
  shipping: number;
  discount: number;
  scontoAbbonamento: number;
  ricorrenti: number;
  total: number;
  promo: string | null;
  promoError: string | null;
  ready: boolean;
  add: (slug: string, qty?: number, esclusi?: string[] | undefined, frequenza?: FrequenzaId) => void;
  setFrequenza: (slug: string, frequenza: FrequenzaId) => void;
  setQty: (slug: string, qty: number) => void;
  remove: (slug: string) => void;
  clear: () => void;
  applyPromo: (code: string) => boolean;
  removePromo: () => void;
};

const STORAGE_KEY = "kmzero-cart-v1";

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [promo, setPromo] = useState<string | null>(null);
  const [promoError, setPromoError] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as { items?: CartItem[]; promo?: string | null };
        if (Array.isArray(parsed.items))
          setItems(parsed.items.map((i) => ({ ...i, frequenza: i.frequenza ?? "settimanale" })));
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
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ items, promo }));
    } catch {
      /* storage non disponibile */
    }
  }, [items, promo, ready]);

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

    const subtotal = detailed.reduce((s, d) => s + d.cassetta.prezzo * d.item.qty, 0);
    const scontoAbbonamento = detailed.reduce(
      (s, d) => s + d.cassetta.prezzo * d.item.qty * getFrequenza(d.item.frequenza).sconto,
      0,
    );
    const ricorrenti = detailed.filter((d) => d.item.frequenza !== "singolo").length;
    const discount = promo && PROMO_CODES[promo] ? subtotal * PROMO_CODES[promo].sconto : 0;
    const base = subtotal - discount - scontoAbbonamento;
    const shipping = subtotal === 0 || base >= FREE_SHIPPING_THRESHOLD ? 0 : DELIVERY_FEE;

    return {
      items,
      detailed,
      count: items.reduce((s, i) => s + i.qty, 0),
      subtotal,
      shipping,
      discount,
      scontoAbbonamento,
      ricorrenti,
      total: base + shipping,
      promo,
      promoError,
      ready,
      add,
      setFrequenza,
      setQty,
      remove,
      clear,
      applyPromo,
      removePromo,
    };
  }, [items, promo, promoError, ready, add, setFrequenza, setQty, remove, clear, applyPromo, removePromo]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart deve essere usato dentro CartProvider");
  return ctx;
}
