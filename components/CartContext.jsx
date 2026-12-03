"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { menu, passes } from "@/lib/data";

const CartContext = createContext(null);
const STORAGE_KEY = "pawbeans-cart";

export function CartProvider({ children }) {
  const [qty, setQty] = useState({});
  const [passId, setPassId] = useState("none");
  const [loaded, setLoaded] = useState(false);

  // Keep the cart when moving between the Order and Checkout pages or refreshing.
  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || "null");
      if (saved) {
        setQty(saved.qty || {});
        if (passes.some((p) => p.id === saved.passId)) setPassId(saved.passId);
      }
    } catch {}
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ qty, passId }));
    } catch {}
  }, [qty, passId, loaded]);

  const value = useMemo(() => {
    const pass = passes.find((p) => p.id === passId);
    const lines = menu.filter((m) => qty[m.id] > 0).map((m) => ({ ...m, qty: qty[m.id] }));
    const itemCount = lines.reduce((n, l) => n + l.qty, 0);
    const itemsTotal = lines.reduce((sum, l) => sum + l.price * l.qty, 0);
    const total = itemsTotal + pass.price;

    return {
      loaded,
      qty,
      pass,
      passId,
      lines,
      itemCount,
      total,
      isEmpty: itemCount === 0 && passId === "none",
      change(id, delta) {
        setQty((q) => ({ ...q, [id]: Math.max(0, Math.min(9, (q[id] || 0) + delta)) }));
      },
      setPassId,
      clear() {
        setQty({});
        setPassId("none");
      },
    };
  }, [qty, passId, loaded]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  return useContext(CartContext);
}
