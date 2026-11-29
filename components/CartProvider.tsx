"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import type { Product } from "@/types";

type CartItem = Product & { qty: number };

type CartContextValue = {
  items: CartItem[];
  count: number;
  addToCart: (product: Product) => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}

export default function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  function addToCart(product: Product) {
    setItems((current) => {
      const existing = current.find((i) => i.id === product.id);
      if (existing) {
        return current.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...current, { ...product, qty: 1 }];
    });
  }

  const count = items.reduce((sum, i) => sum + i.qty, 0);

  return <CartContext.Provider value={{ items, count, addToCart }}>{children}</CartContext.Provider>;
}
