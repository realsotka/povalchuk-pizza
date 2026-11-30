import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { products, priceOf, type Product } from "@shared/menu";

export type CartLine = { key: string; productId: string; variantId?: string; qty: number };

type CartCtx = {
  lines: CartLine[];
  count: number;
  subtotal: number;
  add: (productId: string, variantId?: string, qty?: number) => void;
  setQty: (key: string, qty: number) => void;
  clear: () => void;
  open: boolean;
  setOpen: (v: boolean) => void;
  qtyOf: (productId: string, variantId?: string) => number;
  pulse: number;
};

const Ctx = createContext<CartCtx | null>(null);
export const lineKey = (productId: string, variantId?: string) => `${productId}:${variantId ?? ""}`;
export const findProduct = (id: string): Product | undefined => products.find((p) => p.id === id);

// Кошик живе в пам'яті сторінки (localStorage недоступний у пісочниці превʼю).
export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [open, setOpen] = useState(false);
  const [pulse, setPulse] = useState(0);

  const value = useMemo<CartCtx>(() => {
    const subtotal = lines.reduce((s, l) => {
      const p = findProduct(l.productId);
      return s + (p ? priceOf(p, l.variantId) * l.qty : 0);
    }, 0);
    return {
      lines,
      open,
      setOpen,
      pulse,
      count: lines.reduce((s, l) => s + l.qty, 0),
      subtotal,
      add: (productId, variantId, qty = 1) => {
        const key = lineKey(productId, variantId);
        setLines((prev) => {
          const ex = prev.find((l) => l.key === key);
          if (ex) return prev.map((l) => (l.key === key ? { ...l, qty: Math.min(50, l.qty + qty) } : l));
          return [...prev, { key, productId, variantId, qty }];
        });
        setPulse((n) => n + 1);
      },
      setQty: (key, qty) =>
        setLines((prev) => (qty <= 0 ? prev.filter((l) => l.key !== key) : prev.map((l) => (l.key === key ? { ...l, qty } : l)))),
      clear: () => setLines([]),
      qtyOf: (productId, variantId) => lines.find((l) => l.key === lineKey(productId, variantId))?.qty ?? 0,
    };
  }, [lines, open, pulse]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart outside provider");
  return c;
}

export const uah = (n: number) => `${n.toLocaleString("uk-UA")} грн`;
export const imgSrc = (name: string) => `./img/${name}.webp`;
