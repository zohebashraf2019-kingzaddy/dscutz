"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { findProduct, MAX_QTY, type Product } from "@/lib/products";

type Lines = Record<string, number>;
type Cart = {
  lines: { product: Product; qty: number }[];
  count: number;
  subtotal: number;
  open: boolean;
  setOpen: (v: boolean) => void;
  add: (slug: string, qty: number) => void;
  setQty: (slug: string, qty: number) => void;
  clear: () => void;
};

const Ctx = createContext<Cart | null>(null);
const KEY = "dscutz-cart";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<Lines>({});
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(KEY) || "{}");
      if (saved && typeof saved === "object") {
        const clean: Lines = {};
        for (const [slug, qty] of Object.entries(saved))
          if (findProduct(slug) && Number.isInteger(qty) && qty > 0) clean[slug] = Math.min(qty, MAX_QTY);
        // Anything added before this ran wins over the saved copy.
        setItems((now) => ({ ...clean, ...now }));
      }
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try { localStorage.setItem(KEY, JSON.stringify(items)); } catch {}
  }, [items, ready]);

  const add = useCallback((slug: string, qty: number) => {
    setItems((s) => ({ ...s, [slug]: Math.min((s[slug] || 0) + qty, MAX_QTY) }));
    setOpen(true);
  }, []);
  const setQty = useCallback((slug: string, qty: number) => {
    setItems((s) => {
      const next = { ...s };
      if (qty < 1) delete next[slug];
      else next[slug] = Math.min(qty, MAX_QTY);
      return next;
    });
  }, []);
  const clear = useCallback(() => setItems({}), []);

  const value = useMemo<Cart>(() => {
    const lines = Object.entries(items).flatMap(([slug, qty]) => {
      const product = findProduct(slug);
      return product ? [{ product, qty }] : [];
    });
    return {
      lines, open, setOpen, add, setQty, clear,
      count: lines.reduce((n, l) => n + l.qty, 0),
      subtotal: lines.reduce((n, l) => n + l.qty * l.product.price, 0),
    };
  }, [items, open, add, setQty, clear]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart must be used inside CartProvider");
  return c;
}
