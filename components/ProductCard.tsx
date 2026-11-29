"use client";

import { useState } from "react";
import type { Product } from "@/types";
import { useCart } from "./CartProvider";

type Props = {
  product: Product;
  variant?: "classic" | "overlay" | "horizontal";
};

export default function ProductCard({ product, variant = "classic" }: Props) {
  const { addToCart } = useCart();
  const [saved, setSaved] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  function handleAdd() {
    addToCart(product);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  }

  const saveButton = (
    <button onClick={() => setSaved(!saved)} aria-pressed={saved} className="rounded-full bg-white/90 px-3 py-1 text-sm shadow">
      {saved ? "♥ Saved" : "♡ Save"}
    </button>
  );

  const addButton = (
    <button onClick={handleAdd} className="btn-primary whitespace-nowrap !px-4 !py-2 text-sm">
      {justAdded ? "Added!" : "Add to cart"}
    </button>
  );

  // Design 2: full image with the details over the bottom
  if (variant === "overlay") {
    return (
      <article className="group relative overflow-hidden rounded-3xl">
        <img src={product.image} alt={product.name} className="h-80 w-full object-cover transition duration-500 group-hover:scale-105" />
        <div className="absolute right-3 top-3">{saveButton}</div>
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 to-transparent p-5 text-white">
          <h3 className="text-xl font-bold">{product.name}</h3>
          <div className="mt-2 flex items-center justify-between">
            <span className="font-semibold">${product.price}</span>
            {addButton}
          </div>
        </div>
      </article>
    );
  }

  // Design 3: image on the left, text on the right
  if (variant === "horizontal") {
    return (
      <article className="flex overflow-hidden rounded-2xl border border-ink/10 bg-white">
        <img src={product.image} alt={product.name} className="w-2/5 object-cover" />
        <div className="flex flex-1 flex-col justify-between gap-3 p-5">
          <div>
            <p className="text-xs font-semibold text-clay">{product.category}</p>
            <h3 className="text-lg font-bold">{product.name}</h3>
            <p className="mt-1 text-sm text-ink/70">{product.description}</p>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-lg font-bold text-teal">${product.price}</span>
            {addButton}
          </div>
        </div>
      </article>
    );
  }

  // Design 1 (default): classic card
  return (
    <article className="flex h-full flex-col rounded-2xl bg-white p-3 shadow-sm ring-1 ring-ink/5 transition hover:-translate-y-1 hover:shadow-lg">
      <div className="relative">
        <img src={product.image} alt={product.name} className="h-56 w-full rounded-xl object-cover" />
        {product.tag && (
          <span className="absolute left-3 top-3 rounded-full bg-clay px-3 py-1 text-xs font-bold text-white">{product.tag}</span>
        )}
        <div className="absolute right-3 top-3">{saveButton}</div>
      </div>

      <div className="flex flex-1 flex-col p-3">
        <h3 className="font-bold">{product.name}</h3>
        <p className="mt-1 text-sm text-ink/70">{product.description}</p>
        <div className="mt-auto flex items-center justify-between gap-2 pt-4">
          <span className="text-lg font-bold text-teal">${product.price}</span>
          {addButton}
        </div>
      </div>
    </article>
  );
}